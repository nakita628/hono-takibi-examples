type UserForAdmin = {
  active?: boolean
  agent_brand_ids?: bigint[]
  alias?: string
  chat_only?: boolean
  created_at?: string
  custom_role_id?: bigint | null
  default_group_id?: bigint
  details?: string
  email?: string
  external_id?: string | null
  iana_time_zone?: string
  id?: bigint
  last_login_at?: string
  locale?: string
  locale_id?: bigint
  moderator?: boolean
  name: string
  notes?: string
  only_private_comments?: boolean
  organization_id?: bigint | null
  phone?: string | null
  photo?: { [key: string]: unknown } | null
  remote_photo_url?: string
  report_csv?: boolean
  restricted_agent?: boolean
  role?: string
  role_type?: number | null
  separation?: { brand_id?: bigint; scope: 'account' | 'brand' }
  shared?: boolean
  shared_agent?: boolean
  shared_phone_number?: boolean | null
  signature?: string
  suspended?: boolean
  suspension_details?: { channels: ('all' | 'messaging')[] } | null
  tags?: string[]
  ticket_restriction?: string | null
  time_zone?: string
  two_factor_auth_enabled?: boolean | null
  updated_at?: string
  url?: string
  user_fields?: { [key: string]: unknown }
  verified?: boolean
}
type UserForEndUser = {
  created_at?: string
  email?: string
  iana_time_zone?: string
  id?: bigint
  locale?: string
  locale_id?: bigint
  name: string
  organization_id?: bigint
  phone?: string
  photo?: { [key: string]: unknown }
  role?: string
  shared_phone_number?: boolean
  time_zone?: string
  updated_at?: string
  url?: string
  verified?: boolean
}
type UserObject = UserForAdmin | UserForEndUser
type UsersResponse = { users?: UserObject[] }
type ReverseLookupResponse = UsersResponse
type AccountSettingsEmailObject = {
  accept_wildcard_emails?: boolean
  custom_dkim_domain?: boolean
  email_category_outcome_overrides?: {
    adult_content?: 'default' | 'accept' | 'suspend'
    blocklisted?: 'default' | 'accept' | 'suspend'
    marketing?: 'default' | 'accept' | 'suspend'
    phishing?: 'default' | 'accept' | 'suspend'
    scam?: 'default' | 'accept' | 'suspend'
    slightly_spam?: 'default' | 'accept' | 'suspend'
    spam?: 'default' | 'accept' | 'suspend'
  }
  email_hc_ai_agent_comments?: boolean
  email_sender_authentication?: boolean
  email_sender_authentication_profile?: 'default' | 'enhanced' | 'enhancedAllTraffic'
  email_status?: boolean
  email_template_photos?: boolean
  email_template_selection?: boolean
  email_voice_ai_agent_comments?: boolean
  gmail_actions?: boolean
  gmail_fallback_enabled?: boolean
  html_mail_template?: string
  mail_delimiter?: string
  modern_email_template?: boolean
  multi_recipient_email_tickets?: boolean
  no_mail_delimiter?: boolean
  personalized_replies?: boolean
  rich_content_in_emails?: boolean
  send_gmail_messages_via_gmail?: boolean
  text_mail_template?: string
}
type EmailSettingsResponse = { settings?: { email?: AccountSettingsEmailObject } }
type UpdateEmailSettingsRequest = { settings: { email: AccountSettingsEmailObject } }
type AccountSettingsActiveFeaturesObject = {
  agent_forwarding?: boolean
  allow_ccs?: boolean
  allow_email_template_customization?: boolean
  automatic_answers?: boolean
  bcc_archiving?: boolean
  benchmark_opt_out?: boolean
  business_hours?: boolean
  chat?: boolean
  chat_about_my_ticket?: boolean
  csat_reason_code?: boolean
  custom_dkim_domain?: boolean
  customer_context_as_default?: boolean
  customer_satisfaction?: boolean
  customer_satisfaction_survey?: boolean
  dynamic_contents?: boolean
  explore?: boolean
  explore_on_support_ent_plan?: boolean
  explore_on_support_pro_plan?: boolean
  facebook?: boolean
  facebook_login?: boolean
  fallback_composer?: boolean
  forum_analytics?: boolean
  good_data_and_explore?: boolean
  google_login?: boolean
  is_abusive?: boolean
  light_agents?: boolean
  markdown?: boolean
  on_hold_status?: boolean
  organization_access_enabled?: boolean
  rich_content_in_emails?: boolean
  sandbox?: boolean
  satisfaction_prediction?: boolean
  suspended_ticket_notification?: boolean
  ticket_forms?: boolean
  ticket_tagging?: boolean
  topic_suggestion?: boolean
  twitter?: boolean
  twitter_login?: boolean
  user_org_fields?: boolean
  user_tagging?: boolean
  voice?: boolean
}
type AccountSettingsAgentObject = {
  agent_home?: boolean
  agent_workspace?: boolean
  aw_self_serve_migration_enabled?: boolean
  focus_mode?: boolean
  idle_timeout_enabled?: boolean
  unified_agent_statuses?: boolean
}
type AccountSettingsApiObject = {
  accepted_api_agreement?: boolean
  api_password_access_end_users?: boolean
  api_token_access?: string
}
type AccountSettingsAppsObject = {
  create_private?: boolean
  create_public?: boolean
  use?: boolean
}
type AccountSettingsBillingObject = { backend?: string }
type AccountSettingsBrandingObject = {
  favicon_url?: string | null
  header_color?: string
  header_logo_url?: string | null
  page_background_color?: string
  tab_background_color?: string
  text_color?: string
}
type AccountSettingsBrandsObject = {
  brand_user_separation_scope_query_default?: '0' | 'default_brand' | 'all' | 'error'
  default_brand_id?: bigint
  end_user_across_brand_requests?: boolean
  end_user_upgrade_brand_association_behavior?: string
  new_agent_brand_association_behavior?: string
  require_brand_on_new_tickets?: boolean
}
type AccountSettingsCdnObject = {
  cdn_provider?: string
  fallback_cdn_provider?: string
  hosts?: { name?: string; url?: string }[]
}
type AccountSettingsChatObject = {
  available?: boolean
  enabled?: boolean
  integrated?: boolean
  maximum_request_count?: number
  welcome_message?: string
}
type AccountSettingsCrossSellObject = { show_chat_tooltip?: boolean; xsell_source?: string | null }
type AccountSettingsDeviceObject = { enabled?: boolean; hide_ip?: boolean; hide_location?: boolean }
type AccountSettingsGoogleAppsObject = {
  has_google_apps?: boolean
  has_google_apps_admin?: boolean
}
type AccountSettingsGroupObject = { check_group_name_uniqueness?: boolean }
type AccountSettingsKnowledgeObject = {
  default_search_filters_brands?: string
  default_search_filters_categories?: string
  default_search_filters_external_content_sources?: string
  default_search_filters_locales?: string
  default_search_filters_sections?: string
  generative_answers?: boolean
  require_article_templates?: boolean
  search_articles?: boolean
  search_community_posts?: boolean
  search_external_content?: boolean
}
type AccountSettingsLimitsObject = { attachment_size?: number }
type AccountSettingsLocalizationObject = { locale_ids?: bigint[] }
type AccountSettingsLotusObject = { pod_id?: bigint; prefer_lotus?: boolean; reporting?: boolean }
type AccountSettingsMessageInactivityObject = {
  default_localized_messages?: {
    pre_solved_message_1?: string
    pre_solved_message_2?: string
    solved_message?: string
  }
  enabled?: boolean
  end_session?: boolean
  reminders?: {
    message: string
    tags?: string[]
    ticket_status_id?: bigint | null
    timeout?: number | null
  }[]
  ticket_status_id?: bigint
  timeout?: number
}
type AccountSettingsMetricsObject = { account_size?: string }
type AccountSettingsOnboardingObject = {
  checklist_onboarding_version?: number
  onboarding_segments?: string | null
  product_sign_up?: string | null
}
type AccountSettingsRoutingObject = {
  autorouting_tag?: string
  enabled?: boolean
  max_email_capacity?: number
  max_messaging_capacity?: number
  reassignment_messaging_enabled?: boolean
  reassignment_messaging_timeout?: number
  reassignment_talk_timeout?: number
}
type AccountSettingsRuleObject = {
  macro_most_used?: boolean
  macro_order?: string
  skill_based_filtered_views?: { [key: string]: unknown }[]
  using_skill_based_routing?: boolean
}
type AccountSettingsSideConversationsObject = {
  email_channel?: boolean
  msteams_channel?: boolean
  show_in_context_panel?: boolean
  slack_channel?: boolean
  tickets_channel?: boolean
}
type AccountSettingsStatisticsObject = { forum?: boolean; rule_usage?: boolean; search?: boolean }
type AccountSettingsTicketFormObject = {
  raw_ticket_forms_instructions?: string
  ticket_forms_instructions?: string
}
type AccountSettingsTicketObject = {
  accepted_new_collaboration_tos?: boolean
  agent_collision?: boolean
  agent_invitation_enabled?: boolean
  agent_ticket_deletion?: boolean
  allow_group_reset?: boolean
  assign_default_organization?: boolean
  assign_tickets_upon_solve?: boolean
  auto_translation_enabled?: boolean
  auto_updated_ccs_followers_rules?: boolean
  chat_sla_enablement?: boolean
  collaboration?: boolean
  comments_public_by_default?: boolean
  default_solved_ticket_reassignment_strategy?: string
  default_to_draft_mode?: boolean
  email_attachments?: boolean
  email_redact_attachments_when_placeholders_disallow?: boolean
  emoji_autocompletion?: boolean
  follower_and_email_cc_collaborations?: boolean
  has_color_text?: boolean
  is_first_comment_private_enabled?: boolean
  light_agent_email_ccs_allowed?: boolean
  list_empty_views?: boolean
  list_newest_comments_first?: boolean
  markdown_ticket_comments?: boolean
  maximum_personal_views_to_list?: number
  modern_ticket_reassignment?: boolean
  private_attachments?: boolean
  rich_text_comments?: boolean
  show_modern_ticket_reassignment?: boolean
  status_hold?: boolean
  tagging?: boolean
  using_skill_based_routing?: boolean
}
type AccountSettingsTwitterObject = { shorten_url?: string }
type AccountSettingsUserObject = {
  agent_created_welcome_emails?: boolean
  end_user_phone_number_validation?: boolean
  have_gravatars_enabled?: boolean
  language_selection?: boolean
  multiple_organizations?: boolean
  tagging?: boolean
  time_zone_selection?: boolean
}
type AccountSettingsVoiceObject = {
  agent_confirmation_when_forwarding?: boolean
  agent_wrap_up_after_calls?: boolean
  enabled?: boolean
  logging?: boolean
  maximum_queue_size?: number
  maximum_queue_wait_time?: number
  only_during_business_hours?: boolean
  outbound_enabled?: boolean
  recordings_public?: boolean
  uk_mobile_forwarding?: boolean
}
type AccountSettingsObject = {
  active_features?: AccountSettingsActiveFeaturesObject
  agents?: AccountSettingsAgentObject
  api?: AccountSettingsApiObject
  apps?: AccountSettingsAppsObject
  billing?: AccountSettingsBillingObject
  branding?: AccountSettingsBrandingObject
  brands?: AccountSettingsBrandsObject
  cdn?: AccountSettingsCdnObject
  chat?: AccountSettingsChatObject
  cross_sell?: AccountSettingsCrossSellObject
  device_metadata?: AccountSettingsDeviceObject
  email?: AccountSettingsEmailObject
  google_apps?: AccountSettingsGoogleAppsObject
  groups?: AccountSettingsGroupObject
  knowledge?: AccountSettingsKnowledgeObject
  limits?: AccountSettingsLimitsObject
  localization?: AccountSettingsLocalizationObject
  lotus?: AccountSettingsLotusObject
  messaging_inactivity?: AccountSettingsMessageInactivityObject
  metrics?: AccountSettingsMetricsObject
  onboarding?: AccountSettingsOnboardingObject
  routing?: AccountSettingsRoutingObject
  rule?: AccountSettingsRuleObject
  side_conversations?: AccountSettingsSideConversationsObject
  statistics?: AccountSettingsStatisticsObject
  ticket_form?: AccountSettingsTicketFormObject
  tickets?: AccountSettingsTicketObject
  twitter?: AccountSettingsTwitterObject
  user?: AccountSettingsUserObject
  voice?: AccountSettingsVoiceObject
}
type AccountSettingsResponse = { settings?: AccountSettingsObject }
type AccountSettingsActiveFeaturesInput = {
  access_logs_enabled?: boolean
  agent_task_lists?: boolean
  allow_ccs?: boolean
  approvals_activated?: boolean
  approvers_as_end_users?: boolean
  audit_logs_gdpr?: boolean
  automatic_answers?: boolean
  business_hours?: boolean
  custom_objects_activated?: boolean
  customer_satisfaction?: boolean
  release_control_enabled?: boolean
  ticket_tagging?: boolean
  user_tagging?: boolean
}
type AccountSettingsAgentsInput = {
  agent_dashboard_enabled?: boolean
  agent_home?: boolean
  agent_workspace?: boolean
  ai_async_comment_translations_eap_enabled?: boolean
  ai_translation_disclosure_enabled?: boolean
  dark_mode_agent_workspace?: boolean
  dark_mode_terms_and_conditions_accepted?: boolean
  explore_zra_monitoring_assistant_enabled?: boolean
  focus_mode?: boolean
  idle_timeout_enabled?: boolean
  show_user_profile_page_toggle?: boolean
  spell_checker_enabled?: boolean
  split_view_enabled?: boolean
  split_view_tos_accepted?: boolean
  suggested_assignees_all_groups?: boolean
  suggested_assignees_eap_enabled?: boolean
  suggested_assignees_group_ids?: number[]
  unified_agent_statuses?: boolean
  unified_navigation_enabled?: boolean
  unified_navigation_terms_and_conditions_accepted?: boolean
}
type AccountSettingsAiInput = {
  admin_copilot_conversational_enabled?: boolean
  macro_content_suggestions_title_gen_enabled?: boolean
}
type AccountSettingsApiInput = {
  accepted_api_agreement?: true
  api_password_access?: boolean
  api_password_access_end_users?: boolean
  api_token_access?: boolean
}
type AccountSettingsApprovalsInput = { slack_workspace?: string }
type AccountSettingsAutomaticAnswersInput = { threshold?: string }
type AccountSettingsBrandingInput = {
  header_color?: string
  page_background_color?: string
  tab_background_color?: string
  text_color?: string
}
type AccountSettingsBrandsInput = {
  brand_user_separation_scope_query_default?: string
  default_brand_id?: bigint
  end_user_across_brand_requests?: boolean
  end_user_upgrade_brand_association_behavior?: string
  new_agent_brand_association_behavior?: string
  require_brand_on_new_tickets?: boolean
}
type AccountSettingsCrossSellInput = { show_chat_tooltip?: boolean }
type AccountSettingsDeviceMetadataInput = {
  enabled?: boolean
  hide_ip?: boolean
  hide_location?: boolean
}
type AccountSettingsEmailInput = {
  accept_wildcard_emails?: boolean
  custom_dkim_domain?: boolean
  email_category_outcome_overrides?: {
    adult_content?: 'default' | 'accept' | 'suspend'
    blocklisted?: 'default' | 'accept' | 'suspend'
    marketing?: 'default' | 'accept' | 'suspend'
    phishing?: 'default' | 'accept' | 'suspend'
    scam?: 'default' | 'accept' | 'suspend'
    slightly_spam?: 'default' | 'accept' | 'suspend'
    spam?: 'default' | 'accept' | 'suspend'
  }
  email_hc_ai_agent_comments?: boolean
  email_sender_authentication?: boolean
  email_sender_authentication_profile?: 'default' | 'enhanced' | 'enhancedAllTraffic'
  email_status?: boolean
  email_template_photos?: boolean
  email_template_selection?: boolean
  email_voice_ai_agent_comments?: boolean
  gmail_actions?: boolean
  gmail_fallback_enabled?: boolean
  html_mail_template?: string
  mail_delimiter?: string
  modern_email_template?: boolean
  multi_recipient_email_tickets?: boolean
  no_mail_delimiter?: boolean
  personalized_replies?: boolean
  rich_content_in_emails?: boolean
  send_gmail_messages_via_gmail?: boolean
  text_mail_template?: string
}
type AccountSettingsGoogleAppsInput = { has_google_apps_admin?: boolean }
type AccountSettingsGroupsInput = { check_group_name_uniqueness?: boolean }
type AccountSettingsItAssetManagementInput = {
  enabled?: boolean
  universal_import_enabled?: boolean
}
type AccountSettingsKnowledgeInput = {
  default_search_filters_brands?: string
  default_search_filters_categories?: string
  default_search_filters_external_content_sources?: string
  default_search_filters_locales?: string
  default_search_filters_sections?: string
  generative_answers?: boolean
  require_article_templates?: boolean
  search_articles?: boolean
  search_community_posts?: boolean
  search_external_content?: boolean
}
type AccountSettingsLocalizationInput = {
  default_locale_identifier?: string
  locale_ids?: number[]
  time_zone?: string
  uses_12_hour_clock?: boolean
}
type AccountSettingsMessagingInput = {
  messaging_end_session?: boolean
  messaging_end_user_presence?: boolean
  messaging_ticket_subject_template?: 'requester_name' | 'requester_id'
  messaging_trust_unverified_claim?: boolean
  messaging_use_unverified_email?: boolean
}
type AccountSettingsMessagingInactivityInput = {
  enabled?: boolean
  end_session?: boolean
  reminders?: {
    message: string
    tags?: string[]
    ticket_status_id?: number | null
    timeout?: number
  }[]
  ticket_status_id?: number
  timeout?: number
}
type AccountSettingsMessagingRoutingInput = {
  agents_can_set_max_chats?: boolean
  auto_accept?: boolean
  distribution_method?: 'pull' | 'push'
  enable_pull_at_max?: boolean
  enabled?: boolean
  idle_reassignment?: boolean
  idle_timeout?: number
  limit_type?: 'account' | 'agent'
  max_concurrent_chats?: number
  pause_idle_agents?: boolean
  pause_idle_chats?: number
  pause_idle_status?: 'away' | 'invisible'
  pull?: { limit_concurrent_chats?: boolean }
  push?: { limit_concurrent_chats?: boolean }
}
type AccountSettingsNotificationsInput = { notifications_preference_admin_setting?: boolean }
type AccountSettingsOnboardingInput = {
  checklist_onboarding_version?: number
  onboarding_segments?: string
}
type AccountSettingsQaInput = { quality_score_opted_out?: boolean }
type AccountSettingsRealtimeInsightsInput = {
  anomaly_detection?: boolean
  enabled?: boolean
  trending_topics_summary?: boolean
}
type AccountSettingsRoutingInput = {
  assignment_method?: 'highest_spare_capacity' | 'round_robin' | 'highest_percentage_spare_capacity'
  auto_accept_messaging_enabled?: boolean
  auto_open_email_enabled?: boolean
  autorouting_tag?: string
  enabled?: boolean
  focus_mode_enabled?: boolean
  max_email_capacity?: number
  max_messaging_capacity?: number
  messaging_activity_routing_enabled?: boolean
  missed_messaging_assignments?: {
    agent_unified_status_id?: number
    enabled?: boolean
    limit?: number
  }
  missed_talk_assignments?: { agent_unified_status_id?: number; enabled?: boolean; limit?: number }
  reassignment_agent_status_change_enabled?: boolean
  reassignment_agent_status_change_messaging_agent_statuses?: number[]
  reassignment_agent_status_change_messaging_enabled?: boolean
  reassignment_agent_status_change_messaging_ticket_priorities?: number[]
  reassignment_agent_status_change_support_agent_statuses?: number[]
  reassignment_agent_status_change_support_enabled?: boolean
  reassignment_agent_status_change_support_ticket_priorities?: number[]
  reassignment_messaging_enabled?: boolean
  reassignment_messaging_timeout?: number
  reassignment_reopened_tickets_enabled?: boolean
  reassignment_reopened_tickets_messaging_enabled?: boolean
  reassignment_reopened_tickets_messaging_statuses?: number[]
  reassignment_reopened_tickets_support_enabled?: boolean
  reassignment_reopened_tickets_support_statuses?: number[]
  reassignment_talk_timeout?: number
  reassignment_through_queues_enabled?: boolean
  skills_enabled?: boolean
  skills_timeout_enabled?: boolean
  skills_timeout_messaging?: number
  skills_timeout_support?: number
  skills_timeout_talk?: number
  throttle_cool_down_time?: number
  throttle_enabled_email?: boolean
  throttle_enabled_messaging?: boolean
  throttle_percentage_email?: number
  throttle_percentage_messaging?: number
  throttle_ramp_up_time_email?: number
  throttle_ramp_up_time_messaging?: number
  ticket_sorting_prioritize_sla?: boolean
  transform_to_email_enabled?: boolean
}
type AccountSettingsRuleInput = {
  enable_macro_suggestions?: boolean
  macro_most_used?: boolean
  macro_order?: 'alphabetical' | 'position'
  skill_based_filtered_views?: number[] | number
}
type AccountSettingsSandboxInput = { creation_in_progress?: boolean }
type AccountSettingsSideConversationsInput = {
  email_channel?: boolean
  msteams_channel?: boolean
  show_in_context_panel?: boolean
  slack_channel?: boolean
  tickets_channel?: boolean
}
type AccountSettingsSurveysInput = { theming_integration_enabled?: boolean }
type AccountSettingsTicketFormInput = { ticket_forms_instructions?: string }
type AccountSettingsTicketsInput = {
  accepted_new_collaboration_tos?: boolean
  agent_can_change_requester?: boolean
  agent_email_ccs_become_followers?: boolean
  agent_invitation_enabled?: boolean
  agent_ticket_deletion?: boolean
  allow_group_reset?: boolean
  app_shortcuts_context_panel_enabled?: boolean
  assign_tickets_upon_solve?: boolean
  attachment_otp?: boolean
  attachment_otp_duration?: number
  attachment_public_duration?: number
  attachment_public_expiration?: boolean
  audio_recorder_enabled?: boolean
  auto_translation_enabled?: boolean
  auto_updated_ccs_followers_rules?: boolean
  bcc_archive_address?: string
  cc_blacklist?: string
  cc_email_template?: string
  cc_subject_template?: string
  ccs_followers_no_rollback?: boolean
  ccs_requester_excluded_public_comments?: boolean
  chat_sla_enablement?: boolean
  collaboration?: boolean
  collaborators_addable_only_by_agents?: boolean
  collaborators_settable_in_help_center?: boolean
  comment_email_ccs_allowed?: boolean
  comments_public_by_default?: boolean
  copy_original_assignee_and_group_to_followup?: boolean
  custom_allowed_attachment_file_types_list?: string
  custom_statuses_enabled?: boolean
  default_solved_ticket_reassignment_strategy?: string
  default_to_draft_mode?: boolean
  edit_ticket_skills_permission?: number
  email_attachments?: boolean
  email_ccs_addable_only_by_agents_via_email?: boolean
  email_comments_public?: boolean
  email_redact_attachments_when_placeholders_disallow?: boolean
  emoji_autocompletion?: boolean
  end_user_attachments?: boolean
  follower_and_email_cc_collaborations?: boolean
  follower_email_template?: string
  follower_subject_template?: string
  has_color_text?: boolean
  is_first_comment_private_enabled?: boolean
  light_agent_email_ccs_allowed?: boolean
  list_empty_views?: boolean
  list_newest_comments_first?: boolean
  markdown_ticket_comments?: boolean
  messaging_transcript_public?: boolean
  modern_ticket_reassignment?: boolean
  modify_closed_tickets_customer_setting?: boolean
  only_allowed_attachment_file_types?: string | boolean
  only_allowed_attachment_file_types_agreement?: string
  private_attachments?: boolean
  private_end_user_attachments?: boolean
  push_solved_ticket_reassignment_strategy_now?: boolean
  reengagement?: boolean
  render_custom_uri_hyperlinks?: string
  rich_text_comments?: boolean
  show_modern_ticket_reassignment?: boolean
  slack_reaction_ticket_creation?: boolean
  sunco_private_attachments_enabled?: boolean
  suspended_ticket_notification?: { email_list?: string; frequency?: number }
  tagging?: boolean
  third_party_end_user_public_comments?: boolean
  ticket_auto_tagging?: boolean
  ticket_email_ccs_suspension_threshold?: number
  ticket_followers_allowed?: boolean
  ticket_id_sequence?: string
  ticket_tags_via_widget?: boolean
}
type AccountSettingsUserInput = {
  agent_created_welcome_emails?: boolean
  end_user_phone_number_validation?: boolean
  have_gravatars_enabled?: boolean
  tagging?: boolean
}
type AccountSettingsUpdateInput = {
  active_features?: AccountSettingsActiveFeaturesInput
  agents?: AccountSettingsAgentsInput
  ai?: AccountSettingsAiInput
  api?: AccountSettingsApiInput
  approvals?: AccountSettingsApprovalsInput
  automatic_answers?: AccountSettingsAutomaticAnswersInput
  branding?: AccountSettingsBrandingInput
  brands?: AccountSettingsBrandsInput
  cross_sell?: AccountSettingsCrossSellInput
  device_metadata?: AccountSettingsDeviceMetadataInput
  email?: AccountSettingsEmailInput
  google_apps?: AccountSettingsGoogleAppsInput
  groups?: AccountSettingsGroupsInput
  it_asset_management?: AccountSettingsItAssetManagementInput
  knowledge?: AccountSettingsKnowledgeInput
  localization?: AccountSettingsLocalizationInput
  messaging?: AccountSettingsMessagingInput
  messaging_inactivity?: AccountSettingsMessagingInactivityInput
  messaging_routing?: AccountSettingsMessagingRoutingInput
  notifications?: AccountSettingsNotificationsInput
  onboarding?: AccountSettingsOnboardingInput
  qa?: AccountSettingsQaInput
  realtime_insights?: AccountSettingsRealtimeInsightsInput
  routing?: AccountSettingsRoutingInput
  rule?: AccountSettingsRuleInput
  saas_management_enabled?: boolean
  sandbox?: AccountSettingsSandboxInput
  side_conversations?: AccountSettingsSideConversationsInput
  surveys?: AccountSettingsSurveysInput
  ticket_form?: AccountSettingsTicketFormInput
  tickets?: AccountSettingsTicketsInput
  user?: AccountSettingsUserInput
}
type AccountSettingsUpdateRequest = { settings: AccountSettingsUpdateInput }
type TrialAccountRemoteAuthenticationInput = {
  fingerprint?: string | null
  remote_login_url?: string
  remote_logout_url?: string | null
  type?: string
}
type TrialAccountInput = {
  _zd_choose_shard_udupi?: number | null
  currency?: string | null
  employee_service_suite_trial?: (boolean | null) | string | number
  google_apps_domain?: string | null
  help_desk_size?: string | null
  language?: string | null
  multiproduct?: (boolean | null) | string | number
  name?: string | null
  remote_authentication?:
    | TrialAccountRemoteAuthenticationInput
    | ({ [key: string]: unknown } | null)
  remote_login_url?: string | null
  source?: string | null
  subdomain: string
  suite_trial?: (boolean | null) | string | number
  utc_offset?: (number | null) | string
  zendesk_suite_trial?: (boolean | null) | string | number
}
type TrialAccountAddressInput = {
  city?: string | null
  phone: string | number
  province?: string | null
  street?: string | null
  zip?: string | null
}
type TrialAccountAgentInput = { email?: string; name?: string; role?: string }
type TrialAccountOwnerInput = {
  email: string
  is_verified?: (string | null) | boolean | number
  name: string
  password?: string | null
}
type TrialAccountPartnerInput = { name?: string; url?: string }
type TrialAccountRequest = {
  account: TrialAccountInput
  address: TrialAccountAddressInput
  agents?: TrialAccountAgentInput[] | null
  force_pod_id?: string | null
  owner: TrialAccountOwnerInput
  partner?: TrialAccountPartnerInput | ({ [key: string]: unknown } | null)
  trial_extras?: { [key: string]: unknown } | null
}
type TrialAccountObject = { name?: string; subdomain?: string; url?: string }
type TrialAccountResponse = { account?: TrialAccountObject }
type ActivityObject = {
  actor?: UserObject
  actor_id?: bigint
  created_at?: string
  id?: bigint
  object?: { [key: string]: unknown }
  target?: { [key: string]: unknown }
  title?: string
  updated_at?: string
  url?: string
  user?: UserObject
  user_id?: bigint
  verb?: string
}
type ActivitiesResponse = {
  activities?: ActivityObject[]
  actors?: { [key: string]: unknown }[]
  count?: number
  next_page?: string | null
  previous_page?: string | null
  users?: { [key: string]: unknown }[]
}
type ActivityResponse = { activity?: ActivityObject }
type ActivitiesCountResponse = { count?: { refreshed_at?: string; value?: number } }
type ChannelFrameworkResultStatusObject = { code?: string; description?: string }
type ChannelFrameworkResultObject = {
  external_resource_id?: string
  status?: ChannelFrameworkResultStatusObject
}
type ChannelFrameworkPushResultsResponse = { results?: ChannelFrameworkResultObject[] }
type ApiTokenObject = {
  active?: boolean
  assigned_user_id?: bigint
  created_at?: string
  description?: string | null
  id?: bigint
  last_used?: string | null
  token?: string
  updated_at?: string | null
  user_email?: string
  user_id?: bigint
  user_name?: string
  visible_token?: string
}
type ApiTokensResponse = {
  api_tokens?: ApiTokenObject[]
  count?: number
  next_page?: string | null
  previous_page?: string | null
}
type ApiTokenErrorResponse = { error?: { message?: string; title?: string } }
type CreateApiTokenRequest = { api_token?: { description?: string; user_id?: bigint } }
type ApiTokenResponse = { api_token?: ApiTokenObject }
type ApiTokenValidationErrorResponse = {
  description?: string
  details?: { [key: string]: { description?: string }[] }
  error?: string
}
type UpdateApiTokenRequest = { api_token: { active?: boolean; description?: string } }
type ApprovalClarificationFlowMessagesShowResponse = {
  approval_request_id?: string
  clarification_flow_messages?: {
    author?: {
      avatar?: string | null
      id?: bigint | null
      name?: string | null
      role?: string | null
    } | null
    created_at?: string
    id?: string
    message?: string
    via?: 'API' | 'EMAIL' | 'MSTEAMS' | 'SLACK' | 'SUPPORT'
  }[]
}
type ApprovalRequestsListResponse = {
  approval_requests?: {
    approval_workflow_instance_id?: string
    assignee_group?: { id?: bigint; name?: string } | null
    assignee_user?: { id?: bigint; name?: string } | null
    clarification_flow_messages?: {
      author?: { avatar?: string; email?: string; id?: bigint; name?: string; role?: string }
      created_at?: string
      id?: string
      message?: string
    }[]
    created_at?: string
    created_by_user?: { id?: bigint; name?: string; photo?: { content_url?: string } }
    decided_at?: string | null
    decisions?: {
      decided_at?: string
      decided_by_user?: { id?: bigint; name?: string; photo?: { content_url?: string } } | null
      decision_notes?: string | null
      origination_type?:
        | 'UI_ORIGINATION'
        | 'API_ORIGINATION'
        | 'SLACK_ORIGINATION'
        | 'EMAIL_ORIGINATION'
        | 'ACTION_FLOW_ORIGINATION'
        | 'UNKNOWN_ORIGINATION'
        | null
      status?: string
    }[]
    deeplink?: string | null
    id?: string
    message?: string
    origination_type?:
      | 'API_ORIGINATION'
      | 'UI_ORIGINATION'
      | 'TRIGGER_ORIGINATION'
      | 'DATA_IMPORTER_ORIGINATION'
      | 'TEMPLATE_ORIGINATION'
      | 'ACTION_FLOW_ORIGINATION'
      | 'UNKNOWN_ORIGINATION'
      | null
    status?: string
    subject?: string
    ticket_id?: bigint | null
    withdrawn_reason?: string | null
  }[]
  links?: { next?: string | null; prev?: string | null }
  meta?: { after_cursor?: string | null; before_cursor?: string | null; has_more?: boolean }
}
type ApprovalRequestError = { code: string; title: string }
type ApprovalRequestErrors = { errors?: ApprovalRequestError[] }
type ApprovalRequestCreateRequest = {
  approval_attachment_tokens?: string[]
  approval_requests?:
    | { assignee_group_id?: bigint | null; assignee_user_id?: bigint | null }[]
    | null
  assignee_group_id?: bigint | null
  assignee_user_id?: bigint | null
  message: string
  metadata?: {
    callback_info?: { token?: string | null } | null
    workflow_id?: string | null
  } | null
  subject: string
  ticket_id: bigint
}
type ApprovalRequestObject = {
  approval_workflow_instance_id?: string
  assignee_group_id?: bigint | null
  assignee_user_id?: bigint | null
  created_at?: string
  created_by_id?: bigint
  id?: string
  message?: string
  origination_type?:
    | 'API_ORIGINATION'
    | 'UI_ORIGINATION'
    | 'TRIGGER_ORIGINATION'
    | 'DATA_IMPORTER_ORIGINATION'
    | 'TEMPLATE_ORIGINATION'
    | 'ACTION_FLOW_ORIGINATION'
    | 'UNKNOWN_ORIGINATION'
    | null
  status?: string
  subject?: string
  ticket_id?: bigint
}
type ApprovalRequestCreateResponse = {
  approval_request?: ApprovalRequestObject | null
  approval_requests?: ApprovalRequestObject[] | null
}
type ApprovalRequestShowResponse = {
  approval_request?: {
    approval_workflow_instance_id?: string | null
    assignee_group?: { id?: bigint; name?: string } | null
    assignee_user?: { id?: bigint; name?: string; photo?: { content_url?: string } | null } | null
    clarification_flow_messages?: {
      author?: { avatar?: string; id?: bigint | null; name?: string | null; role?: string | null }
      created_at?: string
      id?: string
      message?: string
    }[]
    created_at?: string
    created_by_user?: { id?: bigint; name?: string; photo?: { content_url?: string } | null }
    decided_at?: string | null
    decisions?: {
      decided_at?: string
      decided_by_user?: {
        id?: bigint
        name?: string
        photo?: { content_url?: string } | null
      } | null
      decision_notes?: string | null
      origination_type?:
        | 'UI_ORIGINATION'
        | 'API_ORIGINATION'
        | 'SLACK_ORIGINATION'
        | 'EMAIL_ORIGINATION'
        | 'ACTION_FLOW_ORIGINATION'
        | 'UNKNOWN_ORIGINATION'
        | null
      status?: string
    }[]
    id?: string
    message?: string
    origination_type?:
      | 'API_ORIGINATION'
      | 'UI_ORIGINATION'
      | 'TRIGGER_ORIGINATION'
      | 'DATA_IMPORTER_ORIGINATION'
      | 'TEMPLATE_ORIGINATION'
      | 'ACTION_FLOW_ORIGINATION'
      | 'UNKNOWN_ORIGINATION'
      | null
    status?: string
    subject?: string
    ticket_details?: {
      custom_fields?: { [key: string]: unknown }[]
      id?: bigint
      priority?: string | null
      requester?: { id?: bigint; name?: string }
      status?: string
    }
    withdrawn_reason?: string | null
  }
}
type ApprovalWorkflowInstanceWithdrawResponse = {
  approval_requests?: {
    approval_workflow_instance_id?: string | null
    assignee_group?: { id?: bigint; name?: string } | null
    assignee_user?: { id?: bigint; name?: string } | null
    created_at?: string
    created_by_user?: { id?: bigint; name?: string; photo?: { content_url?: string } | null }
    decided_at?: string | null
    decisions?: {
      decided_at?: string
      decided_by_user?: {
        id?: bigint
        name?: string
        photo?: { content_url?: string } | null
      } | null
      decision_notes?: string | null
      origination_type?:
        | 'UI_ORIGINATION'
        | 'API_ORIGINATION'
        | 'SLACK_ORIGINATION'
        | 'EMAIL_ORIGINATION'
        | 'ACTION_FLOW_ORIGINATION'
        | 'UNKNOWN_ORIGINATION'
        | null
      status?: string
    }[]
    id?: string
    message?: string
    origination_type?:
      | 'API_ORIGINATION'
      | 'UI_ORIGINATION'
      | 'TRIGGER_ORIGINATION'
      | 'DATA_IMPORTER_ORIGINATION'
      | 'TEMPLATE_ORIGINATION'
      | 'ACTION_FLOW_ORIGINATION'
      | 'UNKNOWN_ORIGINATION'
      | null
    status?: string
    subject?: string
    ticket_id?: bigint
    withdrawn_reason?: string | null
  }[]
}
type AttachmentBaseObject = {
  content_type?: string
  content_url?: string
  deleted?: boolean
  file_name?: string
  height?: number | null
  id?: bigint
  inline?: boolean
  malware_access_override?: boolean
  malware_scan_result?: string
  mapped_content_url?: string
  size?: number
  url?: string
  width?: number | null
}
type AttachmentThumbnails = { thumbnails?: AttachmentBaseObject[] }
type AttachmentObject = AttachmentBaseObject & AttachmentThumbnails
type AttachmentResponse = { attachment?: AttachmentObject }
type AttachmentUpdateInput = { malware_access_override?: boolean }
type AttachmentUpdateRequest = { attachment?: AttachmentUpdateInput }
type AuditLogObject = {
  action?: string
  action_label?: string
  actor_id?: bigint
  actor_name?: string
  change_description?: string
  created_at?: string
  id?: bigint
  ip_address?: string
  source_id?: bigint
  source_label?: string
  source_type?: string
  url?: string
}
type AuditLogsResponse = { audit_logs?: AuditLogObject[] }
type AuditLogResponse = { audit_log?: AuditLogObject }
type TagsByObjectIdResponse = { tags: string[] }
type ActionObject = { field?: string; value?: string | bigint | boolean | string[] }
type ConditionObject = { field?: string; operator?: string; value?: string }
type ConditionsObject = { all?: ConditionObject[]; any?: ConditionObject[] }
type AutomationObject = {
  actions?: ActionObject[]
  active?: boolean
  conditions?: ConditionsObject
  created_at?: string
  default?: boolean
  id?: bigint
  position?: number
  raw_title?: string
  title?: string
  updated_at?: string
}
type AutomationsResponse = {
  automations?: AutomationObject[]
  count?: number
  next_page?: string | null
  previous_page?: string | null
}
type AutomationActionInput = { field?: string; value?: string | number | (string | number)[] }
type AutomationInput = {
  actions?: AutomationActionInput[] | null
  active?: boolean | null
  all?: ConditionObject[] | null
  any?: ConditionObject[] | null
  conditions?: ConditionsObject | ({ [key: string]: unknown } | null)
  position?: number | null
  restriction?: { id?: bigint; type?: string } | null
  title: string
}
type AutomationRequest = { automation: AutomationInput }
type AutomationResponse = { automation?: AutomationObject }
type AutomationUpdateInput = {
  actions?: AutomationActionInput[] | null
  active?: boolean | null
  all?: ConditionObject[] | null
  any?: ConditionObject[] | null
  conditions?: ConditionsObject | ({ [key: string]: unknown } | null)
  position?: number
  restriction?: { id?: bigint; type?: string } | null
  title?: string
}
type AutomationUpdateRequest = { automation: AutomationUpdateInput }
type AutomationBulkUpdateItem = { active?: boolean | null; id: bigint; position?: number | null }
type AutomationsUpdateManyRequest = { automations: AutomationBulkUpdateItem[] }
type OffsetPaginationObject = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
}
type CollaboratorObject = bigint | string | { email: string; name?: string }
type TicketAuditViaObject = { channel?: string; source?: { [key: string]: unknown } }
type TicketCommentObject = {
  add_short_url?: boolean
  attachments?: AttachmentObject[]
  audit_id?: bigint
  author_id?: bigint | null
  body?: string
  channel_back?: string
  channel_source_id?: string | null
  created_at?: string
  html_body?: string
  id?: bigint
  metadata?: { [key: string]: unknown }
  plain_body?: string
  public?: boolean
  translate_to?: string | null
  type?: string
  uploads?: string[]
  via?: TicketAuditViaObject
}
type TicketFieldValueInput = {
  id: bigint | string
  value?: string | number | boolean | string[] | null
}
type FollowerObject = {
  action?: 'put' | 'delete'
  user_email?: string
  user_id?: bigint | string
  user_name?: string | null
}
type EmailCCObject = FollowerObject & {
  action?: 'put' | 'delete'
  user_email?: string
  user_name?: string
}
type SharingAgreementInput = { custom_fields?: TicketFieldValueInput[]; id?: bigint }
type ViaObject = {
  channel?: string | number
  source?: {
    from?: {
      address?: string | null
      id?: bigint | null
      name?: string | null
      title?: string | null
    }
    rel?: string | null
    to?: { address?: string; name?: string }
  }
}
type TicketObject = {
  additional_collaborators?: CollaboratorObject[]
  allow_attachments?: boolean
  allow_channelback?: boolean
  assignee_email?: string
  assignee_id?: bigint | null
  attribute_value_ids?: bigint[]
  brand_id?: bigint | string | null
  collaborator_ids?: bigint[]
  collaborators?: CollaboratorObject[]
  comment?: TicketCommentObject
  created_at?: string
  custom_fields?: (TicketFieldValueInput | { [key: string]: unknown })[]
  custom_status_id?: bigint | null
  description?: string
  due_at?: string | null
  email_cc_ids?: bigint[]
  email_ccs?: EmailCCObject[] | null
  encoded_id?: string
  external_id?: string | null
  fields?: (TicketFieldValueInput | { [key: string]: unknown })[]
  follower_ids?: bigint[]
  followers?: FollowerObject[]
  followup_ids?: bigint[]
  forum_topic_id?: bigint
  from_messaging_channel?: boolean
  generated_timestamp?: number
  group_id?: bigint | null
  has_incidents?: boolean
  id?: bigint
  is_public?: boolean
  macro_id?: bigint
  macro_ids?: (bigint | string)[]
  metadata?: { [key: string]: unknown }
  organization_id?: bigint | null
  origin_zrn?: string
  priority?: 'urgent' | 'high' | 'normal' | 'low' | null
  problem_id?: bigint | null
  raw_subject?: string
  recipient?: string | string[] | { email?: string; name?: string }
  requester?:
    | string
    | number
    | {
        email?: string
        locale?: string
        locale_id?: bigint
        name?: string
        organization_id?: bigint
        role?: string
        verified?: boolean
      }
  requester_id?: bigint | null
  safe_update?: boolean
  satisfaction_probability?: number
  satisfaction_rating?: { [key: string]: unknown }
  sharing_agreement_ids?: bigint[]
  sharing_agreements?: SharingAgreementInput | SharingAgreementInput[]
  status?: 'new' | 'open' | 'pending' | 'hold' | 'solved' | 'closed'
  subject?: string | null
  submitter_id?: bigint | null
  support_type?: 'agent' | 'ai_agent' | null
  suspended_ticket_id?: bigint
  suspension_type_id?: bigint
  system_metadata?: { client?: string; ip_address?: string }
  tags?: string[] | string
  tde_workspace?: {
    previous_workspace?: { id?: bigint; title?: string }
    type?: 'ADD' | 'CHANGE' | 'DELETE'
    workspace?: { id?: bigint; title?: string }
  }
  ticket_form_id?: bigint | null
  tpe_voice_comment?: {
    agent_id?: bigint | null
    answering_machine_detection_status?: string | null
    app_id?: bigint
    app_name?: string | null
    author_id?: bigint
    call_connected_at?: string | null
    call_disposition?: string | null
    call_ended_at?: string | null
    call_id?: bigint
    call_recording_consent?: string | null
    call_recording_consent_action?: string | null
    call_recording_consent_keypress?: string | null
    call_started_at?: string
    call_type?: string | null
    callback_number?: string | null
    callback_requested_at?: string | null
    completion_status?: string | null
    connection_attempts?: number | null
    consultation_time?: number | null
    direction?: string
    disconnection_reason?: string | null
    dnis?: string | null
    duration?: number | null
    end_user_id?: bigint | null
    end_user_location?: string | null
    exceeded_queue_time?: boolean | null
    extension?: string | null
    external_id?: string
    from_line?: string
    from_line_nickname?: string | null
    hold_time?: number | null
    intent?: string | null
    ivr_destination_group_name?: string | null
    ivr_time_spent?: number | null
    language?: string | null
    line_type?: string
    longest_hold_time?: number | null
    number_of_holds?: number | null
    outside_business_hours?: boolean | null
    overflowed_to?: string | null
    phone_name?: string | null
    public?: boolean
    quality_score?: number | null
    queue_name?: string | null
    queue_time?: number | null
    recorded?: boolean
    recording_time?: number | null
    recording_type?: string
    recording_url?: string | null
    sentiment_agent?: string | null
    sentiment_call?: string | null
    sentiment_customer?: string | null
    sentiment_trend?: string | null
    short_summary?: string | null
    summary?: string | null
    talk_time?: number | null
    time_to_answer?: number | null
    title?: string
    to_line?: string
    to_line_nickname?: string | null
    transcript?: string | null
    via_id?: bigint
    video_recording_url?: string | null
    voicemail?: boolean | null
    voicemail_requested_at?: string | null
    wait_time?: number | null
  }
  type?: 'problem' | 'incident' | 'question' | 'task' | null
  updated_at?: string
  updated_stamp?: string
  url?: string
  via?: ViaObject
  via_followup_source_id?: bigint
  via_id?: bigint
  voice_comment?: {
    answered_by_id?: bigint | null
    call_duration?: number
    from?: string
    location?: string | null
    recording_url?: string | null
    to?: string
    transcription_text?: string | null
  }
}
type BookmarkObject = { created_at?: string; id?: bigint; ticket?: TicketObject; url?: string }
type BookmarksResponse = OffsetPaginationObject & { bookmarks?: BookmarkObject[] }
type BookmarkInput = { ticket_id?: bigint }
type BookmarkCreateRequest = { bookmark?: BookmarkInput }
type BookmarkResponse = { bookmark?: BookmarkObject }
type BrandAgentObject = {
  brand_id: bigint
  created_at?: string
  id?: string
  updated_at?: string
  url?: string
  user_id: bigint
}
type BrandAgentsResponse = { brand_agents?: BrandAgentObject[] }
type BrandAgentCreateRequest = { brand_agent: { brand_id: bigint; user_id: bigint } }
type BrandAgentResponse = { brand_agent?: BrandAgentObject }
type BrandObject = {
  active?: boolean
  brand_url?: string
  created_at?: string
  default?: boolean
  has_help_center?: boolean
  help_center_state?: 'enabled' | 'disabled' | 'restricted'
  host_mapping?: string
  id?: bigint
  is_deleted?: boolean
  logo?: AttachmentObject
  name: string
  signature_template?: string
  subdomain: string
  ticket_form_ids?: bigint[]
  updated_at?: string
  url?: string
  user_separation?: 'account' | 'brand'
}
type BrandPermissionsObject = { brand_id: bigint; can_delete: boolean; can_update: boolean }
type BrandsResponse = OffsetPaginationObject & {
  brands?: BrandObject[]
  permissions?: BrandPermissionsObject[]
}
type BrandCreateRequest = { brand?: BrandObject }
type BrandResponse = { brand?: BrandObject; permissions?: BrandPermissionsObject[] }
type BrandUpdateRequest = { brand?: BrandObject }
type HostMappingObject = {
  cname?: string
  expected_cnames?: string[]
  is_valid?: boolean
  reason?: string
}
type BrandUserMigrationDirection = {
  from: { scope: 'account' | 'brand' }
  to: { scope: 'account' | 'brand' }
}
type BrandUserMigration = {
  account_id?: number
  active?: boolean
  brand_id?: number
  completed_at?: string | null
  direction?: BrandUserMigrationDirection
  id?: string
  jobs?: { id?: string; type?: string }[]
  mode?: 'manual' | 'auto'
  status?: 'in_progress' | 'reconciling' | 'aborted' | 'completed'
  updated_at?: string
  url?: string
}
type BrandUserMigrationsResponse = { user_migrations?: BrandUserMigration[] }
type BrandUserMigrationCreateRequest = {
  user_migration: { direction: BrandUserMigrationDirection; mode: 'manual' | 'auto' }
}
type BrandUserMigrationResponse = { user_migration?: BrandUserMigration }
type CursorPaginationMeta = {
  links?: { next: string | null; prev: string | null }
  meta?: { after_cursor: string | null; before_cursor: string | null; has_more: boolean }
}
type BrandUserMigrationUsersResponse = CursorPaginationMeta & {
  remaining_users: {
    matching_users?: { id: bigint }[]
    migration_action?: 'update' | 'clone' | 'merge' | 'move_references'
    migration_id?: string
    status: 'not_started' | 'in_progress' | 'failed' | 'conflicted' | 'completed'
    status_info?: string
    user_id: bigint
  }[]
}
type BrandUserMigrationErrorResponse =
  | { error: { code?: string; message: string; title: string } }
  | {
      current_job_ids?: string[]
      description: string
      details?: { [key: string]: { description: string; error?: string }[] }
      error: string
    }
type BrandUserMigrationUserStatusResponse = {
  user_migration: {
    matching_users?: { id: bigint }[]
    migrated_user?: { id: bigint }
    migration_action?: 'update' | 'clone' | 'merge' | 'move_references'
    status:
      | 'not_started'
      | 'in_progress'
      | 'completed'
      | 'failed'
      | 'conflicted'
      | 'ignored'
      | 'not_in_migration'
    status_info?: string
    user_id: bigint
  }
}
type BrandUserMigrationPreview =
  | { action?: 'ignore' | 'update' }
  | { action?: 'clone' }
  | { action?: 'merge' }
  | { action?: 'move_references' }
  | { action?: 'conflict' }
type BrandUserMigrationPreviewResponse = { user_migration: BrandUserMigrationPreview }
type BrandUserMigrationScope = { scope: 'account' } | { brand_id: bigint; scope: 'brand' }
type BrandUserMigrationUser = {
  active?: boolean
  alias?: string | null
  created_at?: string
  custom_role_id?: bigint | null
  default_group_id?: bigint | null
  details?: string | null
  email?: string | null
  external_id?: string | null
  id: bigint
  last_login_at?: string | null
  locale?: string
  locale_id?: bigint
  name: string
  notes?: string | null
  organization_id?: bigint | null
  phone?: string | null
  photo?: { [key: string]: unknown } | null
  role?: string | null
  role_type?: number | null
  separation?: BrandUserMigrationScope
  shared_phone_number?: boolean | null
  signature?: string | null
  tags?: string[]
  updated_at?: string
  url?: string
  user_fields?: { [key: string]: unknown }
  verified?: boolean
}
type BrandUserMigrationResultResponse = {
  brand_user_migration:
    | {
        id: string
        migrated_user: BrandUserMigrationUser
        migration_action: 'update' | 'clone' | 'merge' | 'move_references' | null
        migration_id: string
        source_user: BrandUserMigrationUser
        status: 'completed'
      }
    | (
        | {
            migration_action?: 'update' | 'clone' | 'merge' | 'move_references' | null
            status?: 'in_progress' | 'completed'
          }
        | { status?: 'failed' }
        | { migration_action?: null; status?: 'conflicted' | 'ignored' }
      )
}
type BrandUserMigrationInconsistenciesResponse = CursorPaginationMeta & {
  inconsistencies: (
    | { reference_type?: 'ticket_requester' | 'ticket_collaborator' }
    | { reference_type?: 'identity' }
  )[]
}
type BrandUserMigrationBatchRequest = { user_ids: (bigint | string)[] }
type UserMigrationExecutionResult =
  | {
      action: 'update' | 'clone' | 'merge' | 'move_references'
      status?: 'completed'
      success?: true
    }
  | { action: 'conflict'; status?: 'conflicted'; success?: false }
  | {
      action: 'ignore'
      error: {
        code?:
          | 'already_at_target_scope'
          | 'user_not_found'
          | 'user_not_end_user'
          | 'user_not_in_source_scope'
      }
      status?: 'ignored'
      success?: false
    }
  | {
      action: 'ignore'
      error: { code?: 'no_brand_interaction' }
      status?: 'ignored'
      success?: false
    }
  | {
      error: { code?: 'migration_already_in_progress' }
      status?: 'already_in_flight'
      success?: false
    }
  | {
      action?: 'update' | 'clone' | 'merge' | 'move_references'
      status?: 'failed'
      success?: false
    }
type BrandUserMigrationPreviewJobResult =
  | { id: bigint; success: true; user_migration: BrandUserMigrationPreview }
  | { error: { code: string }; id: bigint; success: false }
type BrandUserMigrationJobResult = UserMigrationExecutionResult | BrandUserMigrationPreviewJobResult
type BrandUserMigrationValidationResult =
  | { status?: 'users_migrations_complete'; success?: true }
  | {
      next_job_id?: null
      status?: 'users_migrations_incomplete' | 'invalid_migration_status' | 'job_disabled'
      success?: false
    }
  | {
      inconsistencies_count: 0
      next_job_id?: null
      status?: 'no_inconsistencies_detected'
      success?: true
    }
  | {
      inconsistencies_count: number
      next_job_id?: null
      status?: 'inconsistencies_detected'
      success?: false
    }
type UserMigrationJobStatus = {
  id: string
  job_type?: string
  message?: string | null
  progress?: number | null
  results?:
    | (BrandUserMigrationJobResult[] | null)
    | UserMigrationExecutionResult
    | BrandUserMigrationValidationResult
  status: 'queued' | 'working' | 'failed' | 'completed'
  total?: number | null
  url: string
}
type UserMigrationJobStatusResponse = { job_status: UserMigrationJobStatus }
type TwitterChannelObject = {
  allow_reply?: boolean
  avatar_url?: string
  brand_id?: bigint
  can_reply?: boolean
  created_at?: string
  id: bigint
  name?: string
  screen_name: string
  twitter_user_id: bigint
  updated_at?: string
}
type TwitterChannelsResponse = { monitored_twitter_handles?: TwitterChannelObject[] }
type TwitterChannelResponse = { monitored_twitter_handle?: TwitterChannelObject }
type TwitterChannelTwicketStatusResponse = {
  statuses?: { favorited?: boolean; id?: bigint; retweeted?: boolean; user_followed?: boolean }[]
}
type TicketCreateVoicemailTicketVoiceCommentInput = {
  answered_by_id?: bigint
  call_duration?: number
  from?: string
  location?: string
  public?: boolean
  recording_type?: 'call' | 'voicemail' | 'ai'
  recording_url?: string
  started_at?: string
  to?: string
  transcription_text?: string
}
type TicketCreateVoicemailTicketInput = TicketObject & {
  additional_tags?: string[]
  remove_tags?: string[]
  via_id?: 44n | 45n | 46n
  voice_comment?: TicketCreateVoicemailTicketVoiceCommentInput
}
type TicketCreateVoicemailTicketRequest = {
  display_to_agent?: number
  ticket?: TicketCreateVoicemailTicketInput
}
type TicketResponse = { ticket?: TicketObject }
type WhatsappTemplateObject = {
  category?: string | null
  components?: { [key: string]: unknown }[] | null
  created_at?: string
  id: string
  integrations: { id: string; name?: string | null }[]
  is_active: boolean
  language: string
  name: string
  status: 'approved'
  template_id: string
  updated_at?: string
}
type WhatsappTemplatesResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  syncing?: boolean
  whatsapp_templates?: WhatsappTemplateObject[]
}
type WhatsappTemplateLanguagesResponse = {
  integration_id?: string | null
  whatsapp_template_languages?: { code: string; label: string }[]
}
type TicketChatCommentRedactionResponse = {
  chat_event?: {
    id?: bigint
    type?: string
    value?: { chat_id?: string; history?: { [key: string]: unknown }[]; visitor_id?: string }
  }
}
type TicketRedactionConflictError = { description?: string; error?: string }
type TicketCommentResponse = { comment?: TicketCommentObject }
type CountryObject = {
  calling_code?: string
  code: string
  id: number
  name: string
  region?: string
}
type CustomObject = {
  allows_attachments?: boolean
  allows_photos?: boolean
  created_at?: string
  created_by_user_id?: string
  description?: string
  include_in_list_view: boolean
  key: string
  raw_description?: string
  raw_title?: string
  raw_title_pluralized?: string
  title: string
  title_pluralized: string
  updated_at?: string
  updated_by_user_id?: string
  url?: string
}
type CustomObjectsResponse = { custom_objects?: CustomObject[] }
type CustomObjectCreateInput = {
  allows_attachments?: boolean
  allows_photos?: boolean
  description?: string
  include_in_list_view?: boolean
  key?: string
  title?: string
  title_pluralized?: string
}
type CustomObjectsCreateRequest = { custom_object?: CustomObjectCreateInput }
type CustomObjectResponse = { custom_object?: CustomObject }
type CustomObjectUpdateInput = {
  allows_attachments?: boolean
  allows_photos?: boolean
  description?: string
  include_in_list_view?: boolean
  title?: string
  title_pluralized?: string
}
type CustomObjectsUpdateRequest = { custom_object?: CustomObjectUpdateInput }
type AccessRuleCondition = {
  field?: string
  operator?:
    | 'is'
    | 'is_not'
    | 'greater_than'
    | 'less_than'
    | 'greater_than_equal'
    | 'less_than_equal'
    | 'includes'
    | 'not_includes'
    | 'matches'
    | 'present'
  value?: string | number | number | boolean | null
}
type AccessRule = {
  conditions?: { all?: AccessRuleCondition[]; any?: AccessRuleCondition[] }
  created_at?: string
  description?: string
  id?: bigint
  title?: string
  updated_at?: string
}
type AccessRulesResponse = { access_rules?: AccessRule[] }
type AccessRuleCreateRequest = {
  access_rule?: {
    conditions?: { all?: AccessRuleCondition[]; any?: AccessRuleCondition[] }
    description?: string
    title?: string
  }
}
type AccessRuleResponse = { access_rule?: AccessRule }
type AccessRuleUpdateRequest = {
  access_rule?: {
    conditions?: { all?: AccessRuleCondition[]; any?: AccessRuleCondition[] }
    description?: string
    title?: string
  }
}
type AccessRuleFieldDefinition = {
  group?: string
  metadata?: {
    collection_key?: string
    field_id?: bigint | null
    item_key?: string
    source?: string | null
    url?: string
  }
  nullable?: boolean
  operators?: { format?: string; terminal?: boolean; title?: string; value?: string }[]
  repeatable?: boolean
  subject?: string
  title?: string
  type?: string
  values?: { dynamic?: boolean; enabled?: boolean; title?: string; value?: string }[]
}
type AccessRuleDefinitionsResponse = {
  definitions?: {
    conditions_all?: AccessRuleFieldDefinition[]
    conditions_any?: AccessRuleFieldDefinition[]
  }
}
type CustomFieldOptionObject = {
  allow_solving?: boolean
  default?: boolean
  id?: bigint
  name: string
  position?: number
  raw_name?: string
  url?: string
  value: string
}
type CustomFieldObject = {
  active?: boolean
  created_at?: string
  custom_field_options?: CustomFieldOptionObject[]
  description?: string
  id?: bigint
  key: string
  position?: number
  raw_description?: string
  raw_title?: string
  regexp_for_validation?: string | null
  relationship_filter?: { [key: string]: unknown }
  system?: boolean
  tag?: string
  title: string
  type: string
  updated_at?: string
  url?: string
}
type CustomObjectFieldPropertiesObject = {
  allowed_currencies?: string[]
  autoincrement_enabled?: boolean
  autoincrement_next_sequence?: number
  autoincrement_padding?: number
  autoincrement_prefix?: string
  cascade_permissions_enabled?: boolean
  is_unique?: boolean
  rollup_aggregated_field?: string | null
  rollup_aggregated_field_title?: string
  rollup_aggregation_type?: 'COUNT' | 'SUM' | 'MIN' | 'MAX'
  rollup_child_object?: string
  rollup_filter_criteria?: { [key: string]: unknown } | null
}
type CustomObjectField = CustomFieldObject & {
  properties?: CustomObjectFieldPropertiesObject
  readonly?: boolean
  relationship_target_type?: string
  required?: boolean
}
type CustomObjectFieldsResponse = { custom_object_fields?: CustomObjectField[] }
type CustomObjectFieldsCreateRequest = { custom_object_field?: CustomObjectField }
type CustomObjectFieldResponse = { custom_object_field?: CustomObjectField }
type CustomObjectFieldOptionInput = {
  id: bigint | (string | null)
  name?: string
  raw_name?: string
  value?: string
}
type CustomObjectFieldFilterConditionInput = {
  field?: string
  operator?: string
  value?: (string | null) | string[]
}
type CustomObjectFieldRelationshipFilterInput = {
  all?: CustomObjectFieldFilterConditionInput[]
  any?: CustomObjectFieldFilterConditionInput[]
}
type CustomObjectFieldUpdateInput = {
  active?: boolean
  custom_field_options?: CustomObjectFieldOptionInput[] | null
  description?: string
  position?: number
  properties?: CustomObjectFieldPropertiesObject | ({ [key: string]: unknown } | null)
  raw_description?: string
  raw_title?: string
  regexp_for_validation?: string
  relationship_filter?:
    | CustomObjectFieldRelationshipFilterInput
    | ({ [key: string]: unknown } | null)
  required?: boolean
  tag?: string
  title?: string
}
type CustomObjectFieldsUpdateRequest = { custom_object_field?: CustomObjectFieldUpdateInput }
type CustomObjectFieldsReorderRequest = { custom_object_field_ids: string[] }
type CustomObjectRecord = {
  created_at?: string
  created_by_user_id?: string
  custom_object_fields?: { [key: string]: unknown }
  custom_object_key?: string
  external_id?: string | null
  id?: string
  name: string
  photo?: { [key: string]: unknown } | null
  updated_at?: string
  updated_by_user_id?: string
  url?: string
}
type CustomObjectRecordsBulkCreateRequest = {
  job?: { action?: string; items?: (CustomObjectRecord | string)[]; unique_field_key?: string }
}
type CustomObjectRecordsJobsResponse = {
  job_status?: {
    id?: string
    message?: string | null
    progress?: number | null
    results?: CustomObjectRecord[] | null
    status?: string
    total?: number
    url?: string
  }
}
type CustomObjectLimitsResponse = { count?: number; limit?: number }
type PermissionAction = { allowed?: boolean; rule_id?: bigint | null }
type PermissionPolicy = {
  id?: string
  records?: {
    create?: PermissionAction
    delete?: PermissionAction
    read?: PermissionAction
    update?: PermissionAction
  }
  role_name?: string
}
type PermissionPoliciesResponse = { policies?: PermissionPolicy[] }
type PermissionPolicyResponse = { policy?: PermissionPolicy }
type PermissionPolicyUpdateRequest = {
  policy?: {
    records?: {
      create?: PermissionAction
      delete?: PermissionAction
      read?: PermissionAction
      update?: PermissionAction
    }
  }
}
type CustomObjectRecordsResponse = {
  count?: number
  custom_object_records?: CustomObjectRecord[]
  links?: { next: string | null; prev: string | null }
  meta?: { after_cursor: string | null; before_cursor: string | null; has_more: boolean }
}
type CustomObjectRecordsCreateRequest = { custom_object_record?: CustomObjectRecord }
type CustomObjectRecordResponse = { custom_object_record?: CustomObjectRecord }
type CustomObjectRecordsUpsertRequest = { custom_object_record?: CustomObjectRecord }
type CustomObjectRecordUpdateInput = {
  custom_object_fields?: { [key: string]: unknown } | null
  external_id?: string | null
  name?: string | null
  photo?: { uploaded_data?: string } | null
}
type CustomObjectRecordsUpdateRequest = {
  custom_object_record?: CustomObjectRecordUpdateInput | ({ [key: string]: unknown } | null)
}
type CustomObjectRecordAttachment = {
  content_type?: string
  content_url?: string
  created_at?: string
  created_by?: string
  custom_object_record_id?: string
  filename?: string
  id?: string
  malware_access_override?: boolean
  malware_scan_completed_at?: string | null
  malware_scan_status?: 'malware_found' | 'malware_not_found' | 'failed_to_scan' | 'not_scanned'
  size?: number
}
type CustomObjectRecordAttachmentsResponse = {
  custom_object_record_attachments?: CustomObjectRecordAttachment[]
}
type CustomObjectRecordAttachmentResponse = {
  custom_object_record_attachment?: CustomObjectRecordAttachment
}
type CustomObjectRecordAttachmentUpdateRequest = {
  custom_object_record_attachment: { malware_access_override: boolean }
}
type CustomObjectRecordFilteredSearchCondition = {
  field_key?: { operator?: string; value?: string | number | (string | number)[] } | null
}
type CustomObjectRecordsFilteredSearchRequestBasic = {
  filter?: CustomObjectRecordFilteredSearchCondition
}
type CustomObjectRecordFilterExpressionLevel1 = CustomObjectRecordFilteredSearchCondition & {
  [key: string]: unknown
}
type CustomObjectRecordFilterExpressionLevel2 =
  | CustomObjectRecordFilterExpressionLevel1
  | { $and: CustomObjectRecordFilterExpressionLevel1[] }
  | { $or: CustomObjectRecordFilterExpressionLevel1[] }
type CustomObjectRecordFilterExpressionLevel3 =
  | CustomObjectRecordFilterExpressionLevel1
  | { $and: CustomObjectRecordFilterExpressionLevel2[] }
  | { $or: CustomObjectRecordFilterExpressionLevel2[] }
type CustomObjectRecordFilterExpressionLevel4 =
  | CustomObjectRecordFilterExpressionLevel1
  | { $and: CustomObjectRecordFilterExpressionLevel3[] }
  | { $or: CustomObjectRecordFilterExpressionLevel3[] }
type CustomObjectRecordFilterExpressionLevel5 =
  | CustomObjectRecordFilterExpressionLevel1
  | { $and: CustomObjectRecordFilterExpressionLevel4[] }
  | { $or: CustomObjectRecordFilterExpressionLevel4[] }
type CustomObjectRecordFilterExpression =
  | CustomObjectRecordFilterExpressionLevel1
  | { $and: CustomObjectRecordFilterExpressionLevel5[] }
  | { $or: CustomObjectRecordFilterExpressionLevel5[] }
type CustomObjectRecordsFilteredSearchRequestComplex = {
  filter?: {
    $and?: CustomObjectRecordFilterExpression[]
    $or?: CustomObjectRecordFilterExpression[]
  }
}
type TriggerActionObject = { field?: string; value?: string | number | (string | number)[] }
type TriggerConditionObject = {
  field?: string
  operator?: string
  value?: string | number | (string | number)[]
}
type TriggerConditionsObject = {
  all?: TriggerConditionObject[] | null
  any?: TriggerConditionObject[] | null
}
type ObjectTriggerObject = {
  actions: TriggerActionObject[]
  active?: boolean
  conditions: TriggerConditionsObject
  created_at?: string
  default?: boolean
  description?: string
  id?: bigint
  position?: number
  raw_title?: string
  title: string
  updated_at?: string
  url?: string
}
type ObjectTriggersResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  triggers?: ObjectTriggerObject[]
}
type ObjectTriggerRequest = { trigger?: ObjectTriggerObject }
type ObjectTriggerResponse = { trigger?: ObjectTriggerObject }
type ObjectTriggerUpdateObject = {
  actions?: TriggerActionObject[]
  active?: boolean
  conditions?: TriggerConditionsObject
  created_at?: string
  default?: boolean
  description?: string
  id?: bigint
  position?: number
  raw_title?: string
  title?: string
  updated_at?: string
  url?: string
}
type ObjectTriggerUpdateRequest = { trigger?: ObjectTriggerUpdateObject }
type ObjectTriggerActionDefinitionObject = {
  group?: string
  nullable?: boolean
  repeatable?: boolean
  subject?: string
  title?: string
  type?: string
  values?: { enabled?: boolean; format?: string; title?: string; value?: string }[]
}
type ObjectTriggerConditionDefinitionObjectAll = {
  group?: string
  nullable?: boolean
  operators?: { format?: string; terminal?: boolean; title?: string; value?: string }[]
  repeatable?: boolean
  subject?: string
  title?: string
  type?: string
  values?: { enabled?: boolean; title?: string; value?: string }[]
}
type ObjectTriggerConditionDefinitionObjectAny = {
  group?: string
  nullable?: boolean
  operators?: { format?: string; terminal?: boolean; title?: string; value?: string }[]
  repeatable?: boolean
  subject?: string
  title?: string
  type?: string
  values?: { enabled?: boolean; title?: string; value?: string }[]
}
type ObjectTriggerDefinitionObject = {
  actions?: ObjectTriggerActionDefinitionObject[]
  conditions_all?: ObjectTriggerConditionDefinitionObjectAll[]
  conditions_any?: ObjectTriggerConditionDefinitionObjectAny[]
}
type ObjectTriggerDefinitionResponse = { definitions?: ObjectTriggerDefinitionObject }
type ObjectTriggerBulkUpdateItem = { active?: boolean; id: bigint; position?: number }
type ObjectTriggerBulkUpdateRequest = { triggers?: ObjectTriggerBulkUpdateItem[] }
type CustomRoleConfigurationObject = {
  actions_access?: string
  ai_agents?: { role?: string }
  analytics?: {
    access?: string
    brands_ticket_access?: string
    export_analytics_data?: boolean
    groups_ticket_access?: string
    manage_custom_alerts?: boolean
    manage_custom_datasets?: boolean
    ticket_access_selected_brands?: string[]
    ticket_access_selected_groups?: string[]
    use_ai_dashboard_builder?: boolean
    use_ai_dataset_builder?: boolean
    use_analyst_copilot?: boolean
    use_conversational_assistant?: boolean
    use_deep_exploration?: boolean
    view_zra_anomaly_detection?: boolean
    view_zra_trending_topics?: boolean
  }
  assign_agent_statuses?: boolean
  assign_tickets_to_any_group?: boolean
  brands_ticket_access?: string
  capacity_rules_access?: string
  change_management_access?: string
  chat_access?: boolean
  delete_brands?: boolean
  end_user_list_access?: string
  end_user_profile_access?: string
  execute_it_asset_management_actions?: boolean
  explore_access?: string
  export_views?: boolean
  forum_access?: string
  forum_access_restricted_content?: boolean
  group_access?: boolean
  groups_ticket_access?: string
  it_asset_management_access?: boolean
  light_agent?: boolean
  macro_access?: string
  manage_api_credentials?: boolean
  manage_approval_requests?: boolean
  manage_brands?: string
  manage_business_rules?: boolean
  manage_change_management_configuration?: boolean
  manage_contextual_workspaces?: boolean
  manage_deletion_schedules?: string
  manage_dynamic_content?: boolean
  manage_end_user_settings?: boolean
  manage_extensions_and_channels?: boolean
  manage_facebook?: boolean
  manage_ip_bans?: boolean
  manage_it_asset_configuration?: boolean
  manage_macro_content_suggestions?: boolean
  manage_malicious_attachments?: boolean
  manage_organization_fields?: boolean
  manage_support_apps?: boolean
  manage_ticket_fields?: boolean
  manage_ticket_forms?: boolean
  manage_ticket_settings?: boolean
  manage_user_fields?: boolean
  manage_user_own_contacts?: boolean
  manage_user_own_forwarding_numbers?: boolean
  manage_user_own_photo?: boolean
  mask_end_user_email?: boolean
  mask_end_user_name?: boolean
  mask_end_user_phone?: boolean
  moderate_forums?: boolean
  modify_closed_tickets?: boolean
  organization_editing?: boolean
  organization_notes_editing?: boolean
  read_macro_content_suggestions?: boolean
  report_access?: string
  side_conversation_create?: boolean
  ticket_access?: string
  ticket_comment_access?: string
  ticket_deletion?: boolean
  ticket_editing?: boolean
  ticket_merge?: boolean
  ticket_tag_editing?: boolean
  twitter_search_access?: boolean
  update_user_own_alias?: boolean
  update_user_own_name?: boolean
  update_user_own_signature?: boolean
  use_conversational_assistance?: boolean
  user_view_access?: string
  view_access?: string
  view_access_logs?: boolean
  view_audit_logs?: boolean
  view_deleted_tickets?: boolean
  view_filter_tickets?: boolean
  view_reduced_count?: boolean
  voice_access?: boolean
  voice_dashboard_access?: boolean
}
type CustomRoleObject = {
  configuration?: CustomRoleConfigurationObject
  created_at?: string
  description?: string
  id?: bigint
  name: string
  role_type: number
  team_member_count?: number
  updated_at?: string
}
type CustomRolesResponse = { custom_roles?: CustomRoleObject[] }
type CustomRoleResponse = { custom_role?: CustomRoleObject }
type BulkUpdateDefaultCustomStatusRequest = { ids?: string }
type BulkUpdateDefaultCustomStatusResponse = { [key: string]: unknown }
type CustomStatusObject = {
  active?: boolean
  agent_label: string
  created_at?: string
  default?: boolean
  description?: string
  end_user_description?: string
  end_user_label?: string
  id?: bigint
  raw_agent_label?: string
  raw_description?: string
  raw_end_user_description?: string
  raw_end_user_label?: string
  status_category: 'new' | 'open' | 'pending' | 'hold' | 'solved'
  updated_at?: string
  url?: string
}
type CustomStatusesResponse = { custom_statuses?: CustomStatusObject[] }
type CustomStatusUpdateInput = {
  active?: boolean
  agent_label?: string
  description?: string
  end_user_description?: string
  end_user_label?: string
}
type CustomStatusCreateInput = CustomStatusUpdateInput & {
  status_category: 'new' | 'open' | 'pending' | 'hold' | 'solved'
}
type CustomStatusCreateRequest = { custom_status: CustomStatusCreateInput }
type CustomStatusResponse = { custom_status?: CustomStatusObject }
type CustomStatusUpdateRequest = { custom_status?: CustomStatusUpdateInput }
type TicketFormStatusObject = { custom_status_id?: bigint; id?: string; ticket_form_id?: bigint }
type TicketFormStatusesResponse = { ticket_form_statuses?: TicketFormStatusObject[] }
type ListDeletedTicketsResponse = {
  deleted_tickets?: {
    actor?: { id?: bigint; name?: string }
    deleted_at?: string
    description?: string
    id?: bigint
    previous_state?: string
    subject?: string | null
  }[]
} & OffsetPaginationObject & {
    links?: { next?: string | null; prev?: string | null }
    meta?: { after_cursor?: string | null; before_cursor?: string | null; has_more?: boolean }
  }
type CreateResourceResult = { id: bigint; index: number }
type UpdateResourceResult = {
  action: string
  errors?: string
  id: bigint
  status: string
  success: boolean
  title?: string
}
type FailedResult = { action: string; details: string; error: string; id: bigint; success: boolean }
type JobStatusResultObject = CreateResourceResult | UpdateResourceResult | FailedResult
type JobStatusObject = {
  id?: string
  job_type?: string
  message?: string | null
  progress?: number | null
  results?: (JobStatusResultObject[] | null) | { success: boolean }
  status?: string
  total?: number | null
  url?: string
}
type JobStatusResponse = { job_status?: JobStatusObject }
type DeletedUserObject = {
  active: boolean
  created_at: string
  email: string | null
  id: bigint
  locale: string
  locale_id: bigint
  name: string
  organization_id: bigint | null
  phone: string | null
  photo: { [key: string]: unknown } | null
  role: string
  separation?: { brand_id?: bigint; scope?: 'account' | 'brand' } | null
  shared_phone_number: string | null
  time_zone: string
  updated_at: string
  url: string
}
type DeletedUsersResponse = { deleted_users?: DeletedUserObject[] }
type DeletedUserResponse = { deleted_user?: DeletedUserObject }
type CountResponse = { count?: { refreshed_at?: string | null; value?: number } }
type DeletionSchedule = {
  active?: boolean
  conditions?: ConditionsObject
  created_at?: string
  default?: boolean
  description?: string
  id?: bigint
  object?: string
  title?: string
  updated_at?: string
  url?: string
}
type DynamicContentVariantObject = {
  active?: boolean
  content: string
  created_at?: string
  default?: boolean
  id?: bigint
  locale_id: bigint
  outdated?: boolean
  updated_at?: string
  url?: string
}
type DynamicContentObject = {
  created_at?: string
  default_locale_id: bigint
  id?: bigint
  name: string
  outdated?: boolean
  placeholder?: string
  updated_at?: string
  url?: string
  variants: DynamicContentVariantObject[]
}
type DynamicContentsResponse = { items?: DynamicContentObject[] }
type DynamicContentItemVariantInput = {
  content: string
  default?: boolean | null
  locale_id: bigint
}
type DynamicContentInput = {
  content?: string
  default_locale_id?: bigint | null
  name: string
  variants?: DynamicContentItemVariantInput[] | null
}
type DynamicContentRequest = { item: DynamicContentInput }
type DynamicContentResponse = { item?: DynamicContentObject }
type DynamicContentUpdateInput = { name?: string }
type DynamicContentUpdateRequest = { item: DynamicContentUpdateInput }
type DynamicContentVariantsResponse = { variants?: DynamicContentVariantObject[] }
type DynamicContentVariantInput = {
  active?: boolean | null
  content: string
  default?: boolean | null
  locale_id: bigint
}
type DynamicContentVariantRequest = { variant: DynamicContentVariantInput }
type DynamicContentVariantResponse = { variant?: DynamicContentVariantObject }
type DynamicContentVariantUpdateInput = {
  active?: boolean | null
  content?: string
  default?: boolean | null
}
type DynamicContentVariantUpdateRequest = {
  variant: DynamicContentVariantUpdateInput | ({ [key: string]: unknown } | null)
}
type DynamicContentVariantsCreateManyRequest = { variants: DynamicContentVariantInput[] }
type DynamicContentVariantBulkUpdateItem = {
  active?: boolean | null
  content?: string
  default?: boolean | null
  id: bigint
}
type DynamicContentVariantsUpdateManyRequest = { variants: DynamicContentVariantBulkUpdateItem[] }
type EmailNotificationTemplateObject = {
  body?: string
  brand_ids?: string[]
  created_at?: string
  default?: boolean
  default_body?: string
  default_subject?: string
  id?: string
  subject?: string
  template_name?: string
  updated_at?: string
  url?: string
}
type EmailNotificationTemplatesResponse = {
  email_notification_templates?: EmailNotificationTemplateObject[]
} & CursorPaginationMeta
type EmailNotificationTemplateRequestError = { description?: string; error?: string }
type EmailNotificationTemplateNotFoundError = { error?: { message?: string; title?: string } }
type EmailNotificationTemplateCreateRequest = {
  email_notification_template: {
    body: string
    brand_ids?: string[] | null
    subject: string
    template_name: string
  }
}
type EmailNotificationTemplateResponse = {
  email_notification_template?: EmailNotificationTemplateObject
}
type EmailNotificationTemplateRecordInvalidError = {
  description?: string
  details?: { [key: string]: string[] }
  error?: string
}
type EmailNotificationTemplateUpdateRequest = {
  email_notification_template: {
    body?: string
    brand_ids?: string[] | null
    subject?: string
    template_name?: string
  }
}
type RecipientObject = {
  delivery_status?: { code?: string; id?: bigint; message?: string; name?: string }
  email_address?: string
  user_id?: bigint
}
type EmailNotificationObject = {
  comment_id?: bigint
  created_at?: string
  email_id?: string
  message_id?: string
  notification_id?: bigint
  recipients?: RecipientObject[]
  ticket_id?: bigint
  updated_at?: string
  url?: string
}
type EmailNotificationsResponse = { email_notifications?: EmailNotificationObject[] }
type EmailNotificationResponse = { email_notification?: EmailNotificationObject }
type UserIdentityObject = {
  brand_id?: bigint
  created_at?: string
  deliverable_state?: string
  id?: bigint
  mixed_script?: boolean
  ownership?: 'owned' | 'shared'
  primary?: boolean
  type:
    | 'email'
    | 'twitter'
    | 'facebook'
    | 'google'
    | 'phone_number'
    | 'agent_forwarding'
    | 'any_channel'
    | 'foreign'
    | 'sdk'
    | 'messaging'
  undeliverable_count?: number
  updated_at?: string
  url?: string
  user_id: bigint
  value: string
  verification_method?: 'none' | 'low' | 'sso' | 'embed' | 'full'
  verified?: boolean
  verified_at?: string | null
}
type UserIdentitiesResponse = { identities?: UserIdentityObject[] }
type EndUserIdentityCreateInput = {
  auto_ownership?: boolean | null
  ownership?: 'owned' | 'shared' | null
  primary?: boolean | null
  type:
    | 'email'
    | 'twitter'
    | 'facebook'
    | 'google'
    | 'agent_forwarding'
    | 'phone_number'
    | 'messaging'
    | 'slack'
  value: string
  verification_method?: 'none' | 'low' | null
  verified?: boolean | null
}
type EndUserIdentityCreateRequest = { identity: EndUserIdentityCreateInput }
type UserIdentityResponse = { identity?: UserIdentityObject }
type GroupMembershipObject = {
  created_at?: string
  default?: boolean
  group_id: bigint
  id?: bigint
  updated_at?: string
  url?: string
  user_id: bigint
}
type GroupMembershipsResponse = { group_memberships?: GroupMembershipObject[] }
type CreateGroupMembershipRequest = {
  group_membership: { default?: boolean; group_id: bigint; user_id: bigint }
}
type GroupMembershipResponse = { group_membership?: GroupMembershipObject }
type BulkCreateGroupMembershipsRequest = {
  group_memberships: { default?: boolean; group_id: bigint; user_id: bigint }[]
}
type GroupSLAPolicyFilterConditionObject = {
  field?: string
  operator?: string
  value?: (string | number)[]
}
type GroupSLAPolicyFilterObject = {
  all?: GroupSLAPolicyFilterConditionObject[]
  any?: GroupSLAPolicyFilterConditionObject[]
}
type GroupSLAPolicyMetricObject = {
  business_hours?: boolean
  metric?: string
  priority?: string
  target?: number
  target_in_seconds?: number
}
type GroupSLAPolicyObject = {
  created_at?: string
  description?: string
  filter: GroupSLAPolicyFilterObject
  id?: string
  policy_metrics?: GroupSLAPolicyMetricObject[]
  position?: number
  title: string
  updated_at?: string
  url?: string
}
type GroupSLAPoliciesResponse = {
  count?: number
  group_sla_policies?: GroupSLAPolicyObject[]
  next_page?: string | null
  previous_page?: string | null
}
type GroupSLAPolicyFilterConditionInput = {
  field?: string | null
  operator?: string | null
  value?: (string | null) | number | (string | number)[]
}
type GroupSLAPolicyFilterInput = {
  all?: GroupSLAPolicyFilterConditionInput[] | null
  any?: GroupSLAPolicyFilterConditionInput[] | null
}
type GroupSLAPolicyMetricInput = { [key: string]: unknown } | { [key: string]: unknown }
type GroupSLAPolicyInput = {
  description?: string
  filter: GroupSLAPolicyFilterInput
  policy_metrics?: GroupSLAPolicyMetricInput[] | null
  position?: number | null
  title: string
}
type GroupSLAPolicyRequest = { group_sla_policy: GroupSLAPolicyInput }
type GroupSLAPolicyResponse = { group_sla_policy?: GroupSLAPolicyObject }
type GroupSLAPolicyUpdateInput = {
  description?: string | null
  filter?: GroupSLAPolicyFilterInput | ({ [key: string]: unknown } | null)
  policy_metrics?: GroupSLAPolicyMetricInput[] | null
  position?: number | null
  title?: string | null
}
type GroupSLAPolicyUpdateRequest = { group_sla_policy: GroupSLAPolicyUpdateInput }
type GroupSLAPolicyFilterDefinitionResponse = {
  definitions?: {
    all?: {
      group?: string
      operators?: { title?: string; value?: string }[]
      output_key?: string | null
      target?: string | null
      title?: string
      title_for_field?: string
      value?: string
      values?: { list?: { title?: string; value?: string | number }[]; type?: string }
    }[]
    any?: {
      group?: string
      operators?: { title?: string; value?: string }[]
      output_key?: string | null
      target?: string | null
      title?: string
      title_for_field?: string
      value?: string
      values?: { list?: { title?: string; value?: string | number }[]; type?: string }
    }[]
  }
}
type GroupSLAPolicyReorderRequest = { group_sla_policy_ids: string[] }
type GroupObject = {
  created_at?: string
  default?: boolean
  deleted?: boolean
  description?: string
  id?: bigint
  is_public?: boolean
  name: string
  updated_at?: string
  url?: string
}
type GroupsResponse = { groups?: GroupObject[] }
type CreateGroupRequest = { group: { description?: string; is_public?: boolean; name: string } }
type GroupResponse = { group?: GroupObject }
type UpdateGroupRequest = { group: { description?: string; is_public?: boolean; name?: string } }
type AvailableAgentsResponse = {
  users?: {
    custom_role_id?: bigint | null
    email?: string
    entitlements?: string[] | null
    id?: bigint
    name?: string
    photo_url?: string | null
    role?: string
    role_type?: number | null
    suspended?: boolean
  }[]
} & CursorPaginationMeta
type GroupsCountObject = { count?: { refreshed_at?: string; value?: number } }
type TicketPriorityEnum = 'urgent' | 'high' | 'normal' | 'low'
type TicketImportInput = {
  assignee_id?: bigint
  brand_id?: bigint | null
  collaborators?: CollaboratorObject[]
  comment?: { value?: string } & TicketCommentObject
  comments?: {
    author_id?: bigint | null
    body?: string
    created_at?: string
    html_body?: string
    metadata?: { [key: string]: unknown }
    public?: boolean
    value?: string
  }[]
  created_at?: string
  custom_fields?: TicketFieldValueInput[]
  custom_status_id?: bigint
  description?: string
  email_ccs?: EmailCCObject[] | null
  external_id?: string
  followers?: FollowerObject[]
  group_id?: bigint
  priority?: TicketPriorityEnum
  recipient?: string
  requester_id?: bigint
  solved_at?: string
  status?: 'new' | 'open' | 'pending' | 'hold' | 'solved' | 'closed'
  subject?: string
  submitter_id?: bigint | null
  tags?: string[]
  type?: 'question' | 'incident' | 'problem' | 'task' | null
  updated_at?: string
  via?: { channel?: string; source?: { [key: string]: unknown } }
}
type TicketImportRequest = { ticket?: TicketImportInput }
type TicketBulkImportRequest = { tickets?: TicketImportInput[] }
type TimeBasedExportIncrementalTicketsResponse = {
  count?: number
  end_of_stream?: boolean
  end_time?: number
  next_page?: string | null
  tickets?: TicketObject[]
}
type IncrementalCustomObjectRecordsResponse = {
  after_cursor?: string | null
  after_url?: string | null
  before_cursor?: string | null
  before_url?: string | null
  custom_object_records?: {
    created_at?: string
    created_by_user_id?: string
    custom_object_fields?: { [key: string]: unknown }
    custom_object_key?: string
    external_id?: string | null
    id?: string
    name?: string
    updated_at?: string
    updated_by_user_id?: string
    url?: string
  }[]
  filter?: { exclude_deleted?: boolean } | null
  meta?: { has_more?: boolean }
}
type OrganizationObject = {
  children_count?: number
  created_at?: string
  details?: string | null
  domain_names?: string[]
  external_id?: string | null
  group_id?: bigint | null
  id?: bigint
  name: string
  notes?: string | null
  organization_fields?: { [key: string]: string | number | boolean | string[] | null } | null
  shared_comments?: boolean
  shared_tickets?: boolean
  tags?: string[]
  ticket_restriction?: 'restricted' | 'organization'
  updated_at?: string
  url?: string
}
type ExportIncrementalOrganizationsResponse = {
  count?: number
  end_of_stream?: boolean
  end_time?: number
  next_page?: string | null
  organizations?: OrganizationObject[]
}
type IncrementalSkillBasedRoutingAttributeValue = {
  attribute_id?: string
  id?: string
  name?: string
  time?: string
  type?: string
}
type IncrementalSkillBasedRoutingAttribute = {
  id?: string
  name?: string
  time?: string
  type?: string
}
type IncrementalSkillBasedRoutingInstanceValue = {
  attribute_value_id?: string
  id?: string
  instance_id?: string
  time?: string
  type?: string
}
type IncrementalSkillBasedRouting = {
  attribute_values?: IncrementalSkillBasedRoutingAttributeValue[]
  attributes?: IncrementalSkillBasedRoutingAttribute[]
  count?: number
  end_time?: number
  instance_values?: IncrementalSkillBasedRoutingInstanceValue[]
  next_page?: string
}
type TicketMetricEventBaseObject = {
  deleted?: boolean
  group_sla?: {
    business_hours?: boolean
    policy?: { description?: string | null; id?: string; title?: string | null }
    target?: number
  } | null
  id?: bigint
  instance_id?: bigint
  metric?:
    | 'agent_work_time'
    | 'pausable_update_time'
    | 'periodic_update_time'
    | 'reply_time'
    | 'requester_wait_time'
    | 'resolution_time'
    | 'group_ownership_time'
  sla?: {
    business_hours?: boolean
    policy?: { description?: string | null; id?: bigint; title?: string | null }
    target?: number
    target_in_seconds?: number
  } | null
  status?: { [key: string]: unknown }
  ticket_id?: bigint
  time?: string
  type?:
    | 'activate'
    | 'pause'
    | 'fulfill'
    | 'apply_sla'
    | 'apply_group_sla'
    | 'breach'
    | 'update_status'
    | 'measure'
}
type ExportIncrementalTicketEventsResponse = {
  count?: number
  end_of_stream?: boolean
  end_time?: number
  next_page?: string | null
  ticket_events?: TicketMetricEventBaseObject[]
}
type TicketMetricEventsResponse = { ticket_metric_events?: TicketMetricEventBaseObject[] } & {
  count?: number
  end_of_stream?: boolean
  end_time?: number | null
  links?: { next?: string | null; prev?: string | null }
  meta?: { after_cursor?: string | null; before_cursor?: string | null; has_more?: boolean }
  next_page?: string | null
}
type CursorBasedExportIncrementalTicketsResponse = {
  after_cursor?: string | null
  after_url?: string | null
  before_cursor?: string | null
  before_url?: string | null
  end_of_stream?: boolean
  tickets?: TicketObject[]
}
type TimeBasedExportIncrementalUsersResponse = {
  count?: number
  end_of_stream?: boolean
  end_time?: number
  next_page?: string | null
  users?: UserObject[]
}
type CursorBasedExportIncrementalUsersResponse = {
  after_cursor?: string | null
  after_url?: string | null
  before_cursor?: string | null
  before_url?: string | null
  end_of_stream?: boolean
  users?: UserObject[]
}
type ItamAssetType = {
  created_by_user_id?: bigint
  description?: string | null
  display_icon_url?: string | null
  external_id?: string | null
  field_keys?: string[]
  hierarchy_depth?: number
  icon_url?: string | null
  id?: string
  is_standard?: boolean
  name: string
  parent_id?: string | null
  photo?: { [key: string]: unknown } | null
  updated_by_user_id?: bigint
  url?: string
}
type ItamAssetTypesResponse = { asset_types?: ItamAssetType[] }
type ItamAssetTypeCreateRequest = { asset_type?: ItamAssetType }
type ItamAssetTypeResponse = { asset_type?: ItamAssetType }
type ItamRecordInvalidError = {
  description: string
  details: { [key: string]: { description?: string; error?: string }[] }
  error: string
}
type ItamAssetTypeUpdateRequest = {
  asset_type?: {
    description?: string | null
    external_id?: string | null
    name?: string
    photo?: { [key: string]: unknown } | null
  }
}
type ItamAssetField = CustomObjectField
type ItamAssetTypeFieldsResponse = { fields?: ItamAssetField[] }
type ItamAssetFieldResponse = { field?: ItamAssetField }
type ItamAsset = {
  asset_tag?: string | null
  asset_type_icon_url?: string | null
  asset_type_id: string
  created_at?: string
  created_by_user_id?: bigint
  custom_field_values?: { [key: string]: unknown }
  external_id?: string | null
  id?: string
  location_id?: string | null
  manufacturer?: string | null
  model?: string | null
  name: string
  notes?: string | null
  organization_id?: bigint | null
  purchase_cost?: number | string | null
  purchase_date?: string | null
  serial_number?: string | null
  status_id: string
  updated_at?: string
  updated_by_user_id?: bigint
  url?: string
  user_id?: bigint | null
  vendor?: string | null
  warranty_expiration?: string | null
}
type ItamAssetsResponse = {
  assets?: ItamAsset[]
  links?: { next: string | null; prev: string | null }
  meta?: { after_cursor: string | null; before_cursor: string | null; has_more: boolean }
}
type ItamAssetCreateRequest = { asset?: ItamAsset }
type ItamAssetResponse = { asset?: ItamAsset }
type ItamAssetUpdateRequest = {
  asset: {
    asset_tag?: string | null
    asset_type_id?: string
    custom_field_values?: { [key: string]: unknown } | null
    external_id?: string | null
    location_id?: string | null
    manufacturer?: string | null
    model?: string | null
    name?: string
    notes?: string | null
    organization_id?: bigint | null
    purchase_cost?: number | null
    purchase_date?: string | null
    serial_number?: string | null
    status_id?: string
    user_id?: bigint | null
    vendor?: string | null
    warranty_expiration?: string | null
  }
}
type ItamAssetBulkJobRequest = {
  job?: {
    action?: 'create' | 'update' | 'delete' | 'delete_by_external_id'
    items?: (ItamAsset | string)[]
  }
}
type ItamAssetBulkJobResponse = {
  job_status?: {
    id?: string
    message?: string | null
    progress?: number | null
    results?: ItamAsset[] | null
    status?: string
    total?: number
    url?: string
  }
}
type ItamAssetFilteredSearchCondition = {
  field_key?: { operator?: string; value?: string | number | (string | number)[] } | null
}
type ItamAssetFilteredSearchRequestBasic = { filter?: ItamAssetFilteredSearchCondition }
type ItamAssetFilteredSearchRequestComplex = {
  filter?: { $and?: ItamAssetFilteredSearchCondition[]; $or?: ItamAssetFilteredSearchCondition[] }
}
type ItamAssetFieldsResponse = { fields?: ItamAssetField[] } & CursorPaginationMeta
type ItamAssetFieldGlobalCreateRequest = {
  asset_type_ids?: string[] | 'all' | 'none'
  field?: ItamAssetField
}
type ItamAssetFieldGlobalUpdateRequest = {
  asset_type_ids?: string[] | 'all' | 'none'
  field?: ItamAssetField
}
type ItamAssetLocation = {
  created_at?: string
  external_id?: string | null
  id?: string
  name: string
  updated_at?: string
  url?: string
}
type ItamAssetLocationsResponse = { locations?: ItamAssetLocation[] } & CursorPaginationMeta
type ItamAssetLocationCreateRequest = { location?: ItamAssetLocation }
type ItamAssetLocationResponse = { location?: ItamAssetLocation }
type ItamAssetLocationUpdateRequest = { location?: { external_id?: string | null; name?: string } }
type ItamAssetStatus = {
  category?: 'available' | 'in_use' | 'unavailable' | 'end_of_life'
  created_at?: string
  description?: string | null
  external_id?: string | null
  id?: string
  is_standard?: boolean
  name: string
  updated_at?: string
  url?: string
}
type ItamAssetStatusesResponse = { statuses?: ItamAssetStatus[] }
type ItamAssetStatusCreateRequest = {
  status?: {
    category: 'available' | 'in_use' | 'unavailable' | 'end_of_life'
    description?: string | null
    external_id?: string | null
    name: string
  }
}
type ItamAssetStatusResponse = { status?: ItamAssetStatus }
type ItamAssetStatusUpdateRequest = {
  status?: { description?: string | null; external_id?: string | null; name?: string }
}
type JobStatusesResponse = CursorPaginationMeta & {
  count?: number
  job_statuses: JobStatusObject[]
  next_page?: string | null
  previous_page?: string | null
}
type LocaleObject = {
  created_at?: string
  id?: bigint
  locale?: string
  name?: string
  updated_at?: string
  url?: string
}
type LocalesResponse = { locales?: LocaleObject[] }
type LocaleResponse = { locale?: LocaleObject }
type MacroCommonObject = {
  actions: ActionObject[]
  active?: boolean
  created_at?: string
  default?: boolean
  description?: string | null
  id?: bigint
  position?: number
  raw_title?: string
  restriction?: { [key: string]: unknown } | null
  title: string
  updated_at?: string
  url?: string
}
type MacroObject = MacroCommonObject & {
  app_installation?: string | null
  attachments?: bigint[]
  categories?: string | null
  permissions?: { can_edit?: boolean } | null
  usage_1h?: number
  usage_7d?: number
  usage_24h?: number
  usage_30d?: number
  valid?: boolean
}
type MacrosResponse = { macros?: MacroObject[] } & OffsetPaginationObject & {
    links?: { next?: string | null; prev?: string | null }
    meta?: { after_cursor?: string | null; before_cursor?: string | null; has_more?: boolean }
  }
type MacroInput = {
  actions: ActionObject[]
  active?: boolean
  attachments?: bigint[]
  description?: string | null
  position?: number
  restriction?: { id?: bigint | string; ids?: (bigint | string)[]; type?: string } | null
  title: string
}
type MacroResponse = { macro?: MacroObject }
type MacroApplyTicketResponse = {
  result?: {
    ticket?: {
      assignee_id?: bigint
      comment?: { body?: string; public?: boolean; scoped_body?: string[][] }
      fields?: { id: bigint; value?: (string | null) | number | boolean | string[] }[]
      group_id?: bigint
      id?: bigint
      url?: string
    }
  }
}
type MacroAttachmentObject = {
  content_type?: string
  content_url?: string
  created_at?: string
  filename?: string
  id?: bigint
  size?: number
}
type MacroAttachmentsResponse = { macro_attachments?: MacroAttachmentObject[] }
type MacroAttachmentResponse = { macro_attachment?: MacroAttachmentObject }
type MacroCategoriesResponse = { categories?: string[] }
type MostUsedMacroObject = {
  active?: boolean
  availability_type?: string
  created_at?: string
  description?: string | null
  id?: bigint
  position?: number
  raw_title?: string
  title?: string
  updated_at?: string
}
type MostUsedMacrosResponse = { most_used_macros?: MostUsedMacroObject[] }
type MacroUpdateManyInput = { macros?: { active?: boolean; id: bigint; position?: number }[] }
type OAuthClientObject = {
  company?: string
  created_at?: string
  description?: string
  global?: boolean
  id?: bigint
  identifier: string
  kind?: string
  logo_url?: string
  name: string
  redirect_uri?: string[]
  scope?: string
  secret?: string
  updated_at?: string
  url?: string
  user_id: bigint
}
type OAuthClientsResponse = { clients?: OAuthClientObject[] }
type OauthClientResponse = { client?: OAuthClientObject }
type GlobalClientObject = {
  company?: string
  description?: string
  id?: bigint
  identifier?: string
  kind?: string
  logo_url?: string
  name?: string
}
type GlobalClientsResponse = { global_clients?: GlobalClientObject[] }
type GlobalClientResponse = { global_client?: GlobalClientObject }
type GlobalClientTokenSummaryObject = { id?: bigint; last_used_at?: string; tokens_count?: number }
type GlobalClientsTokenSummaryResponse = { global_clients?: GlobalClientTokenSummaryObject[] }
type OauthTokenObject = {
  client_id?: bigint
  created_at?: string
  expires_at?: string
  id?: bigint
  refresh_token?: string
  refresh_token_expires_at?: string
  scopes?: string[]
  token?: string
  url?: string
  used_at?: string
  user_id?: bigint
}
type OAuthTokensResponse = { tokens?: OauthTokenObject[] }
type OAuthTokenResponse = { token?: OauthTokenObject }
type OAuthTokensDeleteManyRequest = { token_ids: bigint[] }
type OrganizationFieldObject = CustomFieldObject & { relationship_target_type?: string }
type OrganizationFieldsResponse = {
  count?: number
  next_page?: string | null
  organization_fields?: OrganizationFieldObject[]
  previous_page?: string | null
}
type OrganizationFieldOptionInput = { name?: string; raw_name?: string | null; value: string }
type OrganizationFieldRelationshipFilterCondition = {
  field?: string | null
  operator?: string | null
  value?: (string | null) | string[]
}
type OrganizationFieldInput = {
  active?: boolean | null
  custom_field_options?: OrganizationFieldOptionInput[] | null
  description?: string | null
  key: string
  position?: number | null
  raw_description?: string | null
  raw_title?: string | null
  regexp_for_validation?: string | null
  relationship_filter?: {
    all?: OrganizationFieldRelationshipFilterCondition[] | null
    any?: OrganizationFieldRelationshipFilterCondition[] | null
  } | null
  relationship_target_type?: string | null
  tag?: string | null
  title?: string
  type?:
    | 'checkbox'
    | 'date'
    | 'decimal'
    | 'integer'
    | 'regexp'
    | 'text'
    | 'textarea'
    | 'tagger'
    | 'dropdown'
    | 'multiselect'
    | 'lookup'
    | null
}
type OrganizationFieldRequest = { organization_field: OrganizationFieldInput }
type OrganizationFieldResponse = { organization_field?: OrganizationFieldObject }
type OrganizationFieldOptionUpdateInput = {
  id: (bigint | null) | string
  name?: string
  raw_name?: string | null
  value?: string
}
type OrganizationFieldUpdateInput = {
  active?: boolean | null
  custom_field_options?: OrganizationFieldOptionUpdateInput[] | null
  description?: string | null
  position?: number
  raw_description?: string | null
  raw_title?: string | null
  regexp_for_validation?: string | null
  relationship_filter?: {
    all?: OrganizationFieldRelationshipFilterCondition[] | null
    any?: OrganizationFieldRelationshipFilterCondition[] | null
  } | null
  tag?: string | null
  title?: string
}
type OrganizationFieldUpdateRequest = { organization_field?: OrganizationFieldUpdateInput }
type OrganizationFieldsReorderRequest = { organization_field_ids: (bigint | string)[] }
type OrganizationMembershipObject = {
  created_at?: string
  default: boolean | null
  id?: bigint
  organization_id: bigint
  organization_name?: string
  updated_at?: string
  url?: string
  user_id: bigint
  view_tickets?: boolean
}
type OrganizationMembershipsResponse = { organization_memberships?: OrganizationMembershipObject[] }
type OrganizationMembershipInput = { organization_id?: bigint; user_id?: bigint }
type OrganizationMembershipRequest = {
  organization_id?: bigint
  organization_membership: OrganizationMembershipInput
  user_id?: bigint
}
type OrganizationMembershipResponse = { organization_membership?: OrganizationMembershipObject }
type OrganizationMembershipCreateManyItemInput = {
  organization_id?: bigint | null
  user_id?: bigint | null
}
type OrganizationMembershipCreateManyRequest = {
  organization_memberships: OrganizationMembershipCreateManyItemInput[]
}
type OrganizationMergeResponse = {
  organization_merge?: {
    id: string
    loser_id: bigint
    status: 'new' | 'in_progress' | 'error' | 'complete'
    url: string
    winner_id: bigint
  }
}
type OrganizationSubscriptionObject = {
  created_at?: string
  id?: bigint
  organization_id?: bigint
  user_id?: bigint
}
type OrganizationSubscriptionsResponse = OffsetPaginationObject & {
  organization_subscriptions?: OrganizationSubscriptionObject[]
}
type OrganizationSubscriptionInput = { organization_id?: bigint; user_id?: bigint }
type OrganizationSubscriptionCreateRequest = {
  organization_subscription?: OrganizationSubscriptionInput
}
type OrganizationSubscriptionResponse = {
  organization_subscription?: OrganizationSubscriptionObject
}
type OrganizationsResponse = {
  count?: number
  links?: { next?: string | null; prev?: string | null }
  meta?: { after_cursor?: string | null; before_cursor?: string | null; has_more?: boolean }
  next_page?: string | null
  organizations?: OrganizationObject[]
  previous_page?: string | null
}
type OrganizationCreateInput = {
  details?: string | null
  domain_names?: string[] | string
  external_id?: (string | null) | number
  group_id?: bigint | null
  name: string
  notes?: string | null
  organization_fields?: { [key: string]: unknown } | null
  shared_comments?: boolean
  shared_tickets?: boolean
  tags?: string[] | string
  ticket_restriction?: 'restricted' | 'organization' | 'organization_and_descendants' | null
}
type CreateOrganizationRequest = { organization: OrganizationCreateInput }
type OrganizationResponse = { organization?: OrganizationObject }
type OrganizationUpdateInput = {
  details?: string | null
  domain_names?: (string[] | null) | string
  external_id?: (string | null) | number
  group_id?: bigint | null
  name?: string
  notes?: string | null
  organization_fields?: { [key: string]: unknown } | null
  shared_comments?: boolean
  shared_tickets?: boolean
  tags?: (string[] | null) | string
  ticket_restriction?: 'restricted' | 'organization' | 'organization_and_descendants' | null
} | null
type UpdateOrganizationRequest = { organization?: OrganizationUpdateInput }
type Error = {
  code: string
  detail?: string
  id?: string
  links?: { [key: string]: unknown }
  source?: { [key: string]: unknown }
  status?: string
  title: string
}
type Errors = { errors?: Error[] }
type OrganizationMergeRequest = { organization_merge?: { winner_id?: bigint } }
type OrganizationMergeListResponse = {
  organization_merges?: {
    id?: string
    loser_id?: bigint
    status?: 'new' | 'in_progress' | 'error' | 'complete'
    url?: string
    winner_id?: bigint
  }[]
}
type OrganizationMetadataObject = { tickets_count?: number; users_count?: number }
type OrganizationsRelatedResponse = { organization_related?: OrganizationMetadataObject }
type RequestObject = {
  assignee_id?: bigint | null
  can_be_solved_by_me?: boolean
  can_comment?: boolean
  can_update_ccs?: boolean
  collaborator_ids?: bigint[]
  created_at?: string
  custom_fields?: { id?: bigint; value?: string | number | boolean | string[] | null }[]
  custom_status_id?: bigint
  description?: string
  due_at?: string | null
  email_cc_ids?: bigint[]
  fields?: { id?: bigint; value?: string | number | boolean | string[] | null }[]
  followup_source_id?: bigint | null
  group_id?: bigint
  id?: bigint
  is_public?: boolean
  organization_id?: bigint
  priority?: string
  recipient?: string | null
  requester_id?: bigint
  solved?: boolean
  status?: string
  subject: string
  ticket_form_id?: bigint
  type?: string
  updated_at?: string
  url?: string
  via?: TicketAuditViaObject
}
type RequestsResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  requests?: RequestObject[]
}
type TagsRequest = { tags?: (string[] | null) | string }
type TagsAddRequest = {
  safe_update?: boolean | null
  tags?: (string[] | null) | string
  updated_stamp?: string | null
  via?: { author_zrn?: string | null; channel?: string | null } | null
}
type TicketsResponse = { tickets?: TicketObject[] }
type CountOrganizationObject = { refreshed_at?: string; value?: number }
type CountOrganizationResponse = { count?: CountOrganizationObject }
type CreateManyOrganizationsRequest = { organizations: OrganizationCreateInput[] }
type OrganizationCreateOrUpdateInput = {
  details?: string | null
  domain_names?: (string[] | null) | string
  external_id?: (string | null) | number
  group_id?: bigint | null
  id?: bigint | (string | null)
  name?: string
  notes?: string | null
  organization_fields?: { [key: string]: unknown } | null
  shared_comments?: boolean
  shared_tickets?: boolean
  tags?: (string[] | null) | string
  ticket_restriction?: 'restricted' | 'organization' | 'organization_and_descendants' | null
}
type CreateOrUpdateOrganizationRequest = { organization: OrganizationCreateOrUpdateInput }
type OrganizationBulkUpdateInput = {
  details?: string | null
  domain_names?: (string[] | null) | string
  external_id?: (string | null) | number
  group_id?: bigint | null
  name?: string
  notes?: string | null
  organization_fields?: { [key: string]: unknown } | null
  shared_comments?: boolean
  shared_tickets?: boolean
  tags?: (string[] | null) | string
  ticket_restriction?: 'restricted' | 'organization' | 'organization_and_descendants' | null
}
type OrganizationBulkUpdateRequest = { organization: OrganizationBulkUpdateInput }
type OrganizationBatchUpdateItemInput = {
  details?: string | null
  domain_names?: (string[] | null) | string
  external_id?: (string | null) | number
  group_id?: bigint | null
  id?: bigint | (string | null)
  name?: string
  notes?: string | null
  organization_fields?: { [key: string]: unknown }
  shared_comments?: boolean
  shared_tickets?: boolean
  tags?: (string[] | null) | string
  ticket_restriction?: 'restricted' | 'organization' | 'organization_and_descendants' | null
}
type OrganizationBatchUpdateRequest = { organizations: OrganizationBatchUpdateItemInput[] }
type ListTicketProblemsResponse = { [key: string]: unknown }
type PushNotificationDevicesInput = string[]
type PushNotificationDevicesRequest = { push_notification_devices?: PushNotificationDevicesInput }
type QueueObject = {
  created_at?: string
  definition?: {
    all?: { field?: string; operator?: string; value?: string }[]
    any?: { field?: string; operator?: string; value?: string }[]
  }
  description?: string
  id?: string
  name?: string
  order?: number
  primary_groups?: { count?: number; groups?: { id?: bigint; name?: string }[] }
  priority?: number
  secondary_groups?: { count?: number; groups?: { id?: bigint; name?: string }[] }
  updated_at?: string
  url?: string
}
type QueuesResponse = { queues?: QueueObject[] }
type QueueConditionInput = {
  field: string
  operator?: string | null
  value?: string | number | (string | number)[]
}
type QueueDefinitionInput = {
  all?: QueueConditionInput[] | null
  any?: QueueConditionInput[] | null
}
type QueueSubqueueInput = { [key: string]: unknown } | { [key: string]: unknown }
type QueueInput = {
  definition: QueueDefinitionInput
  description?: string | null
  name: string
  predictive_routing?: boolean
  primary_groups_id?: bigint[] | null
  priority?: number | null
  secondary_groups_id?: bigint[] | null
  subqueues?: QueueSubqueueInput[] | null
}
type QueueRequest = { queue: QueueInput }
type QueueResponse = { queue?: QueueObject }
type QueueUpdateInput = {
  definition?: QueueDefinitionInput | ({ [key: string]: unknown } | null)
  description?: string | null
  name?: string
  predictive_routing?: boolean
  primary_groups_id?: bigint[] | null
  priority?: number | null
  secondary_groups_id?: bigint[] | null
  subqueues?: QueueSubqueueInput[] | null
}
type QueueUpdateRequest = { queue: QueueUpdateInput }
type DefinitionsResponse = {
  definitions?: {
    conditions_all?: {
      group?: string
      nullable?: boolean
      operators?: { terminal?: boolean; title?: string; value?: string }[]
      repeatable?: boolean
      subject?: string
      title?: string
      type?: string
      values?: { enabled?: boolean; title?: string; value?: string }[]
    }[]
    conditions_any?: {
      group?: string
      nullable?: boolean
      operators?: { terminal?: boolean; title?: string; value?: string }[]
      repeatable?: boolean
      subject?: string
      title?: string
      type?: string
      values?: { enabled?: boolean; title?: string; value?: string }[]
    }[]
  }
}
type QueuesReorderRequest = { queue_ids: string[] }
type SupportAddressObject = {
  brand_id?: bigint
  cname_status?: 'unknown' | 'verified' | 'failed'
  created_at?: string
  default?: boolean
  dns_results?: 'verified' | 'failed'
  domain_verification_code?: string
  domain_verification_status?: 'unknown' | 'verified' | 'failed'
  email: string
  forwarding_status?: 'unknown' | 'waiting' | 'verified' | 'failed'
  id?: bigint
  name?: string
  spf_status?: 'unknown' | 'verified' | 'failed'
  updated_at?: string
}
type SupportAddressesResponse = { recipient_addresses?: SupportAddressObject[] }
type SupportAddressResponse = { recipient_address?: SupportAddressObject }
type TriggerConditionDefinitionObjectAll = {
  group?: string
  nullable?: boolean
  operators?: { terminal?: boolean; title?: string; value?: string }[]
  repeatable?: boolean
  subject?: string
  title?: string
  type?: string
  values?: { enabled?: boolean; title?: string; value?: string }[]
}
type TriggerConditionDefinitionObjectAny = {
  group?: string
  nullable?: boolean
  operators?: { terminal?: boolean; title?: string; value?: string }[]
  repeatable?: boolean
  subject?: string
  title?: string
  type?: string
}
type RelationshipFilterDefinition = {
  conditions_all?: TriggerConditionDefinitionObjectAll[]
  conditions_any?: TriggerConditionDefinitionObjectAny[]
}
type RelationshipFilterDefinitionResponse = { definitions?: RelationshipFilterDefinition }
type RemoteAuthenticationObject = {
  agent: boolean
  agent_primary: boolean
  auth_flow?: 'PKCE' | 'authorization_code'
  auth_mode: 2 | 3 | 4
  auth_mode_name?: 'saml' | 'jwt' | 'oidc'
  auth_url?: string
  auto_discovery?: boolean
  brand_id?: bigint
  can_display_button_to_end_users: boolean
  can_display_button_to_team_members: boolean
  client_id?: string
  end_user: boolean
  end_user_primary: boolean
  fingerprint?: string
  id?: bigint
  ip_ranges?: string | null
  is_active?: boolean
  issuer_url?: string
  jwks_url?: string
  label?: string
  masked_client_secret?: string
  masked_secret?: string
  name: string
  priority?: number
  remote_login_url: string
  remote_logout_url: string
  scope?: string
  token_url?: string
  update_external_ids?: boolean
  user_info_url?: string
}
type RemoteAuthenticationsResponse = { remote_authentications?: RemoteAuthenticationObject[] }
type RequestEmailCCInput = {
  action?: (string | null) | number
  user_email?: string | null
  user_id?: (bigint | null) | string
  user_name?: string | null
}
type RequestViaInput = {
  channel?: (string | null) | number
  source?: (bigint | null) | string | { rel?: string }
}
type RequestInput = {
  collaborators?:
    | (bigint | string | { email?: string; name?: string } | string[])[]
    | string
    | bigint
    | ({ [key: string]: unknown } | null)
  comment: { [key: string]: unknown } | { [key: string]: unknown } | { [key: string]: unknown }
  custom_fields?:
    | (({ [key: string]: unknown } | string | number | boolean)[] | null)
    | { [key: string]: unknown }
    | string
    | number
    | boolean
  due_at?: string | null
  email_ccs?: RequestEmailCCInput[] | null
  fields?:
    | (({ [key: string]: unknown } | string | number | boolean)[] | null)
    | { [key: string]: unknown }
    | string
    | number
    | boolean
  metadata?: { [key: string]: unknown } | null
  organization_id?: bigint | null
  priority?: 'low' | 'normal' | 'high' | 'urgent' | null
  recipient?: string
  requester?: { email?: string; locale?: string; locale_id?: number; name?: string } | null
  safe_update?: boolean | null
  solved?: boolean | null
  subject?: string
  system_metadata?: { client?: string | null; ip_address?: string | null } | null
  tags?: (string[] | null) | string
  ticket_form_id?: bigint | null
  type?: 'question' | 'incident' | 'problem' | 'task' | null
  updated_stamp?: string | null
  via?: RequestViaInput | ({ [key: string]: unknown } | null)
  via_followup_source_id?: bigint | null
  via_id?: bigint | null
}
type RequestCreateRequest = { request: RequestInput }
type RequestResponse = { request?: RequestObject }
type RequestCommentInput = {
  body?: string | null
  html_body?: string | null
  uploads?: (string[] | null) | string
  value?: string | null
}
type RequestUpdateInput = {
  additional_collaborators?:
    | (bigint | string | { email?: string; name?: string } | string[])[]
    | string
    | bigint
    | ({ [key: string]: unknown } | null)
  comment?: RequestCommentInput | ({ [key: string]: unknown } | null)
  email_ccs?: RequestEmailCCInput[] | null
  organization_id?: bigint | null
  safe_update?: boolean | null
  solved?: boolean | null
  system_metadata?: { client?: string | null; ip_address?: string | null } | null
  updated_stamp?: string | null
  via?: RequestViaInput | ({ [key: string]: unknown } | null)
}
type RequestUpdateRequest = { request?: RequestUpdateInput }
type TicketCommentsResponse = { comments?: TicketCommentObject[] }
type ResourceCollectionObject = {
  created_at?: string
  id?: bigint
  resources?: { deleted?: boolean; identifier?: string; resource_id?: bigint; type?: string }[]
  updated_at?: string
}
type ResourceCollectionsResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  resource_collections?: ResourceCollectionObject[]
}
type ResourceCollectionResponse = { resource_collection?: ResourceCollectionObject }
type SkillBasedRoutingAttributeValueObject = {
  agent_skill_priority?: 'NORMAL' | 'HIGH'
  attribute_id?: string
  created_at?: string
  id?: string
  name?: string
  updated_at?: string
  url?: string
}
type SkillBasedRoutingAttributeValuesResponse = {
  attribute_values?: SkillBasedRoutingAttributeValueObject[]
}
type SkillBasedRoutingAttributeValueWithoutPriorityObject = {
  attribute_id?: string
  created_at?: string
  id?: string
  name?: string
  updated_at?: string
  url?: string
}
type SkillBasedRoutingAttributeValuesWithoutPriorityResponse = {
  attribute_values?: SkillBasedRoutingAttributeValueWithoutPriorityObject[]
}
type ManySkillBasedRoutingAttributeValues = {
  agent_id?: bigint
  agent_skill_priority?: 'NORMAL' | 'HIGH'
  attribute_id?: string
  attribute_value_id?: string
  created_at?: string
  id?: string
  name?: string
  updated_at?: string
  url?: string
}
type ManySkillBasedRoutingAttributeValuesResponse = {
  count?: number
  instance_values?: ManySkillBasedRoutingAttributeValues[]
  next_page?: string | null
  previous_page?: string | null
}
type SkillBasedRoutingAttributeValuesError = { error?: { message?: string; title?: string } }
type BulkSkillBasedRoutingAttributeValueJob = {
  action: string
  attributes: { attribute_values?: SkillBasedRoutingAttributeValueObject[] }
  items: number[]
}
type BulkSkillBasedRoutingAttributeValuesRequest = { job?: BulkSkillBasedRoutingAttributeValueJob }
type SkillBasedRoutingAttributeObject = {
  created_at?: string
  id?: string
  name: string
  updated_at?: string
  url?: string
}
type SkillBasedRoutingAttributesResponse = {
  attributes?: SkillBasedRoutingAttributeObject[]
  count?: number
  next_page?: string | null
  previous_page?: string | null
}
type SkillBasedRoutingAttributeResponse = { attribute?: SkillBasedRoutingAttributeObject }
type SkillBasedRoutingAttributeValueResponse = {
  attribute_value?: SkillBasedRoutingAttributeValueObject
}
type SkillBasedRoutingAttributeDefinitions = {
  definitions?: {
    conditions_all?: { subject?: string; title?: string }[]
    conditions_any?: { subject?: string; title?: string }[]
  }
}
type SkillBasedRoutingTicketFulfilledResponse = { fulfilled_ticket_ids?: bigint[] }
type SkillBasedRoutingAttributeValueIdsRequest = { attribute_value_ids?: string[] | null }
type SatisfactionRatingObject = {
  assignee_id: bigint
  comment?: string
  created_at?: string
  group_id: bigint
  id?: bigint
  reason?: string
  reason_code?: number
  reason_id?: bigint
  requester_id: bigint
  score: string
  ticket_id: bigint
  updated_at?: string
  url?: string
}
type SatisfactionRatingsResponse = { satisfaction_ratings?: SatisfactionRatingObject[] }
type SatisfactionRatingResponse = { satisfaction_rating?: SatisfactionRatingObject }
type SatisfactionRatingsCountResponse = { count?: { refreshed_at?: string; value?: number } }
type SatisfactionReasonObject = {
  created_at?: string
  deleted_at?: string
  id?: bigint
  raw_value?: string
  reason_code?: number
  updated_at?: string
  url?: string
  value: string
}
type SatisfactionReasonsResponse = { satisfaction_reasons?: SatisfactionReasonObject[] }
type SatisfactionReasonResponse = { satisfaction_reason?: SatisfactionReasonObject }
type SavedSearchObject = {
  created_at: string
  filters?: string
  id: string
  name: string
  query: string
  type: 'ticket' | 'user' | 'organization' | 'side_conversation' | 'article'
  updated_at?: string
}
type SavedSearchesResponse = { saved_searches?: SavedSearchObject[] }
type SavedSearchInput = {
  filters?: string
  name: string
  query: string
  type: 'ticket' | 'user' | 'organization' | 'side_conversation' | 'article'
}
type SavedSearchResponse = { saved_search?: SavedSearchObject }
type SavedSearchError = { description?: string; error?: string }
type SavedSearchValidationError = {
  description?: string
  details?: { [key: string]: { description?: string; error?: string }[] }
  error?: string
}
type SearchResultObject = {
  created_at?: string
  default?: boolean
  deleted?: boolean
  description?: string
  id?: bigint
  name?: string
  result_type?: string
  updated_at?: string
  url?: string
}
type SearchResponse = {
  count?: number
  facets?: string | null
  next_page?: string | null
  previous_page?: string | null
  results?: SearchResultObject[]
}
type SearchCountResponse = { count?: number }
type SearchExportResponse = {
  facets?: string | null
  links?: { next?: string | null; prev?: string | null }
  meta?: { after_cursor?: string | null; before_cursor?: string | null; has_more?: boolean }
  results?: SearchResultObject[]
}
type RoleAuthenticationObject = {
  enforce_sso?: boolean
  google_login?: boolean
  office_365_login?: boolean
  primary_external_auth?: string | null
  remote_login?: boolean
  security_policy_id?: bigint
  security_policy_name?: 'low' | 'medium' | 'high' | 'recommended' | 'custom'
  sso_auto_redirect?: boolean
  two_factor_enforce?: boolean
  zendesk_login?: boolean
}
type SecuritySettingsObject = {
  admins_can_set_user_passwords?: boolean
  agent_session_timeout?: number
  assumable?: boolean
  assumable_account_type?: boolean
  assumption_duration?: 'off' | 'day' | 'week' | 'month' | 'year' | 'always'
  assumption_expiration?: string | null
  authentication?: {
    agent?: RoleAuthenticationObject & {
      office_365_allowed_tids?: string
      office_365_enforce_tid?: boolean
      password?: {
        disallow_local_part_from_email?: boolean
        failed_attempts_allowed?: number
        is_available?: boolean
        max_sequence?: number | null
        password_complexity?: number
        password_duration?: number | null
        password_history_length?: number | null
        password_in_mixed_case?: boolean
        password_length?: number
      }
      remote_bypass?: number
    }
    end_user?: RoleAuthenticationObject & { facebook_login?: boolean }
  }
  csp_blocking_enabled?: boolean
  email_agent_when_sensitive_fields_changed?: boolean
  end_user_session_timeout?: number
  ip?: {
    enable_agent_ip_restrictions?: boolean
    ip_ranges?: string
    ip_restriction_enabled?: boolean
  }
  maximum_session_duration?: number
  maximum_session_duration_enabled?: boolean
  mobile_app_access?: boolean
  mobile_app_session_timeout?: number
  two_factor_last_update?: string
}
type SecuritySettingsResponse = { security_settings?: SecuritySettingsObject }
type SessionObject = {
  authenticated_at?: string | null
  id: bigint
  last_seen_at?: string | null
  url?: string | null
  user_id?: bigint | null
}
type SessionsResponse = { sessions?: SessionObject[] }
type SharingAgreementObject = {
  created_at?: string
  id?: bigint
  name?: string
  partner_name?: string | null
  remote_subdomain?: string
  status?: string
  type?: string
  updated_at?: string
  url?: string
}
type SharingAgreementsResponse = { sharing_agreements?: SharingAgreementObject[] }
type SharingAgreementCreateInput = {
  allows_public_comments?: boolean
  remote_subdomain: string
  sync_custom_fields?: boolean
  sync_tags?: boolean
}
type SharingAgreementCreateRequest = { sharing_agreement: SharingAgreementCreateInput }
type SharingAgreementResponse = { sharing_agreement?: SharingAgreementObject }
type SharingAgreementUpdateInput = {
  status?:
    | 'pending'
    | 'accepted'
    | 'declined'
    | 'inactive'
    | 'failed'
    | 'ssl_error'
    | 'configuration_error'
    | ''
    | null
}
type SharingAgreementUpdateRequest = { sharing_agreement: SharingAgreementUpdateInput }
type TicketSkipObject = {
  created_at?: string
  id?: bigint
  reason?: string
  ticket?: TicketObject
  ticket_id?: bigint
  updated_at?: string
  user_id?: bigint
}
type TicketSkipsResponse = { skips?: TicketSkipObject[] }
type TicketSkipCreateInput = { skip: { reason?: string; ticket_id: bigint } }
type TicketSkipCreation = { skip?: TicketSkipObject }
type SLAPolicyFilterConditionObject = {
  field?: string
  operator?: string
  value?: string | (string | number)[]
}
type SLAPolicyFilterObject = {
  all?: SLAPolicyFilterConditionObject[]
  any?: SLAPolicyFilterConditionObject[]
}
type SLAPolicyMetricObject = {
  business_hours?: boolean
  metric?: string
  priority?: string
  target?: number
}
type SLAPolicyObject = {
  created_at?: string
  description?: string
  filter: SLAPolicyFilterObject
  id?: bigint
  policy_metrics?: SLAPolicyMetricObject[]
  position?: number
  title: string
  updated_at?: string
  url?: string
}
type SLAPoliciesResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  sla_policies?: SLAPolicyObject[]
}
type SLAPolicyFilterConditionInput = {
  field?: string
  operator?: string
  value?: (string | null) | number | (string | number)[]
}
type SLAPolicyFilterInput = {
  all?: SLAPolicyFilterConditionInput[] | null
  any?: SLAPolicyFilterConditionInput[] | null
}
type SLAPolicyMetricSettingsInput = {
  first_reply_time?: {
    activate_on_agent_created_ticket_for_self?: boolean
    activate_on_agent_ticket_created_for_end_user_with_internal_note?: boolean
    activate_on_light_agent_on_email_forward_ticket_from_end_user?: boolean
    activate_on_ticket_created_for_end_user?: boolean
    fulfill_on_agent_internal_note?: boolean
  }
  next_reply_time?: {
    activate_on_agent_requested_ticket_with_public_comment_or_internal_note?: boolean
    activate_on_end_user_added_internal_note?: boolean
    activate_on_light_agent_internal_note?: boolean
    fulfill_on_non_requesting_agent_internal_note_after_activation?: boolean
  }
  periodic_update_time?: { activate_on_agent_internal_note?: boolean }
}
type SLAPolicyMetricInput = {
  business_hours?: boolean
  metric?: string
  priority?: string
  target?: number
  target_in_seconds?: number
}
type SLAPolicyTriggerInput = {
  actions?: { [key: string]: unknown }[]
  active?: boolean
  conditions: string
  description?: string
}
type SLAPolicyInput = {
  description?: string | null
  filter: SLAPolicyFilterInput
  metric_settings?: SLAPolicyMetricSettingsInput | ({ [key: string]: unknown } | null)
  policy_metrics?: SLAPolicyMetricInput[] | null
  policy_triggers?: SLAPolicyTriggerInput[] | null
  position?: number | null
  title: string
}
type SLAPolicyRequest = { sla_policy: SLAPolicyInput }
type SLAPolicyResponse = { sla_policy?: SLAPolicyObject }
type SLAPolicyUpdateInput = {
  description?: string | null
  filter?: SLAPolicyFilterInput | ({ [key: string]: unknown } | null)
  metric_settings?: SLAPolicyMetricSettingsInput | ({ [key: string]: unknown } | null)
  policy_metrics?: SLAPolicyMetricInput[] | null
  policy_triggers?: SLAPolicyTriggerInput[] | null
  position?: number | null
  title?: string | null
}
type SLAPolicyUpdateRequest = { sla_policy: SLAPolicyUpdateInput }
type SLAPolicyFilterDefinitionResponse = {
  definitions?: {
    all?: {
      group?: string
      operators?: { title?: string; value?: string }[]
      output_key?: string | null
      target?: string | null
      title?: string
      title_for_field?: string
      value?: string
      values?: { list?: { title?: string; value?: string | null }[]; type?: string }
    }[]
    any?: {
      group?: string
      operators?: { title?: string; value?: string }[]
      output_key?: string | null
      target?: string | null
      title?: string
      title_for_field?: string
      value?: string
      values?: { list?: { title?: string; value?: string | null }[]; type?: string }
    }[]
  }
}
type SLAPoliciesReorderRequest = { sla_policy_ids?: bigint[] | null }
type AuthorObject = { email?: string; id?: bigint; name?: string }
type SuspendedTicketObject = {
  attachments?: AttachmentObject[] | null
  author?: AuthorObject
  brand_id?: bigint
  cause?: string
  cause_id?: bigint
  content?: string
  content_html?: string
  created_at?: string
  error_messages?: { [key: string]: unknown }[] | null
  id?: bigint
  message_id?: string
  recipient?: string
  subject?: string
  ticket_id?: bigint
  updated_at?: string
  url?: string
  via?: ViaObject
}
type SuspendedTicketsResponse = { suspended_tickets?: SuspendedTicketObject[] }
type SuspendedTicketResponse = { suspended_ticket?: SuspendedTicketObject }
type RecoverSuspendedTicketResponse = { ticket?: TicketObject }
type SuspendedTicketsAttachmentsResponse = {
  upload?: { attachments?: AttachmentObject[]; token?: string }
}
type SuspendedTicketsExportResponse = { export?: { status?: string; view_id?: string } }
type RecoverSuspendedTicketsResponse = { tickets?: TicketObject[] }
type TagListTagObject = { count?: number; name?: string }
type TagsResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  tags?: TagListTagObject[]
}
type TagCountObject = { refreshed_at?: string; value?: number }
type TagCountResponse = { count?: TagCountObject }
type TargetFailureObject = {
  consecutive_failure_count?: number
  created_at?: string
  id?: bigint
  raw_request?: string
  raw_response?: string
  status_code?: number
  target_name?: string
  url?: string
}
type TargetFailuresResponse = { target_failures?: TargetFailureObject[] }
type TargetFailureResponse = { target_failure?: TargetFailureObject }
type TargetCommonFields = {
  active?: boolean
  created_at?: string
  id?: bigint
  title: string
  type: string
}
type TargetBasecamp = {
  message_id?: string
  password?: string
  project_id: string
  resource: string
  target_url: string
  todo_list_id?: string
  token: string
  username?: string
}
type TargetCampfire = {
  preserve_format?: boolean
  room: string
  ssl?: boolean
  subdomain: string
  token: string
}
type TargetClickatell = {
  api_id: string
  attribute?: string
  from?: string
  method?: string
  password: string
  target_url?: string
  to: string
  us_small_business_account?: string
  username: string
}
type TargetEmail = { email: string; subject: string }
type TargetFlowdock = { api_token: string }
type TargetGetSatisfaction = {
  account_name: string
  email: string
  password: string
  target_url?: string
}
type TargetJira = { password: string; target_url: string; username: string }
type TargetPivotal = {
  owner_by?: string
  project_id: string
  requested_by?: string
  story_labels?: string
  story_title: string
  story_type: string
  token: string
}
type TargetTwitter = { secret?: string; token?: string }
type TargetURL = {
  attribute: string
  method?: string
  password?: string
  target_url: string
  username?: string
}
type TargetHTTP = {
  content_type: string
  method: string
  password?: string
  target_url: string
  username?: string
}
type TargetYammer = { group_id?: string; token?: string }
type TargetObject = TargetCommonFields &
  (
    | TargetBasecamp
    | TargetCampfire
    | TargetClickatell
    | TargetEmail
    | TargetFlowdock
    | TargetGetSatisfaction
    | TargetJira
    | TargetPivotal
    | TargetTwitter
    | TargetURL
    | TargetHTTP
    | TargetYammer
  )
type TargetsResponse = { targets?: TargetObject[] }
type TargetResponse = { target?: TargetObject }
type TaskObject = {
  created_at?: string
  description?: string
  id?: string
  name: string
  position?: number
  required?: boolean
  updated_at?: string
}
type TaskListTemplateObject = {
  created_at?: string
  description?: string
  id?: string
  is_active?: boolean
  is_required?: boolean
  name: string
  task_count?: number
  tasks?: TaskObject[]
  updated_at?: string
  url?: string
}
type TaskListTemplatesResponse = {
  links?: { next: string | null; prev: string | null }
  meta?: { after_cursor: string | null; before_cursor: string | null; has_more: boolean }
  task_list_templates?: TaskListTemplateObject[]
}
type TaskListTemplateCreateRequest = { task_list_template?: TaskListTemplateObject }
type TaskListTemplateResponse = { task_list_template?: TaskListTemplateObject }
type TaskListTemplateUpdateRequest = {
  task_list_template: {
    description?: string
    is_active?: boolean
    is_required?: boolean
    name?: string
    tasks?: (
      | { _destroy: true; id: string }
      | { description?: string; id: string; name?: string; position?: number; required?: boolean }
      | { description?: string; name: string; position?: number; required?: boolean }
    )[]
  }
}
type TasksByTaskListTemplateIdResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  tasks?: TaskObject[]
}
type TaskListInstanceObject = {
  created_at?: string
  description?: string
  id?: string
  is_completed?: boolean
  is_required?: boolean
  name?: string
  task_count?: number
  ticket_id?: string
  updated_at?: string
}
type TaskListInstanceResponse = { task_list?: TaskListInstanceObject }
type TaskListInstanceUpdateRequest = { task_list?: { description?: string; name?: string } }
type TaskItemInstanceObject = {
  created_at?: string
  description?: string
  id?: string
  is_completed?: boolean
  is_custom?: boolean
  name: string
  updated_at?: string
  url?: string
}
type TaskItemInstancesResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  task_items?: TaskItemInstanceObject[]
}
type TaskItemCreateRequest = { task_item?: { description?: string; name: string } }
type TaskItemInstanceResponse = { task_item?: TaskItemInstanceObject }
type TaskItemUpdateRequest = {
  task_item?: { completed?: boolean; description?: string; name?: string }
}
type TicketAuditObject = {
  author_id?: bigint
  created_at?: string
  events?: { [key: string]: unknown }[]
  id?: bigint
  metadata?: { [key: string]: unknown }
  ticket_id?: bigint
  via?: TicketAuditViaObject
}
type TicketAuditsResponse = {
  after_cursor?: string
  after_url?: string
  audits?: TicketAuditObject[]
  before_cursor?: string
  before_url?: string
}
type TicketContentPin = {
  account_id?: number
  content_id?: string
  content_type?: string
  created_at?: string
  id?: string
  locale?: string | null
  ticket_id?: number
  url?: string
}
type TicketFieldCustomStatusObject = {
  active?: boolean
  agent_label?: string
  created_at?: string
  default?: boolean
  description?: string
  end_user_description?: string
  end_user_label?: string
  id?: bigint
  status_category?: 'new' | 'open' | 'pending' | 'hold' | 'solved'
  updated_at?: string
  url?: string
}
type SystemFieldOptionObject = { name?: string; value?: string }
type TicketFieldObject = {
  active?: boolean
  active_forms_count?: number
  agent_can_edit?: boolean
  agent_description?: string
  collapsed_for_agents?: boolean
  created_at?: string
  creator_app_name?: string
  creator_user_id?: bigint
  custom_field_options?: CustomFieldOptionObject[]
  custom_statuses?: TicketFieldCustomStatusObject[]
  description?: string
  editable_in_portal?: boolean
  id?: bigint
  key?: string | null
  max_selections?: number
  position?: number
  raw_description?: string
  raw_title?: string
  raw_title_in_portal?: string
  regexp_for_validation?: string | null
  relationship_filter?: { [key: string]: unknown }
  relationship_target_publicly_listable?: boolean
  relationship_target_type?: string
  removable?: boolean
  required?: boolean
  required_in_portal?: boolean
  sub_type_id?: bigint
  system_field_options?: SystemFieldOptionObject[]
  tag?: string | null
  title: string
  title_in_portal?: string
  type: string
  updated_at?: string
  url?: string
  visible_in_portal?: boolean
}
type TicketFieldsResponse = { ticket_fields?: TicketFieldObject[] }
type TicketFieldOptionInput = {
  default?: boolean
  name?: string
  raw_name?: string
  value?: string
}
type TicketFieldRelationshipFilterCondition = { field?: string; operator?: string; value?: any }
type TicketFieldInput = {
  active?: boolean
  agent_description?: string
  collapsed_for_agents?: boolean
  custom_field_options?: TicketFieldOptionInput[]
  description?: string
  editable_in_portal?: boolean
  position?: number
  raw_description?: string
  raw_title?: string
  raw_title_in_portal?: string
  regexp_for_validation?: string
  relationship_filter?: {
    all?: TicketFieldRelationshipFilterCondition[]
    any?: TicketFieldRelationshipFilterCondition[]
  }
  relationship_target_type?: string
  required?: boolean
  required_in_portal?: boolean
  sub_type_id?: number
  tag?: string
  title: string
  title_in_portal?: string
  type?:
    | 'checkbox'
    | 'partialcreditcard'
    | 'partial_credit_card'
    | 'date'
    | 'decimal'
    | 'integer'
    | 'regexp'
    | 'text'
    | 'textarea'
    | 'tagger'
    | 'multiselect'
    | 'lookup'
    | 'multi_lookup'
  visible_in_portal?: boolean
}
type TicketFieldRequest = { ticket_field: TicketFieldInput }
type TicketFieldResponse = { ticket_field?: TicketFieldObject }
type TicketFieldOptionUpdateInput = {
  default?: boolean
  id?: bigint | string
  name?: string
  raw_name?: string
  value?: string
}
type TicketFieldUpdateInput = {
  active?: boolean
  agent_description?: string
  collapsed_for_agents?: boolean
  custom_field_options?: TicketFieldOptionUpdateInput[]
  description?: string
  editable_in_portal?: boolean
  position?: number
  raw_description?: string
  raw_title?: string
  raw_title_in_portal?: string
  regexp_for_validation?: string
  relationship_filter?: {
    all?: TicketFieldRelationshipFilterCondition[]
    any?: TicketFieldRelationshipFilterCondition[]
  }
  required?: boolean
  required_in_portal?: boolean
  sub_type_id?: number
  tag?: string
  title?: string
  title_in_portal?: string
  visible_in_portal?: boolean
}
type TicketFieldUpdateRequest = { ticket_field: TicketFieldUpdateInput }
type CustomFieldOptionsResponse = {
  count?: number
  custom_field_options?: CustomFieldOptionObject[]
  next_page?: string | null
  previous_page?: string | null
}
type CustomFieldOptionResponse = { custom_field_option?: CustomFieldOptionObject }
type TicketFieldCountResponse = { count?: { refreshed_at?: string; value?: number } }
type TicketFieldsShowManyResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  ticket_fields: TicketFieldObject[]
}
type TicketFormObject = {
  active?: boolean
  agent_conditions?: { [key: string]: unknown }[]
  created_at?: string
  default?: boolean
  deleted_at?: string
  display_name?: string
  end_user_conditions?: { [key: string]: unknown }[]
  end_user_visible?: boolean
  form_type?: 'standard' | 'service_catalog'
  id?: bigint
  in_all_brands?: boolean
  name: string
  position?: number
  raw_display_name?: string
  raw_name?: string
  restricted_brand_ids?: bigint[]
  ticket_field_ids?: bigint[]
  updated_at?: string
  url?: string
}
type TicketFormsResponse = { ticket_forms?: TicketFormObject[] }
type TicketFormAgentConditionObject = {
  child_fields: {
    id: bigint
    is_required?: boolean | null
    required_on_statuses?: {
      custom_statuses?: bigint[]
      statuses?: ('new' | 'open' | 'pending' | 'hold' | 'solved')[] | null
      type?: 'ALL_STATUSES' | 'SOME_STATUSES' | 'NO_STATUSES' | null
    } | null
  }[]
  parent_field_id: bigint
  value: (string | null) | boolean
}
type TicketFormEndUserConditionObject = {
  child_fields: { id: bigint; is_required?: boolean | null }[]
  parent_field_id: bigint
  value: (string | null) | boolean
}
type TicketFormInput = {
  active?: boolean
  agent_conditions?: TicketFormAgentConditionObject[] | null
  default?: boolean
  display_name?: string | null
  end_user_conditions?: TicketFormEndUserConditionObject[] | null
  end_user_visible?: boolean
  form_type?: 'standard' | 'service_catalog' | null
  in_all_brands?: boolean | null
  name?: string
  position?: number | null
  raw_display_name?: string | null
  raw_name?: string | null
  restricted_brand_ids?: bigint[] | null
  ticket_field_ids?: bigint[] | null
}
type TicketFormRequest = { ticket_form: TicketFormInput }
type TicketFormResponse = { ticket_form?: TicketFormObject }
type TicketFormUpdateInput = {
  active?: boolean
  agent_conditions?: TicketFormAgentConditionObject[] | null
  default?: boolean
  display_name?: string | null
  end_user_conditions?: TicketFormEndUserConditionObject[] | null
  end_user_visible?: boolean
  in_all_brands?: boolean | null
  name?: string
  position?: number
  raw_display_name?: string | null
  raw_name?: string | null
  restricted_brand_ids?: bigint[] | null
  ticket_field_ids?: bigint[] | null
}
type TicketFormUpdateRequest = { ticket_form: TicketFormUpdateInput }
type CloneTicketFormRequest = { prepend_clone_title?: boolean | null }
type TicketFormStatusesCreateParams = { custom_status_id: bigint }
type TicketFormStatusesParams = { ticket_form_status: TicketFormStatusesCreateParams[] }
type TicketFormStatusesUpdateParams = { _destroy?: string; custom_status_id?: bigint; id?: string }
type UpdateTicketFormStatusesParams = { ticket_form_status: TicketFormStatusesUpdateParams[] }
type ReorderTicketFormsRequest = { ticket_form_ids: bigint[] }
type TicketMetricTimeObject = { business?: number; calendar?: number }
type TicketMetricObject = {
  agent_wait_time_in_minutes?: TicketMetricTimeObject
  assigned_at?: string
  assignee_stations?: number
  assignee_updated_at?: string
  created_at?: string
  custom_status_updated_at?: string
  first_resolution_time_in_minutes?: TicketMetricTimeObject
  full_resolution_time_in_minutes?: TicketMetricTimeObject
  group_stations?: number
  id?: bigint
  initially_assigned_at?: string
  latest_comment_added_at?: string
  on_hold_time_in_minutes?: TicketMetricTimeObject
  reopens?: number
  replies?: number
  reply_time_in_minutes?: TicketMetricTimeObject
  reply_time_in_seconds?: TicketMetricTimeObject
  requester_updated_at?: string
  requester_wait_time_in_minutes?: TicketMetricTimeObject
  solved_at?: string
  status_updated_at?: string
  ticket_id?: bigint
  updated_at?: string
  url?: string
}
type TicketMetricsResponse = { ticket_metrics?: TicketMetricObject[] }
type TicketMetricsByTicketMetricIdResponse = { ticket_metric?: TicketMetricObject }
type TicketCreateRequest = { system_metadata?: { [key: string]: unknown }; ticket: TicketObject }
type TicketUpdateRequest = { system_metadata?: { [key: string]: unknown }; ticket?: TicketObject }
type AuditObject = {
  author_id?: bigint
  created_at?: string
  events?: {
    body?: string
    field_name?: string
    id?: bigint
    type?: string
    value?: string | number
  }[]
  id?: bigint
  metadata?: { [key: string]: unknown }
  ticket_id?: bigint
  via?: ViaObject
}
type TicketUpdateResponse = { audit?: AuditObject; ticket?: TicketObject }
type TicketAuditsResponseNoneCursor = {
  audits?: TicketAuditObject[]
  count?: number
  next_page?: string | null
  previous_page?: string | null
}
type TicketAuditResponse = { audit?: TicketAuditObject }
type TicketAuditsCountResponse = { count?: { refreshed_at?: string; value?: number } }
type ListTicketCollaboratorsResponse = { [key: string]: unknown }
type TicketCommentsCountResponse = { count?: { refreshed_at?: string; value?: number } }
type ConversationLogObject = {
  attachments: AttachmentObject[]
  author: { type?: string; 'zen:sunco:user_id'?: string | null; 'zen:support:user_id'?: bigint }
  content: { [key: string]: unknown }
  created_at: string
  id: string
  metadata: { [key: string]: unknown }
  reference: string
  type: string
}
type ConversationLogResponse = {
  events?: ConversationLogObject[]
  links?: { next?: string | null; prev?: string | null }
  meta?: { after_cursor?: string | null; before_cursor?: string | null; has_more?: boolean }
}
type ListTicketEmailCCsResponse = { [key: string]: unknown }
type ListTicketFollowersResponse = { [key: string]: unknown }
type ListTicketIncidentsResponse = { [key: string]: unknown }
type TicketMergeInput = {
  ids: number[]
  source_comment?: string
  source_comment_is_public?: boolean
  target_comment?: string
  target_comment_is_public?: boolean
}
type ParentTicketTaskItemObject = {
  description?: string | null
  name?: string
  task_item_id?: string
}
type ParentTicketTaskReferenceObject = {
  parent_ticket_id?: number | null
  private?: boolean
  status?: string | null
  task_items?: ParentTicketTaskItemObject[]
}
type ParentTicketTasksResponse = { parent_ticket_tasks?: ParentTicketTaskReferenceObject[] }
type TicketRelatedInformation = {
  followup_source_ids?: string[]
  from_archive?: boolean
  incidents?: number
  jira_issue_ids?: string[]
  topic_id?: string | null
}
type SatisfactionRatingInput = {
  comment?: string | null
  reason_code?: bigint | null
  score: 'good' | 'bad'
}
type SatisfactionRatingRequest = { satisfaction_rating: SatisfactionRatingInput }
type SubticketCreateRequest = {
  subticket: {
    assignee_id?: bigint
    comment: { body: string; public?: boolean }
    requester_id?: bigint
    status?: 'new' | 'open' | 'pending' | 'hold'
    subject: string
  }
}
type TaskObjectLinkUserObject = { id?: bigint; name?: string }
type TaskObjectLinkObject = {
  created_at?: string
  created_by?: TaskObjectLinkUserObject
  id?: string
  linked_object_status?: string | null
  nice_id?: number | null
  object_type?: 'Ticket'
  private?: boolean
  task_item_instance_id?: string
  updated_at?: string
  updated_by?: TaskObjectLinkUserObject
}
type SubticketCreateResponse = {
  subticket?: { id?: number }
  task_object_link?: TaskObjectLinkObject
}
type TaskObjectLinksResponse = { task_object_links?: TaskObjectLinkObject[] }
type TaskObjectLinkCreateRequest = { link: { linked_object_id: string; object_type: 'Ticket' } }
type TaskObjectLinkResponse = { task_object_link?: TaskObjectLinkObject }
type TaskListObject = {
  created_at?: string
  description?: string
  id?: string
  is_required?: boolean
  name?: string
  task_count?: number
  task_list_template_id?: string | null
  ticket_id?: string
  updated_at?: string
}
type TaskListByTicketIdResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  task_lists?: TaskListObject[]
}
type TaskListCreateRequest = {
  task_list?: { description?: string; name?: string; task_list_template_id?: string }
}
type TaskListCreateResponse = { task_list?: TaskListObject }
type TaskListValidationErrorResponse = {
  description?: string
  details?: { [key: string]: { description?: string }[] }
  error?: string
}
type TicketsCreateRequest = { tickets?: TicketObject[] }
type TicketsUpdateRequest =
  | { ticket: TicketObject & { additional_tags?: string[]; remove_tags?: string[] } }
  | {
      tickets: (TicketObject & { additional_tags?: string[]; id: bigint; remove_tags?: string[] })[]
    }
type TimeZoneObject = {
  formatted_offset: string
  iana_name: string
  moment_packed?: string | null
  name: string
  offset: number
  translated_name: string
  url: string
}
type TriggerCategoryRuleCounts = { active_count?: bigint; inactive_count?: bigint }
type TriggerCategoriesResponse = { trigger_categories?: TriggerCategoryRuleCounts[] }
type Pagination = {
  links?: { next?: string; prev?: string }
  meta?: { after_cursor?: string; before_cursor?: string; has_more?: boolean }
}
type TriggerCategory = {
  created_at?: string
  id?: string
  name?: string
  position?: bigint
  updated_at?: string
}
type TriggerCategoryResponse = { trigger_category?: TriggerCategory }
type TriggerCategoryRequest = { name?: string; position?: bigint }
type TriggerCategoryBatchRequest = { id: string; position: bigint }
type TriggerBatchRequest = { active?: boolean; category_id?: string; id: string; position?: bigint }
type BatchJobRequest = {
  job?: {
    action?: 'patch'
    items?: { trigger_categories?: TriggerCategoryBatchRequest[]; triggers?: TriggerBatchRequest[] }
  }
}
type BatchErrorItem = Error & { trigger_id?: string }
type TriggerObject = {
  actions: TriggerActionObject[]
  active?: boolean
  all?: TriggerConditionObject[]
  any?: TriggerConditionObject[]
  brand_id?: bigint
  category?: { name?: string; position?: number }
  category_id?: string | null
  conditions?: TriggerConditionsObject
  created_at?: string
  default?: boolean
  description?: string
  id?: bigint
  position?: number
  raw_title?: string
  restriction?: { [key: string]: unknown } | null
  title: string
  updated_at?: string
  url?: string
}
type BatchJobResponse = {
  errors?: BatchErrorItem[]
  results?: { trigger_categories?: TriggerCategory[]; triggers?: TriggerObject[] }
  status?: 'complete' | 'failed'
}
type TriggersResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  triggers?: TriggerObject[]
}
type TriggerWithCategoryRequest = { trigger?: TriggerObject }
type TriggerResponse = { trigger?: TriggerObject }
type TriggerUpdateObject = {
  actions?: TriggerActionObject[]
  active?: boolean
  all?: TriggerConditionObject[]
  any?: TriggerConditionObject[]
  brand_id?: bigint
  category?: { name?: string; position?: number }
  category_id?: string | null
  conditions?: TriggerConditionsObject
  created_at?: string
  default?: boolean
  description?: string
  id?: bigint
  position?: number
  raw_title?: string
  restriction?: { [key: string]: unknown } | null
  title?: string
  updated_at?: string
  url?: string
}
type TriggerUpdateRequest = { trigger?: TriggerUpdateObject }
type TriggerSnapshotObject = {
  actions?: TriggerActionObject[]
  active?: boolean
  category_name?: string | null
  conditions?: TriggerConditionsObject
  description?: string | null
  title?: string
}
type TriggerRevisionObject = {
  author_id?: bigint
  created_at?: string
  id?: bigint
  snapshot?: TriggerSnapshotObject
  url?: string
}
type TriggerChangeObject = {
  change?: string
  content?: boolean | (string | null) | number | (string | number | boolean)[]
}
type TriggerActionDiffObject = { field?: TriggerChangeObject[]; value?: TriggerChangeObject[] }
type TriggerConditionDiffObject = {
  field?: TriggerChangeObject[]
  operator?: TriggerChangeObject[]
  value?: TriggerChangeObject[]
}
type TriggerConditionsDiffObject = {
  all?: TriggerConditionDiffObject[] | null
  any?: TriggerConditionDiffObject[] | null
}
type TriggerRevisionsResponse = {
  after_cursor?: string | null
  after_url?: string | null
  before_cursor?: string | null
  before_url?: string | null
  count?: number
  trigger_revisions?: (TriggerRevisionObject & {
    diff?: {
      actions?: TriggerActionDiffObject[]
      active?: TriggerChangeObject[]
      category_name?: TriggerChangeObject[]
      conditions?: TriggerConditionsDiffObject
      description?: TriggerChangeObject[]
      source_id?: bigint
      target_id?: bigint
      title?: TriggerChangeObject[]
    }
  })[]
  users?: UserObject[]
}
type TriggerRevisionErrorResponse = { error?: { message?: string; title?: string } }
type TriggerRevisionResponse = { trigger_revision?: TriggerRevisionObject; users?: UserObject[] }
type TriggerActionDefinitionObject = {
  group?: string
  nullable?: boolean
  repeatable?: boolean
  subject?: string
  title?: string
  type?: string
  values?: { enabled?: boolean; title?: string; value?: string }[]
}
type TriggerDefinitionObject = {
  actions?: TriggerActionDefinitionObject[]
  conditions_all?: TriggerConditionDefinitionObjectAll[]
  conditions_any?: TriggerConditionDefinitionObjectAny[]
}
type TriggerDefinitionResponse = { definitions?: TriggerDefinitionObject }
type TriggerLimitsResponse = { count?: bigint; limit?: bigint }
type TriggerReorderRequest = { trigger_ids: bigint[] }
type TriggerBulkUpdateItem = {
  active?: boolean
  category_id?: string
  id: bigint
  position?: number
}
type TriggerBulkUpdateRequest = { triggers?: TriggerBulkUpdateItem[] }
type TriggerValidationResponse = {
  errors?: { code?: string; field?: string; message?: string }[]
  valid?: boolean
}
type AttachmentUploadResponse = {
  upload?: { attachment?: AttachmentObject; attachments?: AttachmentObject[]; token?: string }
}
type UserFieldObject = CustomFieldObject & { relationship_target_type?: string }
type UserFieldsResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  user_fields?: UserFieldObject[]
}
type UserFieldOptionInput = { name: string; raw_name?: string | null; value: string }
type UserFieldPermissionsRoleInput = { role_id?: bigint; scopes?: ('read' | 'update')[] }
type UserFieldPermissionsInput = {
  restrict_access_by_role?: boolean | null
  roles?: UserFieldPermissionsRoleInput[] | null
} | null
type UserFieldRelationshipFilterCondition = {
  field?: string | null
  operator?: string | null
  value?: (string | null) | string[]
}
type UserFieldInput = {
  active?: boolean | null
  custom_field_options?: UserFieldOptionInput[] | null
  description?: string | null
  key: string
  permissions?: UserFieldPermissionsInput
  position?: number | null
  raw_description?: string | null
  raw_title?: string | null
  regexp_for_validation?: string
  relationship_filter?: {
    all?: UserFieldRelationshipFilterCondition[] | null
    any?: UserFieldRelationshipFilterCondition[] | null
  } | null
  relationship_target_type?: string | null
  tag?: string | null
  title: string
  type?:
    | 'checkbox'
    | 'date'
    | 'decimal'
    | 'integer'
    | 'regexp'
    | 'text'
    | 'textarea'
    | 'dropdown'
    | 'tagger'
    | 'multiselect'
    | 'lookup'
    | null
}
type UserFieldRequest = { user_field: UserFieldInput }
type UserFieldResponse = { user_field?: UserFieldObject }
type UserFieldOptionUpdateInput = {
  id: bigint | (string | null)
  name?: string
  raw_name?: string | null
  value?: string
}
type UserFieldUpdateInput = {
  active?: boolean | null
  custom_field_options?: UserFieldOptionUpdateInput[] | null
  description?: string | null
  permissions?: UserFieldPermissionsInput
  position?: number
  raw_description?: string | null
  raw_title?: string | null
  regexp_for_validation?: string
  relationship_filter?: {
    all?: UserFieldRelationshipFilterCondition[] | null
    any?: UserFieldRelationshipFilterCondition[] | null
  } | null
  tag?: string | null
  title?: string
}
type UserFieldUpdateRequest = { user_field: UserFieldUpdateInput }
type UserFieldOptionCreateOrUpdateInput = {
  id?: bigint | null
  name: string
  position?: number
  value?: string
}
type UserFieldOptionRequest = { custom_field_option: UserFieldOptionCreateOrUpdateInput }
type UserFieldsReorderRequest = { user_field_ids: bigint[] }
type UserIdentityInput = {
  auto_ownership?: boolean
  ownership?: 'owned' | 'shared'
  primary?: boolean
  type:
    | 'email'
    | 'twitter'
    | 'facebook'
    | 'google'
    | 'phone_number'
    | 'agent_forwarding'
    | 'any_channel'
    | 'foreign'
    | 'sdk'
    | 'messaging'
  value: string
  verification_method?: 'none' | 'low' | 'sso' | 'embed' | 'full'
  verified?: boolean
}
type UserCreateInput = {
  active_brand_id?: bigint | null
  agent_brand_ids?: bigint[]
  alias?: string | null
  auto_ownership?: boolean
  custom_role_id?: bigint | null
  default_group_id?: bigint | null
  details?: string | null
  email?: string
  external_id?: string | null
  group_id?: bigint | null
  group_ids?: bigint[]
  identities?: UserIdentityInput[]
  language?: string | null
  locale?: string | null
  locale_id?: bigint | null
  moderator?: boolean | null
  name: string
  notes?: string | null
  only_private_comments?: boolean | null
  organization?: { name: string }
  organization_id?: bigint | null
  organization_ids?: bigint[] | null
  organization_name?: string | null
  password?: string
  phone?: string | null
  remote_photo_url?: string | null
  role?: string
  separation?: { scope: 'account' } | { brand_id: bigint; scope: 'brand' }
  shared_phone_number?: boolean | null
  signature?: string | null
  skip_verify_email?: boolean | null
  suspended?: boolean | null
  tags?: string[] | null
  ticket_restriction?: string | null
  time_zone?: string | null
  user_fields?: { [key: string]: unknown } | null
  verified?: boolean | null
}
type UserMergeInput = {
  active_brand_id?: bigint | null
  agent_brand_ids?: bigint[]
  alias?: string | null
  custom_role_id?: bigint | null
  default_group_id?: bigint | null
  details?: string | null
  email?: string
  external_id?: string | null
  group_id?: bigint | null
  group_ids?: bigint[]
  id?: bigint
  identities?: UserIdentityInput[]
  language?: string | null
  locale?: string | null
  locale_id?: bigint | null
  moderator?: boolean | null
  name?: string
  notes?: string | null
  only_private_comments?: boolean | null
  organization?: { name: string }
  organization_id?: bigint | null
  organization_ids?: bigint[] | null
  organization_name?: string | null
  password?: string
  phone?: string | null
  remote_photo_url?: string | null
  role?: string
  shared_phone_number?: boolean | null
  signature?: string | null
  skip_verify_email?: boolean | null
  suspended?: boolean | null
  tags?: string[] | null
  ticket_restriction?: string | null
  time_zone?: string | null
  user_fields?: { [key: string]: unknown } | null
  verified?: boolean | null
}
type UserInput = UserCreateInput | UserMergeInput
type UserRequest = { user: UserInput }
type UserResponse = { user?: UserObject }
type UserUpdateInput = {
  agent_brand_ids?: bigint[] | null
  alias?: string | null
  auto_ownership?: boolean
  custom_role_id?: bigint | null
  default_group_id?: bigint | null
  details?: string | null
  email?: string
  external_id?: string | null
  group_id?: bigint | null
  identities?: UserIdentityInput[]
  language?: string | null
  locale?: string | null
  locale_id?: bigint | null
  moderator?: boolean | null
  name?: string
  notes?: string | null
  only_private_comments?: boolean | null
  organization_id?: bigint | null
  organization_ids?: bigint[] | null
  phone?: string | null
  photo?: { [key: string]: unknown } | null
  remote_photo_url?: string | null
  role?: string
  shared_phone_number?: boolean | null
  signature?: string | null
  skip_verify_email?: boolean | null
  suspended?: boolean | null
  tags?: string[] | null
  ticket_restriction?: string | null
  time_zone?: string | null
  user_fields?: { [key: string]: unknown } | null
  verified?: boolean | null
}
type UserBrandSeparationInput = { brand_id: bigint | string; scope?: 'brand' }
type UserUpdateWithSeparationRequest = {
  user: UserUpdateInput & { separation?: UserBrandSeparationInput | { scope: 'account' } }
}
type UserCloneRequest = { user: { separation: UserBrandSeparationInput } }
type AdHocUserMigrationResponse = {
  brand_user_migration: {
    id: string
    job_status: UserMigrationJobStatus
    migration_action: 'clone'
    migration_id: null
    source_user: BrandUserMigrationUser
    status: 'in_progress' | 'completed' | 'failed'
  }
}
type ComplianceDeletionStatusObject = {
  account_subdomain: string
  action: string
  application: string
  created_at: string
  executer_id: bigint | null
  user_id: bigint
}
type ComplianceDeletionStatusesResponse = {
  compliance_deletion_statuses?: ComplianceDeletionStatusObject[]
}
type UserEntitlementObject = { is_active?: boolean; name?: string }
type UserEntitlementsFullResponse = {
  entitlements?: {
    chat?: UserEntitlementObject
    explore?: UserEntitlementObject
    guide?: UserEntitlementObject
    talk?: UserEntitlementObject
  }
}
type CreateUserGroupMembershipRequest = {
  group_membership: { default?: boolean; group_id: bigint }
}
type UserIdentityCreateInput = {
  auto_ownership?: boolean | null
  ownership?: 'owned' | 'shared' | null
  primary?: boolean | null
  skip_verify_email?: boolean | null
  type:
    | 'email'
    | 'twitter'
    | 'facebook'
    | 'google'
    | 'agent_forwarding'
    | 'phone_number'
    | 'messaging'
    | 'slack'
  value: string
  verification_method?: 'none' | 'low' | null
  verified?: boolean | null
}
type UserIdentityCreateRequest = { identity: UserIdentityCreateInput }
type UserIdentityUpdateInput = {
  auto_ownership?: boolean | null
  deliverable_state?: 'deliverable' | null
  ownership?: 'owned' | 'shared' | null
  value?: string | null
  verification_method?: 'none' | 'low' | null
  verified?: boolean | null
}
type UserIdentityUpdateRequest = { identity?: UserIdentityUpdateInput | null }
type UserMoveReferencesRequest = { brand?: { id?: bigint }; user: { id: bigint } }
type UserMoveReferencesResponse = {
  brand_user_migration: {
    id: string
    job_status: UserMigrationJobStatus
    migration_action: 'move_references'
    migration_id: null
    source_user: BrandUserMigrationUser
    status: 'in_progress' | 'completed' | 'failed'
  }
}
type UserOrganizationMembershipInput = { organization_id: bigint }
type UserOrganizationMembershipRequest = {
  organization_membership: UserOrganizationMembershipInput
}
type UserPasswordRequirementsResponse = { requirements?: string[] }
type UserRelatedObject = {
  assigned_tickets?: number
  ccd_tickets?: number
  organization_subscriptions?: number
  requested_tickets?: number
}
type UserRelatedResponse = { user_related?: UserRelatedObject }
type SessionResponse = { session?: SessionObject[] }
type SuspendedByAgentSummaryObject = { id?: bigint; name?: string }
type SuspendedByActorObject = { id?: string; zrn_type?: 'agent' | 'messaging_trigger' }
type SuspendedUserSummaryObject = { email?: string; id?: bigint; name?: string }
type SuspensionObject = {
  additional_comments?: string | null
  id?: string
  reason?:
    | 'abusive_language'
    | 'uncooperative'
    | 'impersonating_others'
    | 'extended_leave'
    | 'parental_time_off'
    | 'sabbatical'
    | 'other_reason'
    | null
  suspended_at?: string
  suspended_by?: SuspendedByAgentSummaryObject
  suspended_by_actor?: SuspendedByActorObject
  suspended_channels?: ('all' | 'messaging')[]
  suspended_user?: SuspendedUserSummaryObject
}
type SuspensionResponse = { suspension: SuspensionObject }
type SuspensionCreateRequest = {
  suspension: {
    additional_comments?: string
    reason?:
      | 'abusive_language'
      | 'uncooperative'
      | 'impersonating_others'
      | 'extended_leave'
      | 'parental_time_off'
      | 'sabbatical'
      | 'other_reason'
    suspended_by_actor_zrn?: string
    suspended_channels?: ('all' | 'messaging')[]
  }
}
type SuspensionUpdateRequest = {
  suspension: {
    additional_comments?: string
    reason?:
      | 'abusive_language'
      | 'uncooperative'
      | 'impersonating_others'
      | 'extended_leave'
      | 'parental_time_off'
      | 'sabbatical'
      | 'other_reason'
    suspended_channels?: ('all' | 'messaging')[]
  }
}
type UsersRequest = { users: UserInput[] }
type CurrentUserResponse = { user?: UserObject & { authenticity_token?: string } }
type RenewSessionResponse = { authenticity_token?: string }
type UserSettingsResponse = {
  settings?: {
    admin_center?: { has_admin_center_side_nav_open?: boolean }
    agent_home_pinned_views?: number[] | null
    lotus?: {
      agent_workspace_theme_preference?: '0' | '1' | '2'
      agent_workspace_theme_preference_for_conversation_panel?: '0' | '1' | '2'
      keyboard_shortcuts_enabled?: boolean
      macro_shortcuts_enabled?: boolean
      show_onboarding_tooltips?: boolean
      two_factor_authentication?: boolean
    }
    shared_views_order?: number[] | null
  }
}
type UserSettingsUpdateRequest = {
  settings: {
    admin_center?: { has_admin_center_side_nav_open?: boolean }
    agent_home_pinned_views?: number[] | null
    lotus?: {
      agent_workspace_theme_preference?: '0' | '1' | '2'
      agent_workspace_theme_preference_for_conversation_panel?: '0' | '1' | '2'
      keyboard_shortcuts_enabled?: boolean
      macro_shortcuts_enabled?: boolean
      show_onboarding_tooltips?: boolean
    }
    shared_views_order?: number[] | null
  }
}
type UserUpdateRequest = { user: UserUpdateInput }
type ViewObject = {
  active?: boolean
  conditions?: { [key: string]: unknown }
  created_at?: string
  default?: boolean
  description?: string
  execution?: { [key: string]: unknown }
  id?: bigint
  position?: number
  restriction?: { [key: string]: unknown }
  title?: string
  updated_at?: string
}
type ViewsResponse = {
  count?: number
  next_page?: string | null
  previous_page?: string | null
  views?: ViewObject[]
}
type ViewConditionInput = {
  field?: string | null
  operator?: string | null
  value?: (string | null) | string[]
}
type ViewOutputInput = {
  columns?: (string | bigint)[] | null
  group_by?: string | null
  group_order?: string | null
  sort_by?: string | null
  sort_order?: string | null
} | null
type ViewRestrictionInput = {
  id?: bigint | string
  ids?: (bigint | string)[] | null
  type: string
} | null
type ViewInput = {
  active?: boolean | null
  all?: ViewConditionInput[] | null
  any?: ViewConditionInput[] | null
  conditions?: { all?: ViewConditionInput[] | null; any?: ViewConditionInput[] | null } | null
  description?: string | null
  output?: ViewOutputInput
  position?: number | null
  restriction?: ViewRestrictionInput
  title: string
}
type ViewRequest = { view: ViewInput }
type ViewResponse = {
  columns?: { [key: string]: unknown }[]
  groups?: { [key: string]: unknown }[]
  rows?: { [key: string]: unknown }[]
  view?: ViewObject
}
type ViewUpdateInput = {
  active?: boolean | null
  all?: ViewConditionInput[] | null
  any?: ViewConditionInput[] | null
  conditions?: { all?: ViewConditionInput[] | null; any?: ViewConditionInput[] | null } | null
  description?: string | null
  output?: ViewOutputInput
  restriction?: ViewRestrictionInput
  title?: string
}
type ViewUpdateRequest = { view: ViewUpdateInput }
type ViewCountObject = {
  active?: boolean
  fresh?: boolean
  pretty?: string
  url?: string
  value?: number | null
  view_id?: bigint
}
type ViewCountResponse = { view_count?: ViewCountObject }
type ViewExportResponse = { export?: { status?: string; view_id?: bigint } }
type ViewsCountResponse = { count?: { refreshed_at?: string; value?: number } }
type ViewCountsResponse = { view_counts?: ViewCountObject[] }
type ViewPreviewConditionInput = {
  field?: string
  operator?: string
  value?: (string | null) | bigint | (string | bigint)[]
}
type ViewPreviewOutputInput = {
  columns?: (string | bigint)[]
  group_by?: string
  group_order?: string
  sort_by?: string
  sort_order?: string
}
type ViewPreviewInput = {
  all?: ViewPreviewConditionInput[]
  any?: ViewPreviewConditionInput[]
  conditions?: { all?: ViewPreviewConditionInput[]; any?: ViewPreviewConditionInput[] }
  id?: bigint | string
  output?: ViewPreviewOutputInput
}
type ViewPreviewRequest = { _include_archive?: boolean; paginate?: boolean; view: ViewPreviewInput }
type ViewPreviewCountConditionInput = {
  field?: string | null
  operator?: string | null
  value?: (string | null) | bigint | (string | bigint)[]
}
type ViewPreviewCountInput = {
  all?: ViewPreviewCountConditionInput[] | null
  any?: ViewPreviewCountConditionInput[] | null
  conditions?: {
    all?: ViewPreviewCountConditionInput[] | null
    any?: ViewPreviewCountConditionInput[] | null
  } | null
  id?: (bigint | null) | string
  output?: ViewOutputInput
}
type ViewPreviewCountRequest = { _include_archive?: boolean | null; view: ViewPreviewCountInput }
type WorkspaceObject = {
  activated?: boolean
  apps?: { [key: string]: unknown }[]
  conditions?: ConditionsObject
  created_at?: string
  description?: string
  id?: bigint
  macro_ids?: bigint[]
  macros?: number[]
  position?: number
  prefer_workspace_app_order?: boolean
  selected_macros?: MacroObject[]
  ticket_form_id?: bigint
  title?: string
  updated_at?: string
  url?: string
}
type WorkspaceResponse = { workspaces?: WorkspaceObject[] } & OffsetPaginationObject
type WorkspaceInput = {
  conditions?: ConditionsObject
  description?: string
  macros?: number[]
  ticket_form_id?: number
  title?: string
}
type OAuthTokenForGrantTypesObject = {
  access_token?: string
  expires_in?: number
  refresh_token?: string
  refresh_token_expires_in?: number
  scope?: string
  token_type?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api/v2/:target_type/:target_id/relationship_fields/:field_id/:source_type': {
      $get: {
        input: {
          param: { target_type: string; target_id: unknown; field_id: unknown; source_type: string }
        }
        output: ReverseLookupResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/account/email_settings': {
      $get: { input: {}; output: EmailSettingsResponse; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { json: UpdateEmailSettingsRequest }
            output: EmailSettingsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UpdateEmailSettingsRequest }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v2/account/settings': {
      $get: {
        input: { query: { authenticity_token?: string } }
        output: AccountSettingsResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { json: AccountSettingsUpdateRequest }
        output: AccountSettingsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/accounts': {
      $post: {
        input: { json: TrialAccountRequest } & { form: TrialAccountRequest }
        output: TrialAccountResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/accounts/available': {
      $get: {
        input: { query: { subdomain: string } }
        output: { success?: boolean }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/activities': {
      $get: {
        input: {
          query: {
            since?: string
            page?: number | { after?: string; before?: string; size?: number }
            sort?: string
            per_page?: unknown
            include?: string
          }
        }
        output: ActivitiesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/activities/:activity_id': {
      $get: {
        input: { param: { activity_id: unknown } }
        output: ActivityResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/activities/count': {
      $get: { input: {}; output: ActivitiesCountResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/any_channel/channelback/report_error': {
      $post: { input: {}; output: string; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/any_channel/push': {
      $post: {
        input: {}
        output: ChannelFrameworkPushResultsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/any_channel/validate_token': {
      $post: { input: {}; output: string; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/api_tokens': {
      $get:
        | {
            input: { query: { include_users?: string } }
            output: ApiTokensResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { include_users?: string } }
            output: ApiTokenErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { include_users?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { json: CreateApiTokenRequest }
            output: ApiTokenResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateApiTokenRequest }
            output: ApiTokenErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | { input: { json: CreateApiTokenRequest }; output: {}; outputFormat: string; status: 404 }
        | {
            input: { json: CreateApiTokenRequest }
            output: ApiTokenValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/api_tokens/:id': {
      $put:
        | {
            input: { param: { id: unknown } } & { json: UpdateApiTokenRequest }
            output: ApiTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateApiTokenRequest }
            output: ApiTokenErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateApiTokenRequest }
            output: ApiTokenErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: unknown } } & { json: UpdateApiTokenRequest }
            output: ApiTokenValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 400 }
        | {
            input: { param: { id: unknown } }
            output: ApiTokenErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } }
            output: ApiTokenErrorResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/approval_clarification_flow_messages': {
      $post:
        | {
            input: {
              json: {
                approval_request_id: string
                message: string
                raw?: any | null
                via?: 'SUPPORT' | 'SLACK' | '' | null
              }
            }
            output: ApprovalClarificationFlowMessagesShowResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                approval_request_id: string
                message: string
                raw?: any | null
                via?: 'SUPPORT' | 'SLACK' | '' | null
              }
            }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                approval_request_id: string
                message: string
                raw?: any | null
                via?: 'SUPPORT' | 'SLACK' | '' | null
              }
            }
            output: { errors?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                approval_request_id: string
                message: string
                raw?: any | null
                via?: 'SUPPORT' | 'SLACK' | '' | null
              }
            }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              json: {
                approval_request_id: string
                message: string
                raw?: any | null
                via?: 'SUPPORT' | 'SLACK' | '' | null
              }
            }
            output: { error?: string; errors?: any }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/approval_clarification_flow_messages/:approval_request_id': {
      $get:
        | {
            input: { param: { approval_request_id: string } }
            output: ApprovalClarificationFlowMessagesShowResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { approval_request_id: string } }
            output: { errors?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { approval_request_id: string } }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/approval_requests': {
      $get:
        | {
            input: {
              query: {
                'filter[status]'?: string
                'filter[assignee_user_id]'?: string
                'filter[assignee_group_id]'?: string
                before_cursor?: string
                after_cursor?: string
                include?: string
              }
            }
            output: ApprovalRequestsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'filter[status]'?: string
                'filter[assignee_user_id]'?: string
                'filter[assignee_group_id]'?: string
                before_cursor?: string
                after_cursor?: string
                include?: string
              }
            }
            output: ApprovalRequestErrors
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { json: ApprovalRequestCreateRequest }
            output: ApprovalRequestCreateResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ApprovalRequestCreateRequest }
            output: ApprovalRequestErrors
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id': {
      $get:
        | {
            input: { param: { workflow_instance_id: string; id: string } }
            output: ApprovalRequestShowResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflow_instance_id: string; id: string } }
            output: { errors?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workflow_instance_id: string; id: string } }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id/decision': {
      $patch:
        | {
            input: { param: { workflow_instance_id: string; id: string } } & {
              json: { notes?: string; status: string }
            }
            output: ApprovalRequestShowResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflow_instance_id: string; id: string } } & {
              json: { notes?: string; status: string }
            }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workflow_instance_id: string; id: string } } & {
              json: { notes?: string; status: string }
            }
            output: { errors?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workflow_instance_id: string; id: string } } & {
              json: { notes?: string; status: string }
            }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workflow_instance_id: string; id: string } } & {
              json: { notes?: string; status: string }
            }
            output: { errors?: string[] }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/approval_workflow_instances/:workflow_instance_id/withdraw': {
      $patch:
        | {
            input: { param: { workflow_instance_id: string } } & {
              json: { withdrawn_reason: string }
            }
            output: ApprovalWorkflowInstanceWithdrawResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflow_instance_id: string } } & {
              json: { withdrawn_reason: string }
            }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workflow_instance_id: string } } & {
              json: { withdrawn_reason: string }
            }
            output: { errors?: string[] }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workflow_instance_id: string } } & {
              json: { withdrawn_reason: string }
            }
            output: { errors?: string[] }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workflow_instance_id: string } } & {
              json: { withdrawn_reason: string }
            }
            output: { errors?: string[] }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/attachments/:attachment_id': {
      $get: {
        input: { param: { attachment_id: unknown } }
        output: AttachmentResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { attachment_id: unknown } } & { json: AttachmentUpdateRequest }
        output: AttachmentResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { attachment_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/audit_logs': {
      $get: {
        input: {
          query: {
            'ids[]'?: unknown
            'filter[source_type]'?: string
            'filter[source_id]'?: unknown
            'filter[actor_id]'?: unknown
            'filter[ip_address]'?: string
            'filter[created_at]'?: string
            'filter[action]'?: string
            sort_by?: string
            sort_order?: string
            sort?: string
            page?: { after?: string; before?: string; size?: number }
            per_page?: unknown
          }
        }
        output: AuditLogsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/audit_logs/:audit_log_id': {
      $get: {
        input: { param: { audit_log_id: unknown } }
        output: AuditLogResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/audit_logs/export': {
      $post: {
        input: {
          query: {
            'filter[source_type]'?: string
            'filter[source_id]'?: unknown
            'filter[actor_id]'?: unknown
            'filter[ip_address]'?: string
            'filter[created_at]'?: string
            'filter[action]'?: string
          }
        }
        output: string
        outputFormat: 'json'
        status: 202
      }
    }
  } & {
    '/api/v2/autocomplete/tags': {
      $get: {
        input: { query: { name?: string } }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { query: { per_page?: unknown; name?: string } } & { json: { name?: string } }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/automations': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            active?: string
            include?: string
          }
        }
        output: AutomationsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: AutomationRequest }
        output: AutomationResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/automations/:automation_id': {
      $get: {
        input: { param: { automation_id: unknown } }
        output: AutomationResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { automation_id: unknown } } & { json: AutomationUpdateRequest }
        output: AutomationResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { automation_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/automations/active': {
      $get: { input: {}; output: AutomationsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/automations/destroy_many': {
      $delete: {
        input: { query: { ids?: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/automations/search': {
      $get: {
        input: {
          query: {
            query: string
            active?: string
            sort_by?: string
            sort_order?: string
            include?: string
          }
        }
        output: AutomationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/automations/update_many': {
      $put: {
        input: { json: AutomationsUpdateManyRequest }
        output: AutomationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/bookmarks': {
      $get: { input: {}; output: BookmarksResponse; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: BookmarkCreateRequest }
            output: BookmarkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BookmarkCreateRequest }
            output: BookmarkResponse
            outputFormat: 'json'
            status: 201
          }
    }
  } & {
    '/api/v2/bookmarks/:bookmark_id': {
      $delete: {
        input: { param: { bookmark_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/brand_agents': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
          }
        }
        output: BrandAgentsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: BrandAgentCreateRequest }
        output: BrandAgentResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/brand_agents/:brand_agent_id': {
      $get: {
        input: { param: { brand_agent_id: string } }
        output: BrandAgentResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { brand_agent_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/brands': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            assignable_from?: unknown
            include_deleted?: string
            include?: 'permissions'
          }
        }
        output: BrandsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: BrandCreateRequest }
        output: BrandResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/brands/:brand_id': {
      $get: {
        input: { param: { brand_id: unknown } } & { query: { include?: string } }
        output: BrandResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { brand_id: unknown } } & { json: BrandUpdateRequest }
        output: BrandResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { brand_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/brands/:brand_id/agents': {
      $get: {
        input: { param: { brand_id: unknown } }
        output: BrandAgentsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/brands/:brand_id/check_host_mapping': {
      $get: {
        input: { param: { brand_id: unknown } }
        output: HostMappingObject
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/brands/:brand_id/logo': {
      $put: {
        input: { param: { brand_id: unknown } } & { form: { 'brand[logo][uploaded_data]': File } }
        output: BrandResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { brand_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/brands/:brand_id/user_migrations': {
      $get: {
        input: { param: { brand_id: unknown } }
        output: BrandUserMigrationsResponse
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { brand_id: unknown } } & { json: BrandUserMigrationCreateRequest }
            output: BrandUserMigrationResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { brand_id: unknown } } & { json: BrandUserMigrationCreateRequest }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { brand_id: unknown } } & { json: BrandUserMigrationCreateRequest }
            output: {
              description?: string
              details?: { [key: string]: { description?: string }[] }
              error?: string
            }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/brands/:brand_id/user_migrations/:migration_id': {
      $get: {
        input: { param: { brand_id: unknown; migration_id: string } }
        output: BrandUserMigrationResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users': {
      $get:
        | {
            input: { param: { brand_id: unknown; migration_id: string } } & {
              query: {
                page?: { after?: string; before?: string; size?: number }
                status?:
                  | 'not_started'
                  | 'in_progress'
                  | 'failed'
                  | 'conflicted'
                  | 'completed'
                  | 'all'
              }
            }
            output: BrandUserMigrationUsersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string } } & {
              query: {
                page?: { after?: string; before?: string; size?: number }
                status?:
                  | 'not_started'
                  | 'in_progress'
                  | 'failed'
                  | 'conflicted'
                  | 'completed'
                  | 'all'
              }
            }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id': {
      $get:
        | {
            input: { param: { brand_id: unknown; migration_id: string; user_id: unknown } }
            output: BrandUserMigrationUserStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string; user_id: unknown } }
            output: { description?: string; error: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate': {
      $get:
        | {
            input: { param: { brand_id: unknown; migration_id: string; user_id: unknown } }
            output: BrandUserMigrationPreviewResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string; user_id: unknown } }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string; user_id: unknown } }
            output: { error: { message: string; title: string } }
            outputFormat: 'json'
            status: 503
          }
      $post:
        | {
            input: { param: { brand_id: unknown; migration_id: string; user_id: unknown } }
            output: BrandUserMigrationResultResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string; user_id: unknown } }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string; user_id: unknown } }
            output: BrandUserMigrationPreviewResponse | BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string; user_id: unknown } }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string; user_id: unknown } }
            output: { error: { message: string; title: string } }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/inconsistent': {
      $get: {
        input: { param: { brand_id: unknown; migration_id: string } } & {
          query: { page?: { after?: string; before?: string; size?: number } }
        }
        output: BrandUserMigrationInconsistenciesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/migrate_many': {
      $post:
        | {
            input: { param: { brand_id: unknown; migration_id: string } } & {
              json: BrandUserMigrationBatchRequest
            }
            output: UserMigrationJobStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string } } & {
              json: BrandUserMigrationBatchRequest
            }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string } } & {
              json: BrandUserMigrationBatchRequest
            }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/preview_many': {
      $post:
        | {
            input: { param: { brand_id: unknown; migration_id: string } } & {
              json: BrandUserMigrationBatchRequest
            }
            output: UserMigrationJobStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string } } & {
              json: BrandUserMigrationBatchRequest
            }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string } } & {
              json: BrandUserMigrationBatchRequest
            }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/validations': {
      $post:
        | {
            input: { param: { brand_id: unknown; migration_id: string } }
            output: UserMigrationJobStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string } }
            output: { description: string; error: 'Invalid migration status' }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string } }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { brand_id: unknown; migration_id: string } }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/api/v2/brands/check_host_mapping': {
      $get: {
        input: { query: { host_mapping: string; subdomain: string } }
        output: HostMappingObject
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/channels/twitter/monitored_twitter_handles': {
      $get: { input: {}; output: TwitterChannelsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/channels/twitter/monitored_twitter_handles/:monitored_twitter_handle_id': {
      $get: {
        input: { param: { monitored_twitter_handle_id: unknown } }
        output: TwitterChannelResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/channels/twitter/tickets': {
      $post: { input: {}; output: string; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/api/v2/channels/twitter/tickets/:comment_id/statuses': {
      $get: {
        input: { param: { comment_id: unknown } } & { query: { ids?: string } }
        output: TwitterChannelTwicketStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/channels/voice/agents/:agent_id/tickets/:ticket_id/display': {
      $post:
        | {
            input: { param: { agent_id: unknown; ticket_id: unknown } }
            output: string
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: unknown; ticket_id: unknown } }
            output: string
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/channels/voice/agents/:agent_id/users/:user_id/display': {
      $post:
        | {
            input: { param: { agent_id: unknown; user_id: unknown } }
            output: string
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_id: unknown; user_id: unknown } }
            output: string
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/channels/voice/tickets': {
      $post:
        | {
            input: { json: TicketCreateVoicemailTicketRequest } & {
              form: TicketCreateVoicemailTicketRequest
            }
            output: TicketResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: TicketCreateVoicemailTicketRequest } & {
              form: TicketCreateVoicemailTicketRequest
            }
            output: string
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: TicketCreateVoicemailTicketRequest } & {
              form: TicketCreateVoicemailTicketRequest
            }
            output: string
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/channels/whatsapp_templates': {
      $get:
        | {
            input: {
              query: {
                page?: number | { after?: string; before?: string; size?: number }
                per_page?: unknown
                integration_id?: string
                is_active?: string
                category?: string
                language?: string
                name?: string
              }
            }
            output: WhatsappTemplatesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page?: number | { after?: string; before?: string; size?: number }
                per_page?: unknown
                integration_id?: string
                is_active?: string
                category?: string
                language?: string
                name?: string
              }
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/channels/whatsapp_templates/:template_id/toggle': {
      $put:
        | {
            input: { param: { template_id: string } } & { json: { is_active: boolean } }
            output: { whatsapp_template?: WhatsappTemplateObject }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & { json: { is_active: boolean } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { template_id: string } } & { json: { is_active: boolean } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { template_id: string } } & { json: { is_active: boolean } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/channels/whatsapp_templates/languages': {
      $get:
        | {
            input: { query: { integration_id?: string } }
            output: WhatsappTemplateLanguagesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { integration_id?: string } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/channels/whatsapp_templates/toggle_many': {
      $put:
        | {
            input: { json: { is_active: boolean; template_ids: string[] } }
            output: WhatsappTemplatesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { is_active: boolean; template_ids: string[] } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { is_active: boolean; template_ids: string[] } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { is_active: boolean; template_ids: string[] } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { is_active: boolean; template_ids: string[] } }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/v2/chat_file_redactions/:ticket_id': {
      $put: {
        input: { param: { ticket_id: unknown } } & {
          json: { [key: string]: unknown } | { [key: string]: unknown }
        }
        output: TicketChatCommentRedactionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/chat_redactions/:ticket_id': {
      $put:
        | {
            input: { param: { ticket_id: unknown } } & {
              json: { [key: string]: unknown } | { [key: string]: unknown }
            }
            output: TicketChatCommentRedactionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_id: unknown } } & {
              json: { [key: string]: unknown } | { [key: string]: unknown }
            }
            output: TicketRedactionConflictError
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/api/v2/comment_redactions/:ticket_comment_id': {
      $put:
        | {
            input: { param: { ticket_comment_id: unknown } } & {
              json: { external_attachment_urls?: string[]; html_body?: string; ticket_id: bigint }
            }
            output: TicketCommentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_comment_id: unknown } } & {
              json: { external_attachment_urls?: string[]; html_body?: string; ticket_id: bigint }
            }
            output: TicketRedactionConflictError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { ticket_comment_id: unknown } } & {
              json: { external_attachment_urls?: string[]; html_body?: string; ticket_id: bigint }
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/api/v2/countries.json': {
      $get: {
        input: {}
        output: { countries?: CountryObject[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/countries/:id.json': {
      $get: {
        input: { param: { id: unknown } }
        output: { country?: CountryObject }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_objects': {
      $get: {
        input: { query: { include_ui_path?: string } }
        output: CustomObjectsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: CustomObjectsCreateRequest }
        output: CustomObjectResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key': {
      $get: {
        input: { param: { custom_object_key: string } } & {
          query: { include_permissions_metadata?: string; include_ui_path?: string }
        }
        output: CustomObjectResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { custom_object_key: string } } & { json: CustomObjectsUpdateRequest }
        output: CustomObjectResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { custom_object_key: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/access_rules': {
      $get: {
        input: { param: { custom_object_key: string } }
        output: AccessRulesResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { custom_object_key: string } } & { json: AccessRuleCreateRequest }
        output: AccessRuleResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id': {
      $get: {
        input: { param: { custom_object_key: string; id: string } }
        output: AccessRuleResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { custom_object_key: string; id: string } } & {
          json: AccessRuleUpdateRequest
        }
        output: AccessRuleResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { custom_object_key: string; id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/access_rules/definitions': {
      $get: {
        input: { param: { custom_object_key: string } }
        output: AccessRuleDefinitionsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/fields': {
      $get: {
        input: { param: { custom_object_key: string } } & {
          query: { include_standard_fields?: string }
        }
        output: CustomObjectFieldsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { custom_object_key: string } } & { json: CustomObjectFieldsCreateRequest }
        output: CustomObjectFieldResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id': {
      $get: {
        input: { param: { custom_object_key: string; custom_object_field_key_or_id: string } } & {
          query: { include_standard_fields?: string }
        }
        output: CustomObjectFieldResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { custom_object_key: string; custom_object_field_key_or_id: string } } & {
          json: CustomObjectFieldsUpdateRequest
        }
        output: CustomObjectFieldResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { custom_object_key: string; custom_object_field_key_or_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/fields/reorder': {
      $put: {
        input: { param: { custom_object_key: string } } & { json: CustomObjectFieldsReorderRequest }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/jobs': {
      $post:
        | {
            input: { param: { custom_object_key: string } } & {
              json: CustomObjectRecordsBulkCreateRequest
            }
            output: CustomObjectRecordsJobsResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { custom_object_key: string } } & {
              json: CustomObjectRecordsBulkCreateRequest
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/limits/field_limit': {
      $get: {
        input: { param: { custom_object_key: string } }
        output: CustomObjectLimitsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/permission_policies': {
      $get: {
        input: { param: { custom_object_key: string } }
        output: PermissionPoliciesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id': {
      $get: {
        input: { param: { custom_object_key: string; id: string } }
        output: PermissionPolicyResponse
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { custom_object_key: string; id: string } } & {
              json: PermissionPolicyUpdateRequest
            }
            output: PermissionPolicyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string; id: string } } & {
              json: PermissionPolicyUpdateRequest
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { custom_object_key: string; id: string } } & {
              json: PermissionPolicyUpdateRequest
            }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/records': {
      $get:
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                'filter[ids]'?: string
                'filter[external_ids]'?: string
                sort?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            }
            output: CustomObjectRecordsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                'filter[ids]'?: string
                'filter[external_ids]'?: string
                sort?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                'filter[ids]'?: string
                'filter[external_ids]'?: string
                sort?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
      $post: {
        input: { param: { custom_object_key: string } } & { json: CustomObjectRecordsCreateRequest }
        output: CustomObjectRecordResponse
        outputFormat: 'json'
        status: 201
      }
      $patch: {
        input: { param: { custom_object_key: string } } & {
          query: {
            external_id?: string
            name?: string
            unique_field_value?: { [key: string]: string }
          }
        } & { json: CustomObjectRecordsUpsertRequest }
        output: CustomObjectRecordResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { custom_object_key: string } } & {
          query: {
            external_id?: string
            name?: string
            unique_field_value?: { [key: string]: string }
          }
        }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id': {
      $get:
        | {
            input: { param: { custom_object_key: string; custom_object_record_id: string } }
            output: CustomObjectRecordResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string; custom_object_record_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { custom_object_key: string; custom_object_record_id: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $patch: {
        input: { param: { custom_object_key: string; custom_object_record_id: string } } & {
          json: CustomObjectRecordsUpdateRequest
        }
        output: CustomObjectRecordResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { custom_object_key: string; custom_object_record_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments': {
      $get:
        | {
            input: { param: { custom_object_key: string; record_id: string } }
            output: CustomObjectRecordAttachmentsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string; record_id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { custom_object_key: string; record_id: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { custom_object_key: string; record_id: string } }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: { param: { custom_object_key: string; record_id: string } } & {
              form: { uploaded_data: File }
            }
            output: CustomObjectRecordAttachmentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string; record_id: string } } & {
              form: { uploaded_data: File }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id': {
      $put:
        | {
            input: { param: { custom_object_key: string; record_id: string; id: string } } & {
              json: CustomObjectRecordAttachmentUpdateRequest
            }
            output: CustomObjectRecordAttachmentResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string; record_id: string; id: string } } & {
              json: CustomObjectRecordAttachmentUpdateRequest
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { custom_object_key: string; record_id: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { custom_object_key: string; record_id: string; id: string } }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id/download': {
      $get:
        | {
            input: { param: { custom_object_key: string; record_id: string; id: string } } & {
              query: { inline?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { custom_object_key: string; record_id: string; id: string } } & {
              query: { inline?: string }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { custom_object_key: string; record_id: string; id: string } } & {
              query: { inline?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { custom_object_key: string; record_id: string; id: string } } & {
              query: { inline?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/records/autocomplete': {
      $get:
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                name?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
                field_id?: string
                source?: string
                'filter[dynamic_values]'?: { [key: string]: number }
                requester_id?: unknown
                assignee_id?: unknown
                organization_id?: unknown
                ticket_id?: string
              }
            }
            output: CustomObjectRecordsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                name?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
                field_id?: string
                source?: string
                'filter[dynamic_values]'?: { [key: string]: number }
                requester_id?: unknown
                assignee_id?: unknown
                organization_id?: unknown
                ticket_id?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                name?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
                field_id?: string
                source?: string
                'filter[dynamic_values]'?: { [key: string]: number }
                requester_id?: unknown
                assignee_id?: unknown
                organization_id?: unknown
                ticket_id?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/records/count': {
      $get:
        | {
            input: { param: { custom_object_key: string } }
            output: { count?: { [key: string]: { refreshed_at?: string; value?: number } } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string } }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/records/search': {
      $get:
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                query?: string
                sort?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            }
            output: CustomObjectRecordsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                query?: string
                sort?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                query?: string
                sort?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
      $post:
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                query?: string
                sort?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            } & {
              json:
                | CustomObjectRecordsFilteredSearchRequestBasic
                | CustomObjectRecordsFilteredSearchRequestComplex
            }
            output: CustomObjectRecordsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                query?: string
                sort?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            } & {
              json:
                | CustomObjectRecordsFilteredSearchRequestBasic
                | CustomObjectRecordsFilteredSearchRequestComplex
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                query?: string
                sort?: string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            } & {
              json:
                | CustomObjectRecordsFilteredSearchRequestBasic
                | CustomObjectRecordsFilteredSearchRequestComplex
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/records/show_by_unique_identifier': {
      $get:
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                external_id?: string
                name?: string
                unique_field_value?: { [key: string]: string }
              }
            }
            output: CustomObjectRecordResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                external_id?: string
                name?: string
                unique_field_value?: { [key: string]: string }
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                external_id?: string
                name?: string
                unique_field_value?: { [key: string]: string }
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier': {
      $put: {
        input: { param: { custom_object_key: string } } & {
          query: {
            external_id?: string
            name?: string
            unique_field_value?: { [key: string]: string }
          }
        } & { json: CustomObjectRecordsUpsertRequest }
        output: CustomObjectRecordResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { custom_object_key: string } } & {
          query: {
            external_id?: string
            name?: string
            unique_field_value?: { [key: string]: string }
          }
        } & { json: CustomObjectRecordsUpsertRequest }
        output: CustomObjectRecordResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/triggers': {
      $get: {
        input: { param: { custom_object_key: string } } & {
          query: { active?: string; sort_by?: string; sort_order?: string }
        }
        output: ObjectTriggersResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { custom_object_key: string } } & { json: ObjectTriggerRequest }
        output: ObjectTriggerResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id': {
      $get: {
        input: { param: { custom_object_key: string; trigger_id: unknown } }
        output: ObjectTriggerResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { custom_object_key: string; trigger_id: unknown } } & {
          json: ObjectTriggerUpdateRequest
        }
        output: ObjectTriggerResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { custom_object_key: string; trigger_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/triggers/active': {
      $get: {
        input: { param: { custom_object_key: string } } & {
          query: { sort_by?: string; sort_order?: string }
        }
        output: ObjectTriggersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/triggers/definitions': {
      $get: {
        input: { param: { custom_object_key: string } }
        output: ObjectTriggerDefinitionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/triggers/destroy_many': {
      $delete: {
        input: { param: { custom_object_key: string } } & { query: { ids: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/triggers/search': {
      $get: {
        input: { param: { custom_object_key: string } } & {
          query: {
            query?: string
            filter?: string
            active?: string
            sort?: string
            sort_by?: string
            sort_order?: string
            include?: string
          }
        }
        output: ObjectTriggersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_objects/:custom_object_key/triggers/update_many': {
      $put: {
        input: { param: { custom_object_key: string } } & { json: ObjectTriggerBulkUpdateRequest }
        output: ObjectTriggersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_objects/limits/object_limit': {
      $get: { input: {}; output: CustomObjectLimitsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/custom_objects/limits/record_limit': {
      $get: { input: {}; output: CustomObjectLimitsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/custom_roles': {
      $get: { input: {}; output: CustomRolesResponse; outputFormat: 'json'; status: 200 }
      $post: { input: {}; output: CustomRoleResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/custom_roles/:custom_role_id': {
      $get: {
        input: { param: { custom_role_id: unknown } }
        output: CustomRoleResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { custom_role_id: unknown } }
        output: CustomRoleResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { custom_role_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/custom_status/default': {
      $put: {
        input: { json: BulkUpdateDefaultCustomStatusRequest }
        output: BulkUpdateDefaultCustomStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_statuses': {
      $get: {
        input: { query: { status_categories?: string; active?: string; default?: string } }
        output: CustomStatusesResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: CustomStatusCreateRequest }
        output: CustomStatusResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/custom_statuses/:custom_status_id': {
      $get: {
        input: { param: { custom_status_id: unknown } }
        output: CustomStatusResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { custom_status_id: unknown } } & { json: CustomStatusUpdateRequest }
        output: CustomStatusResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { custom_status_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/custom_statuses/:custom_status_id/ticket_form_statuses': {
      $post: {
        input: { param: { custom_status_id: unknown } } & {
          json: { ticket_form_status?: { ticket_form_id?: bigint }[] }
        }
        output: TicketFormStatusesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/custom_statuses/show_many': {
      $get: {
        input: { query: { ids?: string } }
        output: CustomStatusesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/deleted_tickets': {
      $get: {
        input: {
          query: {
            sort_by?:
              | 'id'
              | 'subject'
              | 'deleted_at'
              | 'created_at'
              | 'updated_at'
              | 'status'
              | 'requester'
              | 'requester.name'
              | 'group'
              | 'assignee'
              | 'assignee.name'
            sort_order?: 'asc' | 'desc'
            support_type_scope?: string
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
          }
        }
        output: ListDeletedTicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/deleted_tickets/:ticket_id': {
      $delete: {
        input: { param: { ticket_id: unknown } }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/deleted_tickets/:ticket_id/restore': {
      $put: {
        input: { param: { ticket_id: unknown } }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/deleted_tickets/destroy_many': {
      $delete: {
        input: { query: { ids: string } }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/deleted_tickets/restore_many': {
      $put: { input: { query: { ids: string } }; output: string; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/deleted_users': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            limit?: unknown
            order?: 'asc' | 'desc' | 'ASC' | 'DESC'
          }
        }
        output: DeletedUsersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/deleted_users/:deleted_user_id': {
      $get: {
        input: { param: { deleted_user_id: unknown } }
        output: DeletedUserResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { deleted_user_id: unknown } }
        output: DeletedUserResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/deleted_users/count': {
      $get: { input: {}; output: CountResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/deletion_schedules': {
      $get: {
        input: {}
        output: { deletion_schedules?: DeletionSchedule[] }
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: { deletion_schedule?: DeletionSchedule } }
        output: { deletion_schedule?: DeletionSchedule }
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/deletion_schedules/:deletion_schedule_id': {
      $get: {
        input: { param: { deletion_schedule_id: unknown } }
        output: { deletion_schedule?: DeletionSchedule }
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { deletion_schedule_id: unknown } } & {
          json: { deletion_schedule?: DeletionSchedule }
        }
        output: { deletion_schedule?: DeletionSchedule }
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { deletion_schedule_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/dynamic_content/items': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
          }
        }
        output: DynamicContentsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: DynamicContentRequest }
        output: DynamicContentResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/dynamic_content/items/:dynamic_content_item_id': {
      $get: {
        input: { param: { dynamic_content_item_id: unknown } }
        output: DynamicContentResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { dynamic_content_item_id: unknown } } & {
          json: DynamicContentUpdateRequest
        }
        output: DynamicContentResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { dynamic_content_item_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants': {
      $get: {
        input: { param: { dynamic_content_item_id: unknown } } & {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
          }
        }
        output: DynamicContentVariantsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { dynamic_content_item_id: unknown } } & {
          json: DynamicContentVariantRequest
        }
        output: DynamicContentVariantResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id': {
      $get: {
        input: { param: { dynamic_content_item_id: unknown; dynamic_content_variant_id: unknown } }
        output: DynamicContentVariantResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: {
          param: { dynamic_content_item_id: unknown; dynamic_content_variant_id: unknown }
        } & { json: DynamicContentVariantUpdateRequest }
        output: DynamicContentVariantResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { dynamic_content_item_id: unknown; dynamic_content_variant_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/create_many': {
      $post: {
        input: { param: { dynamic_content_item_id: unknown } } & {
          json: DynamicContentVariantsCreateManyRequest
        }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/update_many': {
      $put: {
        input: { param: { dynamic_content_item_id: unknown } } & {
          json: DynamicContentVariantsUpdateManyRequest
        }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/dynamic_content/items/show_many': {
      $get: {
        input: { query: { identifiers?: string } }
        output: DynamicContentsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/email_notification_templates': {
      $get:
        | {
            input: {
              query: {
                filter?: { brand_ids?: string }
                sort?: 'created_at' | '-created_at' | 'updated_at' | '-updated_at'
                page?: { after?: string; before?: string; size?: number }
              }
            }
            output: EmailNotificationTemplatesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                filter?: { brand_ids?: string }
                sort?: 'created_at' | '-created_at' | 'updated_at' | '-updated_at'
                page?: { after?: string; before?: string; size?: number }
              }
            }
            output: EmailNotificationTemplateRequestError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                filter?: { brand_ids?: string }
                sort?: 'created_at' | '-created_at' | 'updated_at' | '-updated_at'
                page?: { after?: string; before?: string; size?: number }
              }
            }
            output: EmailNotificationTemplateNotFoundError
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { query: { reassign_brands?: string } } & {
              json: EmailNotificationTemplateCreateRequest
            }
            output: EmailNotificationTemplateResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { reassign_brands?: string } } & {
              json: EmailNotificationTemplateCreateRequest
            }
            output: EmailNotificationTemplateNotFoundError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { reassign_brands?: string } } & {
              json: EmailNotificationTemplateCreateRequest
            }
            output: EmailNotificationTemplateRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { reassign_brands?: string } } & {
              json: EmailNotificationTemplateCreateRequest
            }
            output: EmailNotificationTemplateRequestError
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/api/v2/email_notification_templates/:email_notification_template_id': {
      $get:
        | {
            input: { param: { email_notification_template_id: string } }
            output: EmailNotificationTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { email_notification_template_id: string } }
            output: EmailNotificationTemplateNotFoundError
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { email_notification_template_id: string } } & {
              query: { reassign_brands?: string }
            } & { json: EmailNotificationTemplateUpdateRequest }
            output: EmailNotificationTemplateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { email_notification_template_id: string } } & {
              query: { reassign_brands?: string }
            } & { json: EmailNotificationTemplateUpdateRequest }
            output: EmailNotificationTemplateNotFoundError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { email_notification_template_id: string } } & {
              query: { reassign_brands?: string }
            } & { json: EmailNotificationTemplateUpdateRequest }
            output: EmailNotificationTemplateRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { email_notification_template_id: string } } & {
              query: { reassign_brands?: string }
            } & { json: EmailNotificationTemplateUpdateRequest }
            output: EmailNotificationTemplateRequestError
            outputFormat: 'json'
            status: 429
          }
      $delete:
        | {
            input: { param: { email_notification_template_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { email_notification_template_id: string } }
            output: EmailNotificationTemplateNotFoundError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { email_notification_template_id: string } }
            output: EmailNotificationTemplateRequestError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { email_notification_template_id: string } }
            output: EmailNotificationTemplateRequestError
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/api/v2/email_notification_templates/show_many': {
      $get:
        | {
            input: {
              query: {
                ids?: string
                brand_ids?: string
                sort?: 'created_at' | '-created_at' | 'updated_at' | '-updated_at'
                page?: { after?: string; before?: string; size?: number }
              }
            }
            output: EmailNotificationTemplatesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                ids?: string
                brand_ids?: string
                sort?: 'created_at' | '-created_at' | 'updated_at' | '-updated_at'
                page?: { after?: string; before?: string; size?: number }
              }
            }
            output: EmailNotificationTemplateRequestError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                ids?: string
                brand_ids?: string
                sort?: 'created_at' | '-created_at' | 'updated_at' | '-updated_at'
                page?: { after?: string; before?: string; size?: number }
              }
            }
            output: EmailNotificationTemplateNotFoundError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/email_notifications': {
      $get: {
        input: {
          query: {
            filter: { comment_id?: bigint; notification_id?: bigint; ticket_id?: bigint }
            per_page?: unknown
            sort?: string
          }
        }
        output: EmailNotificationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/email_notifications/:notification_id': {
      $get: {
        input: { param: { notification_id: unknown } }
        output: EmailNotificationResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/email_notifications/show_many': {
      $get: {
        input: { query: { ids?: string; comment_ids?: string; ticket_ids?: string } }
        output: EmailNotificationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/end_users/:user_id/identities': {
      $get: {
        input: { param: { user_id: unknown } } & { query: { 'type[]'?: unknown } }
        output: UserIdentitiesResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { user_id: unknown } } & {
          query: { brand_id?: unknown; 'type[]'?: unknown }
        } & { json: EndUserIdentityCreateRequest }
        output: UserIdentityResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/end_users/:user_id/identities/:user_identity_id': {
      $get: {
        input: { param: { user_id: unknown; user_identity_id: unknown } }
        output: UserIdentityResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { user_id: unknown; user_identity_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/end_users/:user_id/identities/:user_identity_id/make_primary': {
      $put: {
        input: { param: { user_id: unknown; user_identity_id: unknown } }
        output: UserIdentitiesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/end_users/:user_id/identities/:user_identity_id/request_verification': {
      $put: {
        input: { param: { user_id: unknown; user_identity_id: unknown } }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/group_memberships': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            include?: string
          }
        }
        output: GroupMembershipsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: CreateGroupMembershipRequest }
        output: GroupMembershipResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/group_memberships/:group_membership_id': {
      $get: {
        input: { param: { group_membership_id: unknown } }
        output: GroupMembershipResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { group_membership_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/group_memberships/assignable': {
      $get: { input: {}; output: GroupMembershipsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/group_memberships/create_many': {
      $post: {
        input: { json: BulkCreateGroupMembershipsRequest }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/group_memberships/destroy_many': {
      $delete: {
        input: { query: { ids?: string } }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/group_slas/policies': {
      $get:
        | { input: {}; output: GroupSLAPoliciesResponse; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {}
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 403
          }
      $post: {
        input: { json: GroupSLAPolicyRequest }
        output: GroupSLAPolicyResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/group_slas/policies/:group_sla_policy_id': {
      $get:
        | {
            input: { param: { group_sla_policy_id: string } }
            output: GroupSLAPolicyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_sla_policy_id: string } }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { group_sla_policy_id: string } }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { group_sla_policy_id: string } }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 404
          }
      $put: {
        input: { param: { group_sla_policy_id: string } } & { json: GroupSLAPolicyUpdateRequest }
        output: GroupSLAPolicyResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { group_sla_policy_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/group_slas/policies/definitions': {
      $get: {
        input: {}
        output: GroupSLAPolicyFilterDefinitionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/group_slas/policies/reorder': {
      $put:
        | {
            input: { json: GroupSLAPolicyReorderRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: GroupSLAPolicyReorderRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { json: GroupSLAPolicyReorderRequest }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: GroupSLAPolicyReorderRequest }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: GroupSLAPolicyReorderRequest }
            output: { error?: string }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/groups': {
      $get: {
        input: {
          query: {
            exclude_deleted?: string
            include?: string
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            include_boundary_indicators?: string
            include_item_cursors?: string
          }
        }
        output: GroupsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: CreateGroupRequest }
        output: GroupResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/groups/:group_id': {
      $get: {
        input: { param: { group_id: unknown } } & { query: { include?: string } }
        output: GroupResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { group_id: unknown } } & { json: UpdateGroupRequest }
        output: GroupResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { group_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/groups/:group_id/memberships': {
      $get: {
        input: { param: { group_id: unknown } }
        output: GroupMembershipsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/groups/:group_id/memberships/assignable': {
      $get: {
        input: { param: { group_id: unknown } }
        output: GroupMembershipsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/groups/:group_id/users': {
      $get: {
        input: { param: { group_id: unknown } } & {
          query: {
            role?: string
            'role[]'?: unknown
            permission_set?: unknown
            external_id?: string
          }
        }
        output: UsersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/groups/:group_id/users/count': {
      $get: {
        input: { param: { group_id: unknown } } & {
          query: { role?: string; 'role[]'?: unknown; permission_set?: unknown }
        }
        output: CountResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/groups/assignable': {
      $get: { input: {}; output: GroupsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/groups/autocomplete': {
      $get: {
        input: { query: { name: string } }
        output: GroupsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/groups/available_agents': {
      $get:
        | {
            input: {
              query: {
                page?: { after?: string; before?: string; size?: number }
                sort?: string
                include_boundary_indicators?: string
                include_item_cursors?: string
              }
            }
            output: AvailableAgentsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page?: { after?: string; before?: string; size?: number }
                sort?: string
                include_boundary_indicators?: string
                include_item_cursors?: string
              }
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v2/groups/count': {
      $get: { input: {}; output: GroupsCountObject; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/groups/default': {
      $get: { input: {}; output: GroupResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/imports/tickets': {
      $post: {
        input: { query: { archive_immediately?: string } } & { json: TicketImportRequest }
        output: TicketResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/imports/tickets/create_many': {
      $post: {
        input: { query: { archive_immediately?: string } } & { json: TicketBulkImportRequest }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/incremental/:incremental_resource/sample': {
      $get: {
        input: { param: { incremental_resource: string } } & { query: { start_time: unknown } }
        output: TimeBasedExportIncrementalTicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/incremental/custom_objects/:custom_object_key/cursor': {
      $get:
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                start_time?: unknown
                cursor?: string
                per_page?: unknown
                'filter[exclude_deleted]'?: string
              }
            }
            output: IncrementalCustomObjectRecordsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                start_time?: unknown
                cursor?: string
                per_page?: unknown
                'filter[exclude_deleted]'?: string
              }
            }
            output: { errors?: { code?: string; status?: string; title?: string }[] }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                start_time?: unknown
                cursor?: string
                per_page?: unknown
                'filter[exclude_deleted]'?: string
              }
            }
            output: { errors?: { code?: string; status?: string; title?: string }[] }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                start_time?: unknown
                cursor?: string
                per_page?: unknown
                'filter[exclude_deleted]'?: string
              }
            }
            output: { errors?: { code?: string; status?: string; title?: string }[] }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                start_time?: unknown
                cursor?: string
                per_page?: unknown
                'filter[exclude_deleted]'?: string
              }
            }
            output: { errors?: { code?: string; status?: string; title?: string }[] }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { custom_object_key: string } } & {
              query: {
                start_time?: unknown
                cursor?: string
                per_page?: unknown
                'filter[exclude_deleted]'?: string
              }
            }
            output: { errors?: { code?: string; status?: string; title?: string }[] }
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/api/v2/incremental/organizations': {
      $get: {
        input: { query: { start_time: unknown; per_page?: unknown } }
        output: ExportIncrementalOrganizationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/incremental/routing/attribute_values': {
      $get: { input: {}; output: IncrementalSkillBasedRouting; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/incremental/routing/attributes': {
      $get: { input: {}; output: IncrementalSkillBasedRouting; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/incremental/routing/instance_values': {
      $get: { input: {}; output: IncrementalSkillBasedRouting; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/incremental/ticket_events': {
      $get: {
        input: { query: { include?: string; start_time: unknown; support_type_scope?: string } }
        output: ExportIncrementalTicketEventsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/incremental/ticket_metric_events': {
      $get:
        | {
            input: {
              query: {
                start_time: unknown
                include_changes?: string
                exclude_deleted?: string
                page?: number | { after?: string; before?: string; size?: number }
              }
            }
            output: TicketMetricEventsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start_time: unknown
                include_changes?: string
                exclude_deleted?: string
                page?: number | { after?: string; before?: string; size?: number }
              }
            }
            output: { error?: { code?: string; message: string; title: string } }
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v2/incremental/tickets': {
      $get: {
        input: { query: { start_time: unknown; support_type_scope?: string } }
        output: TimeBasedExportIncrementalTicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/incremental/tickets/cursor': {
      $get: {
        input: { query: { start_time?: unknown; cursor?: string; support_type_scope?: string } }
        output: CursorBasedExportIncrementalTicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/incremental/users': {
      $get: {
        input: { query: { start_time: unknown; per_page?: unknown } }
        output: TimeBasedExportIncrementalUsersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/incremental/users/cursor': {
      $get: {
        input: { query: { start_time?: unknown; cursor?: string; per_page?: unknown } }
        output: CursorBasedExportIncrementalUsersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/it_asset_management/asset_types': {
      $get: { input: {}; output: ItamAssetTypesResponse; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: ItamAssetTypeCreateRequest }
            output: ItamAssetTypeResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ItamAssetTypeCreateRequest }
            output: ItamRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/it_asset_management/asset_types/:asset_type_id': {
      $get: {
        input: { param: { asset_type_id: string } }
        output: ItamAssetTypeResponse
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { asset_type_id: string } } & { json: ItamAssetTypeUpdateRequest }
            output: ItamAssetTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_type_id: string } } & { json: ItamAssetTypeUpdateRequest }
            output: ItamRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { asset_type_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { asset_type_id: string } }
            output: ItamRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields': {
      $get: {
        input: { param: { asset_type_id: string } }
        output: ItamAssetTypeFieldsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields/:asset_type_field_id': {
      $get: {
        input: { param: { asset_type_id: string; asset_type_field_id: unknown } }
        output: ItamAssetFieldResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/it_asset_management/assets': {
      $get:
        | {
            input: {
              query: {
                page?: { after?: string; before?: string; size?: number }
                'filter[ids]'?: string
                'filter[external_ids]'?: string
              }
            }
            output: ItamAssetsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page?: { after?: string; before?: string; size?: number }
                'filter[ids]'?: string
                'filter[external_ids]'?: string
              }
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { json: ItamAssetCreateRequest }
            output: ItamAssetResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ItamAssetCreateRequest }
            output: ItamRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/it_asset_management/assets/:asset_id': {
      $get: {
        input: { param: { asset_id: string } }
        output: ItamAssetResponse
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { asset_id: string } } & { json: ItamAssetUpdateRequest }
            output: ItamAssetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_id: string } } & { json: ItamAssetUpdateRequest }
            output: ItamRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
      $delete: {
        input: { param: { asset_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/it_asset_management/assets/jobs': {
      $post: {
        input: { json: ItamAssetBulkJobRequest }
        output: ItamAssetBulkJobResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/it_asset_management/assets/search': {
      $get: {
        input: {
          query: {
            query: string
            sort?: string
            'page[before]'?: string
            'page[after]'?: string
            'page[size]'?: unknown
          }
        }
        output: ItamAssetsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: {
          query: {
            query?: string
            sort?: string
            'page[before]'?: string
            'page[after]'?: string
            'page[size]'?: unknown
          }
        } & { json: ItamAssetFilteredSearchRequestBasic | ItamAssetFilteredSearchRequestComplex }
        output: ItamAssetsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/it_asset_management/fields': {
      $get: {
        input: { query: { page?: { after?: string; before?: string; size?: number } } }
        output: ItamAssetFieldsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: ItamAssetFieldGlobalCreateRequest }
        output: ItamAssetFieldResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/it_asset_management/fields/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: ItamAssetFieldResponse
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { id: unknown } } & { json: ItamAssetFieldGlobalUpdateRequest }
            output: ItamAssetFieldResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: ItamAssetFieldGlobalUpdateRequest }
            output: { error?: string }
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: unknown } }
            output: { error?: string }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/it_asset_management/locations': {
      $get:
        | {
            input: { query: { page?: { after?: string; before?: string; size?: number } } }
            output: ItamAssetLocationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: { after?: string; before?: string; size?: number } } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { json: ItamAssetLocationCreateRequest }
            output: ItamAssetLocationResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ItamAssetLocationCreateRequest }
            output: ItamRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/it_asset_management/locations/:location_id': {
      $get: {
        input: { param: { location_id: string } }
        output: ItamAssetLocationResponse
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { location_id: string } } & { json: ItamAssetLocationUpdateRequest }
            output: ItamAssetLocationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { location_id: string } } & { json: ItamAssetLocationUpdateRequest }
            output: ItamRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
      $delete: {
        input: { param: { location_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/it_asset_management/statuses': {
      $get: { input: {}; output: ItamAssetStatusesResponse; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: ItamAssetStatusCreateRequest }
            output: ItamAssetStatusResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ItamAssetStatusCreateRequest }
            output: ItamRecordInvalidError | { error: { message: string; title: string } }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/it_asset_management/statuses/:status_id': {
      $get: {
        input: { param: { status_id: string } }
        output: ItamAssetStatusResponse
        outputFormat: 'json'
        status: 200
      }
      $patch:
        | {
            input: { param: { status_id: string } } & { json: ItamAssetStatusUpdateRequest }
            output: ItamAssetStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { status_id: string } } & { json: ItamAssetStatusUpdateRequest }
            output: ItamRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | { input: { param: { status_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { status_id: string } }
            output: ItamRecordInvalidError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/job_statuses': {
      $get: {
        input: { query: { page?: { after?: string; before?: string; size?: number } } }
        output: JobStatusesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/job_statuses/:job_status_id': {
      $get: {
        input: { param: { job_status_id: string } }
        output: JobStatusResponse | UserMigrationJobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/job_statuses/show_many': {
      $get: {
        input: { query: { ids: string } }
        output: JobStatusesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/locales': {
      $get: { input: {}; output: LocalesResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/locales/:locale_id': {
      $get: {
        input: { param: { locale_id: string } }
        output: LocaleResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/locales/agent': {
      $get: { input: {}; output: LocalesResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/locales/current': {
      $get: { input: {}; output: LocaleResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/locales/detect_best_locale': {
      $get: { input: {}; output: LocaleResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/locales/public': {
      $get: { input: {}; output: LocalesResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/macros': {
      $get: {
        input: {
          query: {
            include?: string
            access?: string
            active?: string
            category?: unknown
            group_id?: unknown
            only_viewable?: string
            sort_by?: string
            sort_order?: string
            sort?: string
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
          }
        }
        output: MacrosResponse
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { json: { macro?: MacroInput } }
            output: { macro?: MacroObject }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { macro?: MacroInput } }
            output: { macro?: MacroObject }
            outputFormat: 'json'
            status: 201
          }
    }
  } & {
    '/api/v2/macros/:macro_id': {
      $get: {
        input: { param: { macro_id: unknown } }
        output: MacroResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { macro_id: unknown } } & { json: { macro?: MacroInput } }
        output: { macro?: MacroObject }
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { macro_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/macros/:macro_id/apply': {
      $get: {
        input: { param: { macro_id: unknown } } & { query: { normalize_comment?: string } }
        output: MacroApplyTicketResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/macros/:macro_id/attachments': {
      $get: {
        input: { param: { macro_id: unknown } }
        output: MacroAttachmentsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { macro_id: unknown } }
        output: MacroAttachmentResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/macros/actions': {
      $get: {
        input: {}
        output: { actions?: { [key: string]: unknown }[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/macros/active': {
      $get: {
        input: {
          query: {
            include?: string
            access?: string
            category?: unknown
            group_id?: unknown
            sort_by?: string
            sort_order?: string
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
          }
        }
        output: MacrosResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/macros/attachments': {
      $post: { input: {}; output: MacroAttachmentResponse; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/api/v2/macros/attachments/:attachment_id': {
      $get: {
        input: { param: { attachment_id: unknown } }
        output: MacroAttachmentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/macros/attachments/:attachment_id/content': {
      $get: {
        input: { param: { attachment_id: unknown } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v2/macros/categories': {
      $get: { input: {}; output: MacroCategoriesResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/macros/definitions': {
      $get: {
        input: {}
        output: { definitions?: { actions?: { [key: string]: unknown }[] } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/macros/destroy_many': {
      $delete: { input: { query: { ids: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/v2/macros/groups': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
          }
        }
        output: GroupsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/macros/most_used': {
      $get: { input: {}; output: MostUsedMacrosResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/macros/new': {
      $get: {
        input: { query: { macro_id: unknown; ticket_id: unknown } }
        output: MacroResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/macros/search': {
      $get: {
        input: {
          query: {
            include?: string
            access?: string
            active?: string
            category?: unknown
            group_id?: unknown
            only_viewable?: string
            sort_by?: string
            sort_order?: string
            query: string
          }
        }
        output: MacrosResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/macros/update_many': {
      $put: {
        input: { json: MacroUpdateManyInput }
        output: MacrosResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/oauth/clients': {
      $get: {
        input: {
          query: { page?: { after?: string; before?: string; size?: number }; sort?: string }
        }
        output: OAuthClientsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: { input: {}; output: OauthClientResponse; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/api/v2/oauth/clients/:oauth_client_id': {
      $get: {
        input: { param: { oauth_client_id: unknown } }
        output: OauthClientResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { oauth_client_id: unknown } }
        output: OauthClientResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { oauth_client_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/oauth/clients/:oauth_client_id/generate_secret': {
      $put: {
        input: { param: { oauth_client_id: unknown } }
        output: OauthClientResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/oauth/global_clients': {
      $get: {
        input: {
          query: { page?: { after?: string; before?: string; size?: number }; sort?: string }
        }
        output: GlobalClientsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/oauth/global_clients/:global_client_id': {
      $get: {
        input: { param: { global_client_id: unknown } }
        output: GlobalClientResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/oauth/global_clients/token_summary': {
      $get: {
        input: { query: { global_client_id?: unknown; include_expired?: string } }
        output: GlobalClientsTokenSummaryResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/oauth/tokens': {
      $get: {
        input: {
          query: {
            page?: { after?: string; before?: string; size?: number }
            sort?: string
            client_id?: unknown
            global_client_id?: unknown
            all?: string
          }
        }
        output: OAuthTokensResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/oauth/tokens/:oauth_token_id': {
      $get: {
        input: { param: { oauth_token_id: unknown } }
        output: OAuthTokenResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { oauth_token_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/oauth/tokens/current': {
      $get: { input: {}; output: OAuthTokenResponse; outputFormat: 'json'; status: 200 }
      $delete: { input: {}; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/v2/oauth/tokens/delete_many': {
      $post: {
        input: { json: OAuthTokensDeleteManyRequest }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v2/organization_fields': {
      $get: {
        input: {
          query: { page?: { after?: string; before?: string; size?: number }; resolve_dc?: string }
        }
        output: OrganizationFieldsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: OrganizationFieldRequest }
        output: OrganizationFieldResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/organization_fields/:organization_field_id': {
      $get: {
        input: { param: { organization_field_id: unknown } }
        output: OrganizationFieldResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { organization_field_id: unknown } } & {
          json: OrganizationFieldUpdateRequest
        }
        output: OrganizationFieldResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { organization_field_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/organization_fields/reorder': {
      $put: {
        input: { json: OrganizationFieldsReorderRequest }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organization_memberships': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            include?: string
          }
        }
        output: OrganizationMembershipsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: OrganizationMembershipRequest }
        output: OrganizationMembershipResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/organization_memberships/:organization_membership_id': {
      $get: {
        input: { param: { organization_membership_id: unknown } }
        output: OrganizationMembershipResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { organization_membership_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/organization_memberships/create_many': {
      $post: {
        input: { json: OrganizationMembershipCreateManyRequest }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organization_memberships/destroy_many': {
      $delete: {
        input: { query: { ids?: unknown } }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organization_merges/:organization_merge_id': {
      $get: {
        input: { param: { organization_merge_id: string } }
        output: OrganizationMergeResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organization_subscriptions': {
      $get: {
        input: {}
        output: OrganizationSubscriptionsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: OrganizationSubscriptionCreateRequest }
        output: OrganizationSubscriptionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organization_subscriptions/:organization_subscription_id': {
      $get: {
        input: { param: { organization_subscription_id: unknown } }
        output: OrganizationSubscriptionResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { organization_subscription_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/organizations': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            include_boundary_indicators?: string
            include_item_cursors?: string
          }
        }
        output: OrganizationsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: CreateOrganizationRequest }
        output: OrganizationResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/organizations/:organization_id': {
      $get: {
        input: { param: { organization_id: unknown } } & {
          query: {
            include?: string
            include_boundary_indicators?: string
            include_item_cursors?: string
          }
        }
        output: OrganizationResponse
        outputFormat: 'json'
        status: 200
      }
      $put:
        | {
            input: { param: { organization_id: unknown } } & { json: UpdateOrganizationRequest }
            output: OrganizationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_id: unknown } } & { json: UpdateOrganizationRequest }
            output: Errors
            outputFormat: 'json'
            status: 429
          }
      $delete: {
        input: { param: { organization_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/merge': {
      $post: {
        input: { param: { organization_id: unknown } } & { json: OrganizationMergeRequest }
        output: OrganizationMergeResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/merges': {
      $get: {
        input: { param: { organization_id: unknown } }
        output: OrganizationMergeListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/organization_memberships': {
      $get: {
        input: { param: { organization_id: unknown } }
        output: OrganizationMembershipsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/related': {
      $get: {
        input: { param: { organization_id: unknown } }
        output: OrganizationsRelatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/requests': {
      $get: {
        input: { param: { organization_id: unknown } } & {
          query: { sort_by?: string; sort_order?: string }
        }
        output: RequestsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/subscriptions': {
      $get: {
        input: { param: { organization_id: unknown } }
        output: OrganizationSubscriptionsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/tags': {
      $get: {
        input: { param: { organization_id: unknown } }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { organization_id: unknown } } & { json: TagsRequest }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 201
      }
      $put: {
        input: { param: { organization_id: unknown } } & { json: TagsAddRequest }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { organization_id: unknown } }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/tickets': {
      $get: {
        input: { param: { organization_id: unknown } }
        output: TicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/tickets/count': {
      $get: {
        input: { param: { organization_id: unknown } }
        output: { count?: { refreshed_at?: string; value?: number } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/users': {
      $get: {
        input: { param: { organization_id: unknown } } & {
          query: {
            role?: string
            'role[]'?: unknown
            permission_set?: unknown
            external_id?: string
            sort_by?: 'id' | 'name' | 'created_at' | 'updated_at'
            sort_order?: 'asc' | 'desc'
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
          }
        }
        output: UsersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/:organization_id/users/count': {
      $get: {
        input: { param: { organization_id: unknown } } & {
          query: { role?: string; 'role[]'?: unknown; permission_set?: unknown }
        }
        output: CountResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/autocomplete': {
      $get:
        | {
            input: {
              query: {
                name: string
                field_id?: string
                source?: string
                'filter[dynamic_values]'?: { [key: string]: string }
                requester_id?: unknown
                assignee_id?: unknown
                organization_id?: unknown
                ticket_id?: string
                include_boundary_indicators?: string
                include_item_cursors?: string
              }
            }
            output: OrganizationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name: string
                field_id?: string
                source?: string
                'filter[dynamic_values]'?: { [key: string]: string }
                requester_id?: unknown
                assignee_id?: unknown
                organization_id?: unknown
                ticket_id?: string
                include_boundary_indicators?: string
                include_item_cursors?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                name: string
                field_id?: string
                source?: string
                'filter[dynamic_values]'?: { [key: string]: string }
                requester_id?: unknown
                assignee_id?: unknown
                organization_id?: unknown
                ticket_id?: string
                include_boundary_indicators?: string
                include_item_cursors?: string
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/api/v2/organizations/count': {
      $get: {
        input: { query: { include_boundary_indicators?: string; include_item_cursors?: string } }
        output: CountOrganizationResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/create_many': {
      $post: {
        input: { json: CreateManyOrganizationsRequest }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/create_or_update': {
      $post:
        | {
            input: { json: CreateOrUpdateOrganizationRequest }
            output: OrganizationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateOrUpdateOrganizationRequest }
            output: OrganizationResponse
            outputFormat: 'json'
            status: 201
          }
    }
  } & {
    '/api/v2/organizations/destroy_many': {
      $delete: {
        input: { query: { ids?: string; external_ids?: string } }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/search': {
      $get: {
        input: { query: { external_id?: unknown; name?: string } }
        output: OrganizationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/show_many': {
      $get: {
        input: { query: { ids?: string; external_ids?: string } }
        output: OrganizationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/organizations/update_many': {
      $put: {
        input: { query: { ids?: string; external_ids?: string } } & {
          json: OrganizationBulkUpdateRequest | OrganizationBatchUpdateRequest
        }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/problems': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            include_boundary_indicators?: string
            include_item_cursors?: string
          }
        }
        output: ListTicketProblemsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/problems/autocomplete': {
      $post: {
        input: { query: { text?: string } } & { json: { text?: string } }
        output: ListTicketProblemsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/push_notification_devices/destroy_many': {
      $post: {
        input: { json: PushNotificationDevicesRequest }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/queues': {
      $get: { input: {}; output: QueuesResponse; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: QueueRequest }
        output: QueueResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/queues/:queue_id': {
      $get: {
        input: { param: { queue_id: string } }
        output: QueueResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { queue_id: string } } & { json: QueueUpdateRequest }
        output: QueueResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { queue_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/queues/definitions': {
      $get: { input: {}; output: DefinitionsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/queues/order': {
      $patch: {
        input: { json: QueuesReorderRequest }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/recipient_addresses': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            include?: string
          }
        }
        output: SupportAddressesResponse
        outputFormat: 'json'
        status: 200
      }
      $post: { input: {}; output: SupportAddressResponse; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/api/v2/recipient_addresses/:support_address_id': {
      $get: {
        input: { param: { support_address_id: unknown } }
        output: SupportAddressResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { support_address_id: unknown } }
        output: SupportAddressResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { support_address_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/recipient_addresses/:support_address_id/verify': {
      $put: {
        input: { param: { support_address_id: unknown } }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/relationships/definitions/:target_type': {
      $get: {
        input: { param: { target_type: string } } & { query: { source_type?: string } }
        output: RelationshipFilterDefinitionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/remote_authentications': {
      $get: {
        input: { query: { brand_id?: unknown } }
        output: RemoteAuthenticationsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/requests': {
      $get: {
        input: {
          query: {
            sort_by?: string
            sort_order?: string
            status?: string
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
          }
        }
        output: RequestsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: RequestCreateRequest }
        output: RequestResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/requests/:request_id': {
      $get: {
        input: { param: { request_id: unknown } }
        output: RequestResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { request_id: unknown } } & { json: RequestUpdateRequest }
        output: RequestResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/requests/:request_id/comments': {
      $get: {
        input: { param: { request_id: unknown } } & { query: { since?: string; role?: string } }
        output: TicketCommentsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/requests/:request_id/comments/:ticket_comment_id': {
      $get: {
        input: { param: { request_id: unknown; ticket_comment_id: unknown } }
        output: TicketCommentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/requests/ccd': {
      $get: {
        input: { query: { sort_by?: string; sort_order?: string } }
        output: RequestsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/requests/open': {
      $get: {
        input: { query: { sort_by?: string; sort_order?: string } }
        output: RequestsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/requests/search': {
      $get: {
        input: { query: { query?: string } }
        output: RequestsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/requests/solved': {
      $get: {
        input: { query: { sort_by?: string; sort_order?: string } }
        output: RequestsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/resource_collections': {
      $get: {
        input: { query: { per_page?: unknown } }
        output: ResourceCollectionsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: { input: {}; output: JobStatusResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/resource_collections/:resource_collection_id': {
      $get: {
        input: { param: { resource_collection_id: unknown } }
        output: ResourceCollectionResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { resource_collection_id: unknown } }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { resource_collection_id: unknown } }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/routing/agents/:user_id/instance_values': {
      $get: {
        input: { param: { user_id: unknown } }
        output: SkillBasedRoutingAttributeValuesResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { user_id: unknown } } & { json: { attribute_value_ids: string[] } }
        output: SkillBasedRoutingAttributeValuesWithoutPriorityResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/routing/agents/instance_values': {
      $get:
        | {
            input: {
              query: {
                'filter[agent_ids]': string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            }
            output: ManySkillBasedRoutingAttributeValuesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'filter[agent_ids]': string
                'page[before]'?: string
                'page[after]'?: string
                'page[size]'?: unknown
              }
            }
            output: SkillBasedRoutingAttributeValuesError
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v2/routing/agents/instance_values/jobs': {
      $post:
        | {
            input: { json: BulkSkillBasedRoutingAttributeValuesRequest }
            output: JobStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkSkillBasedRoutingAttributeValuesRequest }
            output: SkillBasedRoutingAttributeValuesError
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v2/routing/attributes': {
      $get: {
        input: { query: { include?: string } }
        output: SkillBasedRoutingAttributesResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: {}
        output: SkillBasedRoutingAttributeResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/routing/attributes/:attribute_id': {
      $get: {
        input: { param: { attribute_id: string } }
        output: SkillBasedRoutingAttributeResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { attribute_id: string } }
        output: SkillBasedRoutingAttributeResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { attribute_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/routing/attributes/:attribute_id/values': {
      $get: {
        input: { param: { attribute_id: string } }
        output: SkillBasedRoutingAttributeValuesWithoutPriorityResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { attribute_id: string } }
        output: SkillBasedRoutingAttributeValueResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id': {
      $get: {
        input: { param: { attribute_id: string; attribute_value_id: string } }
        output: SkillBasedRoutingAttributeValueResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { attribute_id: string; attribute_value_id: string } }
        output: SkillBasedRoutingAttributeValueResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { attribute_id: string; attribute_value_id: string } }
        output: SkillBasedRoutingAttributeValueResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { attribute_id: string; attribute_value_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/routing/attributes/definitions': {
      $get: {
        input: {}
        output: SkillBasedRoutingAttributeDefinitions
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/routing/requirements/fulfilled': {
      $get: {
        input: { query: { ticket_ids: unknown } }
        output: SkillBasedRoutingTicketFulfilledResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/routing/tickets/:ticket_id/instance_values': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: SkillBasedRoutingAttributeValuesResponse
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { ticket_id: unknown } } & {
              json: SkillBasedRoutingAttributeValueIdsRequest
            }
            output: SkillBasedRoutingAttributeValuesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_id: unknown } } & {
              json: SkillBasedRoutingAttributeValueIdsRequest
            }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ticket_id: unknown } } & {
              json: SkillBasedRoutingAttributeValueIdsRequest
            }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ticket_id: unknown } } & {
              json: SkillBasedRoutingAttributeValueIdsRequest
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { ticket_id: unknown } } & {
              json: SkillBasedRoutingAttributeValueIdsRequest
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/satisfaction_ratings': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
          }
        }
        output: SatisfactionRatingsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/satisfaction_ratings/:satisfaction_rating_id': {
      $get: {
        input: { param: { satisfaction_rating_id: unknown } }
        output: SatisfactionRatingResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/satisfaction_ratings/count': {
      $get: {
        input: {}
        output: SatisfactionRatingsCountResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/satisfaction_reasons': {
      $get: { input: {}; output: SatisfactionReasonsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/satisfaction_reasons/:satisfaction_reason_id': {
      $get: {
        input: { param: { satisfaction_reason_id: unknown } }
        output: SatisfactionReasonResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/saved_searches': {
      $get: { input: {}; output: SavedSearchesResponse; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: SavedSearchInput }
            output: SavedSearchResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: SavedSearchInput }
            output: SavedSearchError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: SavedSearchInput }
            output: SavedSearchValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/saved_searches/:id': {
      $put:
        | {
            input: { param: { id: string } } & { json: SavedSearchInput }
            output: SavedSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: SavedSearchInput }
            output: SavedSearchError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { json: SavedSearchInput }
            output: SavedSearchError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { id: string } } & { json: SavedSearchInput }
            output: SavedSearchValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { id: string } }
            output: SavedSearchError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: SavedSearchError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: SavedSearchError
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/api/v2/search': {
      $get: {
        input: {
          query: {
            query: string
            sort_by?: string
            sort_order?: string
            brand_id?: unknown
            include?: string
          }
        }
        output: SearchResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/search/count': {
      $get: {
        input: { query: { query: string; brand_id?: unknown } }
        output: SearchCountResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/search/export': {
      $get: {
        input: {
          query: {
            query: string
            'page[size]'?: unknown
            'page[after]'?: string
            'filter[type]': string
            include?: string
          }
        }
        output: SearchExportResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/security_settings': {
      $get: {
        input: { query: { brand_id?: unknown } }
        output: SecuritySettingsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/sessions': {
      $get: {
        input: {
          query: { page?: { after?: string; before?: string; size?: number }; sort?: string }
        }
        output: SessionsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/sharing_agreements': {
      $get: { input: {}; output: SharingAgreementsResponse; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: SharingAgreementCreateRequest }
        output: SharingAgreementResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/sharing_agreements/:sharing_agreement_id': {
      $get: {
        input: { param: { sharing_agreement_id: unknown } }
        output: SharingAgreementResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { sharing_agreement_id: unknown } } & {
          json: SharingAgreementUpdateRequest
        }
        output: SharingAgreementResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { sharing_agreement_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/skips': {
      $get: {
        input: { query: { sort_order?: 'asc' | 'desc' } }
        output: TicketSkipsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { query: { sort_order?: 'asc' | 'desc' } } & { json: TicketSkipCreateInput }
        output: TicketSkipCreation
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/slas/policies': {
      $get: { input: {}; output: SLAPoliciesResponse; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: SLAPolicyRequest }
        output: SLAPolicyResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/slas/policies/:sla_policy_id': {
      $get: {
        input: { param: { sla_policy_id: unknown } }
        output: SLAPolicyResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { sla_policy_id: unknown } } & { json: SLAPolicyUpdateRequest }
        output: SLAPolicyResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { sla_policy_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/slas/policies/definitions': {
      $get: {
        input: {}
        output: SLAPolicyFilterDefinitionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/slas/policies/reorder': {
      $put: {
        input: { json: SLAPoliciesReorderRequest }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/suspended_tickets': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort_by?: string
            sort_order?: string
          }
        }
        output: SuspendedTicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/suspended_tickets/:id': {
      $get: {
        input: { param: { id: unknown } }
        output: SuspendedTicketResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/v2/suspended_tickets/:id/recover': {
      $put:
        | {
            input: { param: { id: unknown } }
            output: RecoverSuspendedTicketResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 422 }
    }
  } & {
    '/api/v2/suspended_tickets/attachments': {
      $post: {
        input: {}
        output: SuspendedTicketsAttachmentsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/suspended_tickets/bulk_recover': {
      $put:
        | {
            input: { query: { ids: string } } & {
              json: { author?: { email?: string; id?: bigint } }
            }
            output: JobStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { ids: string } } & {
              json: { author?: { email?: string; id?: bigint } }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/suspended_tickets/destroy_many': {
      $delete: { input: { query: { ids: string } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/v2/suspended_tickets/export': {
      $post: {
        input: {}
        output: SuspendedTicketsExportResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/suspended_tickets/recover_many': {
      $put: {
        input: { query: { ids: string } }
        output: RecoverSuspendedTicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tags': {
      $get: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
          }
        }
        output: TagsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tags/count': {
      $get: { input: {}; output: TagCountResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/target_failures': {
      $get: { input: {}; output: TargetFailuresResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/target_failures/:target_failure_id': {
      $get: {
        input: { param: { target_failure_id: unknown } }
        output: TargetFailureResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/targets': {
      $get: { input: {}; output: TargetsResponse; outputFormat: 'json'; status: 200 }
      $post: { input: {}; output: TargetResponse; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/api/v2/targets/:target_id': {
      $get: {
        input: { param: { target_id: unknown } }
        output: TargetResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { target_id: unknown } }
        output: TargetResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { target_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/task_list_templates': {
      $get: { input: {}; output: TaskListTemplatesResponse; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: TaskListTemplateCreateRequest }
        output: TaskListTemplateResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/task_list_templates/:task_list_template_id': {
      $get: {
        input: { param: { task_list_template_id: string } }
        output: TaskListTemplateResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { task_list_template_id: string } } & {
          json: TaskListTemplateUpdateRequest
        }
        output: TaskListTemplateResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { task_list_template_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/task_list_templates/:task_list_template_id/tasks': {
      $get: {
        input: { param: { task_list_template_id: string } }
        output: TasksByTaskListTemplateIdResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/task_lists/:task_list_id': {
      $get: {
        input: { param: { task_list_id: string } }
        output: TaskListInstanceResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { task_list_id: string } } & { json: TaskListInstanceUpdateRequest }
        output: TaskListInstanceResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { task_list_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/task_lists/:task_list_id/task_items': {
      $get: {
        input: { param: { task_list_id: string } }
        output: TaskItemInstancesResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { task_list_id: string } } & { json: TaskItemCreateRequest }
        output: TaskItemInstanceResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id': {
      $get: {
        input: { param: { task_list_id: string; task_item_id: string } }
        output: TaskItemInstanceResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { task_list_id: string; task_item_id: string } } & {
          json: TaskItemUpdateRequest
        }
        output: TaskItemInstanceResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { task_list_id: string; task_item_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/ticket_audits': {
      $get: {
        input: {
          query: { 'page[before]'?: string; 'page[after]'?: string; 'page[size]'?: unknown }
        }
        output: TicketAuditsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/ticket_content_pins': {
      $get: {
        input: { query: { ticket_id?: string } }
        output: { count?: number; ticket_content_pins?: TicketContentPin[] }
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: {
              json: {
                ticket_content_pin?: {
                  content_id: string
                  content_type: string
                  locale?: string
                  ticket_id: string
                }
              }
            }
            output: { ticket_content_pin?: TicketContentPin }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                ticket_content_pin?: {
                  content_id: string
                  content_type: string
                  locale?: string
                  ticket_id: string
                }
              }
            }
            output: { error?: { message?: string; title?: string } }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                ticket_content_pin?: {
                  content_id: string
                  content_type: string
                  locale?: string
                  ticket_id: string
                }
              }
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                ticket_content_pin?: {
                  content_id: string
                  content_type: string
                  locale?: string
                  ticket_id: string
                }
              }
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/ticket_content_pins/:content_pin_id': {
      $delete:
        | {
            input: { param: { content_pin_id: string } }
            output: { ticket_content_pin?: TicketContentPin }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { content_pin_id: string } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/ticket_fields': {
      $get: {
        input: {
          query: {
            locale?: string
            creator?: string
            active_forms_count?: string
            only_system_fields?: string
            include_anonymous_availability?: string
            page?: { after?: string; before?: string; size?: number }
            sort?: string
            include_boundary_indicators?: string
            include_item_cursors?: string
          }
        }
        output: TicketFieldsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: TicketFieldRequest }
        output: TicketFieldResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/ticket_fields/:ticket_field_id': {
      $get: {
        input: { param: { ticket_field_id: unknown } } & { query: { creator?: string } }
        output: TicketFieldResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { ticket_field_id: unknown } } & { query: { creator?: string } } & {
          json: TicketFieldUpdateRequest
        }
        output: TicketFieldResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { ticket_field_id: unknown } } & { query: { creator?: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/ticket_fields/:ticket_field_id/options': {
      $get: {
        input: { param: { ticket_field_id: unknown } }
        output: CustomFieldOptionsResponse
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { ticket_field_id: unknown } } & {
              json: {
                custom_field_option: {
                  id?: bigint | null
                  name: string
                  position?: number
                  value?: string
                }
              }
            }
            output: CustomFieldOptionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_field_id: unknown } } & {
              json: {
                custom_field_option: {
                  id?: bigint | null
                  name: string
                  position?: number
                  value?: string
                }
              }
            }
            output: CustomFieldOptionResponse
            outputFormat: 'json'
            status: 201
          }
    }
  } & {
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id': {
      $get: {
        input: { param: { ticket_field_id: unknown; ticket_field_option_id: unknown } }
        output: CustomFieldOptionResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { ticket_field_id: unknown; ticket_field_option_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/ticket_fields/count': {
      $get: { input: {}; output: TicketFieldCountResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/ticket_fields/reorder': {
      $put: {
        input: { json: { ticket_field_ids: bigint[] } }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/ticket_fields/show_many': {
      $get: {
        input: {
          query: {
            ids?: string
            keys?: string
            creator?: string
            exclude_sub_selection_options?: string
          }
        }
        output: TicketFieldsShowManyResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/ticket_form_statuses': {
      $get: {
        input: {
          query: { ticket_form_id?: string; filter?: { custom_status_id?: string; id?: string } }
        }
        output: TicketFormStatusesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/ticket_form_statuses/show_many': {
      $get: {
        input: { query: { ids: string } }
        output: TicketFormStatusesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/ticket_forms': {
      $get: {
        input: {
          query: {
            active?: string
            end_user_visible?: string
            fallback_to_default?: string
            form_type?: 'standard' | 'service_catalog' | 'all'
            associated_to_brand?: string
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            include_boundary_indicators?: string
            include_item_cursors?: string
            locale?: string
          }
        }
        output: TicketFormsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: TicketFormRequest }
        output: TicketFormResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/ticket_forms/:ticket_form_id': {
      $get: {
        input: { param: { ticket_form_id: unknown } }
        output: TicketFormResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { ticket_form_id: unknown } } & { json: TicketFormUpdateRequest }
        output: TicketFormResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { ticket_form_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/ticket_forms/:ticket_form_id/clone': {
      $post: {
        input: { param: { ticket_form_id: unknown } } & { json: CloneTicketFormRequest }
        output: TicketFormResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses': {
      $get: {
        input: { param: { ticket_form_id: unknown } }
        output: TicketFormStatusesResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { ticket_form_id: unknown } } & { json: TicketFormStatusesParams }
        output: TicketFormStatusesResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { ticket_form_id: unknown } } & { json: UpdateTicketFormStatusesParams }
        output: TicketFormStatusesResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { ticket_form_id: unknown } } & { json: { id?: string[] } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id': {
      $put: {
        input: { param: { ticket_form_id: unknown; ticket_form_status_id: string } } & {
          json: { ticket_form_status: { _destroy?: string; custom_status_id?: bigint } }
        }
        output: TicketFormStatusesResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { ticket_form_id: unknown; ticket_form_status_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/ticket_forms/reorder': {
      $put: {
        input: { json: ReorderTicketFormsRequest }
        output: TicketFormsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/ticket_forms/show_many': {
      $get: {
        input: {
          query: {
            ids: string
            include_boundary_indicators?: string
            include_item_cursors?: string
            active?: string
            end_user_visible?: string
            fallback_to_default?: string
            associated_to_brand?: string
          }
        }
        output: TicketFormsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/ticket_metrics': {
      $get: {
        input: {
          query: { page?: { after?: string; before?: string; size?: number }; sort?: string }
        }
        output: TicketMetricsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/ticket_metrics/:ticket_metric_id': {
      $get: {
        input: { param: { ticket_metric_id: string } }
        output: TicketMetricsByTicketMetricIdResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets': {
      $get: {
        input: {
          query: {
            external_id?: string
            sort_by?:
              | 'id'
              | 'subject'
              | 'deleted_at'
              | 'created_at'
              | 'updated_at'
              | 'status'
              | 'requester'
              | 'requester.name'
              | 'group'
              | 'assignee'
              | 'assignee.name'
            sort_order?: 'asc' | 'desc'
            support_type_scope?: string
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            include?: string
          }
        }
        output: TicketsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { query: { include?: string } } & { json: TicketCreateRequest }
        output: TicketResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id': {
      $get: {
        input: { param: { ticket_id: unknown } } & {
          query: {
            include?: string
            reduced_payload_size?: string
            remove_duplicate_fields?: string
          }
        }
        output: TicketResponse
        outputFormat: 'json'
        status: 200
      }
      $put:
        | {
            input: { param: { ticket_id: unknown } } & { json: TicketUpdateRequest }
            output: TicketUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_id: unknown } } & { json: TicketUpdateRequest }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { ticket_id: unknown } } & { json: TicketUpdateRequest }
            output: {}
            outputFormat: string
            status: 409
          }
      $delete: {
        input: { param: { ticket_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/audits': {
      $get: {
        input: { param: { ticket_id: unknown } } & {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            sort?: string
            include?: string
            include_boundary_indicators?: string
            include_item_cursors?: string
            filter_events?: unknown
            sort_order?: 'asc' | 'desc'
          }
        }
        output: TicketAuditsResponseNoneCursor
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id': {
      $get: {
        input: { param: { ticket_id: unknown; ticket_audit_id: unknown } }
        output: TicketAuditResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id/make_private': {
      $put: {
        input: { param: { ticket_id: unknown; ticket_audit_id: unknown } }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/audits/count': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: TicketAuditsCountResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/collaborators': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: ListTicketCollaboratorsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/comments': {
      $get: {
        input: { param: { ticket_id: unknown } } & {
          query: {
            include_inline_images?: string
            include?: string
            per_page?: unknown
            sort_order?: 'asc' | 'desc'
            sort?: 'created_at' | '-created_at'
            page?: { after?: string; before?: string; size?: number }
          }
        }
        output: TicketCommentsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/comments/:comment_id/attachments/:attachment_id/redact': {
      $put: {
        input: { param: { ticket_id: unknown; comment_id: unknown; attachment_id: unknown } }
        output: AttachmentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/make_private': {
      $put: {
        input: { param: { ticket_id: unknown; ticket_comment_id: unknown } }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/redact': {
      $put: {
        input: { param: { ticket_id: unknown; ticket_comment_id: unknown } } & {
          json: { text: string }
        }
        output: TicketCommentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/comments/count': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: TicketCommentsCountResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/conversation_log': {
      $get: {
        input: { param: { ticket_id: unknown } } & {
          query: { page?: { after?: string; before?: string; size?: number }; sort?: string }
        }
        output: ConversationLogResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/email_ccs': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: ListTicketEmailCCsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/followers': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: ListTicketFollowersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/group_slas/policy_metrics': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: {
          policy_metrics?: {
            breach_at?: string | null
            days?: number
            hours?: number
            metric?: string
            minutes?: number
            stage?: string
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/incidents': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: ListTicketIncidentsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/macros/:macro_id/apply': {
      $get: {
        input: { param: { macro_id: unknown; ticket_id: unknown } } & {
          query: { normalize_comment?: string }
        }
        output: MacroApplyTicketResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/mark_as_spam': {
      $put: {
        input: { param: { ticket_id: unknown } }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/merge': {
      $post: {
        input: { param: { ticket_id: unknown } } & { json: TicketMergeInput }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/metric_events': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: {
          [key: string]: {
            id?: bigint
            instance_id?: bigint
            metric?: string
            ticket_id?: bigint
            time?: string
            type?: string
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/metrics': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: TicketMetricsByTicketMetricIdResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/parent_ticket_tasks': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: ParentTicketTasksResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/related': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: TicketRelatedInformation
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/satisfaction_rating': {
      $post: {
        input: { param: { ticket_id: unknown } } & { json: SatisfactionRatingRequest }
        output: SatisfactionRatingResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/skips': {
      $get: {
        input: { param: { ticket_id: unknown } } & { query: { sort_order?: 'asc' | 'desc' } }
        output: TicketSkipsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/slas/policy_metrics': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: {
          policy_metrics?: {
            breach_at?: string | null
            days?: number
            hours?: number
            metric?: string
            minutes?: number
            stage?: string
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/tags': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { ticket_id: unknown } } & { json: TagsRequest }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 201
      }
      $put: {
        input: { param: { ticket_id: unknown } } & { json: TagsAddRequest }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { ticket_id: unknown } } & { query: { tags?: string } }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/subticket': {
      $post: {
        input: { param: { ticket_id: unknown; task_item_id: string } } & {
          json: SubticketCreateRequest
        }
        output: SubticketCreateResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links': {
      $get: {
        input: { param: { ticket_id: unknown; task_item_id: string } }
        output: TaskObjectLinksResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { ticket_id: unknown; task_item_id: string } } & {
          json: TaskObjectLinkCreateRequest
        }
        output: TaskObjectLinkResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links/:task_object_link_id': {
      $delete: {
        input: { param: { ticket_id: unknown; task_item_id: string; task_object_link_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/tickets/:ticket_id/task_lists': {
      $get: {
        input: { param: { ticket_id: unknown } }
        output: TaskListByTicketIdResponse
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { ticket_id: unknown } } & { json: TaskListCreateRequest }
            output: TaskListCreateResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { ticket_id: unknown } } & { json: TaskListCreateRequest }
            output: TaskListValidationErrorResponse
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/tickets/autocomplete': {
      $get: {
        input: {
          query: {
            name?: string
            support_type_scope?: string
            field_id?: string
            source?: string
            'filter[dynamic_values]'?: { [key: string]: string }
            requester_id?: unknown
            assignee_id?: unknown
            organization_id?: unknown
            ticket_id?: string
          }
        }
        output: TicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/count': {
      $get: {
        input: {}
        output: { count?: { refreshed_at?: string; value?: number } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/create_many': {
      $post: {
        input: { json: TicketsCreateRequest }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/destroy_many': {
      $delete: {
        input: { query: { ids: string } }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/mark_many_as_spam': {
      $put: {
        input: { query: { ids: string } }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/messaging/conversations/:conversation_id/ticket': {
      $get:
        | {
            input: { param: { conversation_id: string } }
            output: TicketResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { conversation_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/api/v2/tickets/recent': {
      $get: { input: {}; output: TicketsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/tickets/show_many': {
      $get: {
        input: { query: { ids: string; include?: string } }
        output: TicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/tickets/update_many': {
      $put: {
        input: { query: { ids?: string } } & { json: TicketsUpdateRequest }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/time_zones.json': {
      $get: {
        input: { query: { moment?: string } }
        output: OffsetPaginationObject & { time_zones?: TimeZoneObject[] }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/time_zones/:time_zone.json': {
      $get:
        | {
            input: { param: { time_zone: string } } & { query: { moment?: string } }
            output: { time_zone?: TimeZoneObject }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { time_zone: string } } & { query: { moment?: string } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/trigger_categories': {
      $get:
        | {
            input: {
              query: {
                page?: { after?: string; before?: string; size?: number }
                sort?:
                  | 'position'
                  | '-position'
                  | 'name'
                  | '-name'
                  | 'created_at'
                  | '-created_at'
                  | 'updated_at'
                  | '-updated_at'
                include?: 'rule_counts'
              }
            }
            output: TriggerCategoriesResponse & Pagination
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page?: { after?: string; before?: string; size?: number }
                sort?:
                  | 'position'
                  | '-position'
                  | 'name'
                  | '-name'
                  | 'created_at'
                  | '-created_at'
                  | 'updated_at'
                  | '-updated_at'
                include?: 'rule_counts'
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                page?: { after?: string; before?: string; size?: number }
                sort?:
                  | 'position'
                  | '-position'
                  | 'name'
                  | '-name'
                  | 'created_at'
                  | '-created_at'
                  | 'updated_at'
                  | '-updated_at'
                include?: 'rule_counts'
              }
            }
            output: Errors
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { json: { trigger_category?: { name: string; position?: bigint } } }
            output: TriggerCategoryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { trigger_category?: { name: string; position?: bigint } } }
            output: Errors
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { trigger_category?: { name: string; position?: bigint } } }
            output: Errors
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v2/trigger_categories/:trigger_category_id': {
      $get:
        | {
            input: { param: { trigger_category_id: string } }
            output: TriggerCategoryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { trigger_category_id: string } }
            output: Errors
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { trigger_category_id: string } } & {
              json: { trigger_category?: TriggerCategoryRequest }
            }
            output: TriggerCategoryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { trigger_category_id: string } } & {
              json: { trigger_category?: TriggerCategoryRequest }
            }
            output: Errors
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { trigger_category_id: string } } & {
              json: { trigger_category?: TriggerCategoryRequest }
            }
            output: Errors
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { trigger_category_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { trigger_category_id: string } }
            output: Errors
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { trigger_category_id: string } }
            output: Errors
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/trigger_categories/jobs': {
      $post:
        | {
            input: { json: BatchJobRequest }
            output: BatchJobResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BatchJobRequest }
            output: BatchJobResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v2/triggers': {
      $get: {
        input: {
          query: {
            active?: string
            sort?: string
            sort_by?: string
            sort_order?: string
            category_id?: string
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            include?: string
          }
        }
        output: TriggersResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: TriggerWithCategoryRequest }
        output: TriggerResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/triggers/:trigger_id': {
      $get: {
        input: { param: { trigger_id: unknown } }
        output: TriggerResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { trigger_id: unknown } } & { json: TriggerUpdateRequest }
        output: TriggerResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { trigger_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/triggers/:trigger_id/revisions': {
      $get:
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { limit?: unknown; cursor?: string; order?: 'asc' | 'desc'; include?: string }
            }
            output: TriggerRevisionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { limit?: unknown; cursor?: string; order?: 'asc' | 'desc'; include?: string }
            }
            output: TriggerRevisionErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { limit?: unknown; cursor?: string; order?: 'asc' | 'desc'; include?: string }
            }
            output: TriggerRevisionErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { limit?: unknown; cursor?: string; order?: 'asc' | 'desc'; include?: string }
            }
            output: TriggerRevisionErrorResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/triggers/:trigger_id/revisions/:trigger_revision_id': {
      $get:
        | {
            input: { param: { trigger_id: unknown; trigger_revision_id: unknown } } & {
              query: { include?: string }
            }
            output: TriggerRevisionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { trigger_id: unknown; trigger_revision_id: unknown } } & {
              query: { include?: string }
            }
            output: TriggerRevisionErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { trigger_id: unknown; trigger_revision_id: unknown } } & {
              query: { include?: string }
            }
            output: TriggerRevisionErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { trigger_id: unknown; trigger_revision_id: unknown } } & {
              query: { include?: string }
            }
            output: TriggerRevisionErrorResponse
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/triggers/active': {
      $get: {
        input: {
          query: { sort?: string; sort_by?: string; sort_order?: string; category_id?: string }
        }
        output: TriggersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/triggers/definitions': {
      $get: { input: {}; output: TriggerDefinitionResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/triggers/destroy_many': {
      $delete: { input: { query: { ids: string } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/v2/triggers/limits': {
      $get: { input: {}; output: TriggerLimitsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/triggers/reorder': {
      $put: {
        input: { json: TriggerReorderRequest }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v2/triggers/search': {
      $get: {
        input: {
          query: {
            query?: string
            filter?: string
            active?: string
            sort?: string
            sort_by?: string
            sort_order?: string
            include?: string
          }
        }
        output: TriggersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/triggers/update_many': {
      $put: {
        input: { json: TriggerBulkUpdateRequest }
        output: TriggersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/triggers/validate': {
      $post: {
        input: { json: { fail_on_validate?: boolean; trigger?: TriggerObject } }
        output: TriggerValidationResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/uploads': {
      $post: {
        input: { query: { filename: string } }
        output: AttachmentUploadResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/uploads/:token': {
      $delete: {
        input: { param: { token: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/user_fields': {
      $get: {
        input: {
          query: { page?: { after?: string; before?: string; size?: number }; resolve_dc?: string }
        }
        output: UserFieldsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: UserFieldRequest }
        output: UserFieldResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/user_fields/:user_field_id': {
      $get: {
        input: { param: { user_field_id: unknown } }
        output: UserFieldResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { user_field_id: unknown } } & { json: UserFieldUpdateRequest }
        output: UserFieldResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { user_field_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/user_fields/:user_field_id/options': {
      $get: {
        input: { param: { user_field_id: unknown } }
        output: CustomFieldOptionsResponse
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { user_field_id: unknown } } & { json: UserFieldOptionRequest }
            output: CustomFieldOptionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_field_id: unknown } } & { json: UserFieldOptionRequest }
            output: CustomFieldOptionResponse
            outputFormat: 'json'
            status: 201
          }
    }
  } & {
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id': {
      $get: {
        input: { param: { user_field_id: unknown; user_field_option_id: unknown } }
        output: CustomFieldOptionResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { user_field_id: unknown; user_field_option_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/user_fields/reorder': {
      $put: {
        input: { json: UserFieldsReorderRequest }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/user_fields/show_many': {
      $get: {
        input: { query: { keys?: string } }
        output: UserFieldsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users': {
      $get: {
        input: {
          query: {
            role?: string
            'role[]'?: unknown
            permission_set?: unknown
            external_id?: string
            include?: string
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            include_boundary_indicators?: string
            include_item_cursors?: string
            brand_id?: unknown
          }
        }
        output: UsersResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: UserRequest }
        output: UserResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/users/:user_id': {
      $get: {
        input: { param: { user_id: unknown } } & { query: { include?: string } }
        output: UserResponse
        outputFormat: 'json'
        status: 200
      }
      $put:
        | {
            input: { param: { user_id: unknown } } & { json: UserUpdateWithSeparationRequest } & {
              form: { [key: string]: unknown }
            }
            output: UserResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } } & { json: UserUpdateWithSeparationRequest } & {
              form: { [key: string]: unknown }
            }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { user_id: unknown } } & { json: UserUpdateWithSeparationRequest } & {
              form: { [key: string]: unknown }
            }
            output: string
            outputFormat: 'text'
            status: 429
          }
      $delete: {
        input: { param: { user_id: unknown } }
        output: UserResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/brand_agents': {
      $get: {
        input: { param: { user_id: unknown } }
        output: BrandAgentsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/brand_agents/:brand_agent_id': {
      $get: {
        input: { param: { user_id: unknown; brand_agent_id: string } }
        output: BrandAgentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/clone': {
      $post:
        | {
            input: { param: { user_id: unknown } } & { json: UserCloneRequest }
            output: AdHocUserMigrationResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } } & { json: UserCloneRequest }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { user_id: unknown } } & { json: UserCloneRequest }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { user_id: unknown } } & { json: UserCloneRequest }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { user_id: unknown } } & { json: UserCloneRequest }
            output: string
            outputFormat: 'text'
            status: 429
          }
    }
  } & {
    '/api/v2/users/:user_id/compliance_deletion_statuses': {
      $get: {
        input: { param: { user_id: unknown } } & { query: { application?: string } }
        output: ComplianceDeletionStatusesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/entitlements/full': {
      $get:
        | {
            input: { param: { user_id: unknown } }
            output: UserEntitlementsFullResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } }
            output: { error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: unknown } }
            output: { error?: string }
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/api/v2/users/:user_id/group_memberships': {
      $get: {
        input: { param: { user_id: unknown } } & {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            include?: string
            per_page?: unknown
          }
        }
        output: GroupMembershipsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { user_id: unknown } } & { json: CreateUserGroupMembershipRequest }
        output: GroupMembershipResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/users/:user_id/group_memberships/:group_membership_id': {
      $get: {
        input: { param: { user_id: unknown; group_membership_id: unknown } }
        output: GroupMembershipResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { user_id: unknown; group_membership_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/users/:user_id/group_memberships/:group_membership_id/make_default': {
      $put: {
        input: { param: { user_id: unknown; group_membership_id: unknown } }
        output: GroupMembershipsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/groups': {
      $get: {
        input: { param: { user_id: unknown } } & {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            sort?: string
            include_boundary_indicators?: string
            include_item_cursors?: string
            exclude_deleted?: string
          }
        }
        output: GroupsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/groups/count': {
      $get: {
        input: { param: { user_id: unknown } }
        output: GroupsCountObject
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/identities': {
      $get: {
        input: { param: { user_id: unknown } } & {
          query: {
            type?: unknown
            page?: { after?: string; before?: string; size?: number }
            sort?: string
            include_boundary_indicators?: string
            include_item_cursors?: string
          }
        }
        output: UserIdentitiesResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { user_id: unknown } } & { query: { brand_id?: unknown } } & {
          json: UserIdentityCreateRequest
        }
        output: UserIdentityResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/users/:user_id/identities/:user_identity_id': {
      $get: {
        input: { param: { user_id: unknown; user_identity_id: unknown } }
        output: UserIdentityResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { user_id: unknown; user_identity_id: unknown } } & {
          json: UserIdentityUpdateRequest
        }
        output: UserIdentityResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { user_id: unknown; user_identity_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/users/:user_id/identities/:user_identity_id/make_primary': {
      $put: {
        input: { param: { user_id: unknown; user_identity_id: unknown } }
        output: UserIdentitiesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/identities/:user_identity_id/request_verification': {
      $put: {
        input: { param: { user_id: unknown; user_identity_id: unknown } } & {
          query: { brand_id?: unknown }
        }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/identities/:user_identity_id/verify': {
      $put: {
        input: { param: { user_id: unknown; user_identity_id: unknown } }
        output: UserIdentityResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/merge': {
      $put:
        | {
            input: { param: { user_id: unknown } } & { json: { user: { id: bigint } } }
            output: UserResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } } & { json: { user: { id: bigint } } }
            output: { error: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { user_id: unknown } } & { json: { user: { id: bigint } } }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { user_id: unknown } } & { json: { user: { id: bigint } } }
            output: string
            outputFormat: 'text'
            status: 429
          }
    }
  } & {
    '/api/v2/users/:user_id/move_references': {
      $post:
        | {
            input: { param: { user_id: unknown } } & { json: UserMoveReferencesRequest }
            output: UserMoveReferencesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } } & { json: UserMoveReferencesRequest }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { user_id: unknown } } & { json: UserMoveReferencesRequest }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { user_id: unknown } } & { json: UserMoveReferencesRequest }
            output: BrandUserMigrationErrorResponse
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { user_id: unknown } } & { json: UserMoveReferencesRequest }
            output: string
            outputFormat: 'text'
            status: 429
          }
    }
  } & {
    '/api/v2/users/:user_id/organization_memberships': {
      $get: {
        input: { param: { user_id: unknown } } & { query: { include?: string } }
        output: OrganizationMembershipsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { user_id: unknown } } & { json: UserOrganizationMembershipRequest }
        output: OrganizationMembershipResponse
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id': {
      $get: {
        input: { param: { user_id: unknown; organization_membership_id: unknown } }
        output: OrganizationMembershipResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { user_id: unknown; organization_membership_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id/make_default': {
      $put: {
        input: { param: { user_id: unknown; organization_membership_id: unknown } }
        output: OrganizationMembershipsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/organization_subscriptions': {
      $get: {
        input: { param: { user_id: unknown } }
        output: OrganizationSubscriptionsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/organizations': {
      $get:
        | {
            input: { param: { user_id: unknown } } & {
              query: {
                page?: number | { after?: string; before?: string; size?: number }
                per_page?: unknown
                sort?: string
                include_boundary_indicators?: string
                include_item_cursors?: string
              }
            }
            output: OrganizationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } } & {
              query: {
                page?: number | { after?: string; before?: string; size?: number }
                per_page?: unknown
                sort?: string
                include_boundary_indicators?: string
                include_item_cursors?: string
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: unknown } } & {
              query: {
                page?: number | { after?: string; before?: string; size?: number }
                per_page?: unknown
                sort?: string
                include_boundary_indicators?: string
                include_item_cursors?: string
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/users/:user_id/organizations/:organization_id': {
      $delete: {
        input: { param: { organization_id: unknown; user_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/users/:user_id/organizations/:organization_id/make_default': {
      $put: {
        input: { param: { user_id: unknown; organization_id: unknown } }
        output: OrganizationMembershipResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/organizations/count': {
      $get: {
        input: { param: { user_id: unknown } }
        output: CountOrganizationResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/password': {
      $post: {
        input: { param: { user_id: unknown } }
        output: string
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { user_id: unknown } } & { query: { brand_id?: unknown } }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/password/requirements': {
      $get: {
        input: { param: { user_id: unknown } }
        output: UserPasswordRequirementsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/related': {
      $get: {
        input: { param: { user_id: unknown } }
        output: UserRelatedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/requests': {
      $get: {
        input: { param: { user_id: unknown } } & {
          query: { sort_by?: string; sort_order?: string; status?: string }
        }
        output: RequestsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/sessions': {
      $get: {
        input: { param: { user_id: unknown } }
        output: SessionsResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { user_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/users/:user_id/sessions/:session_id': {
      $get: {
        input: { param: { session_id: unknown; user_id: unknown } }
        output: SessionResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { session_id: unknown; user_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/users/:user_id/skips': {
      $get: {
        input: { param: { user_id: unknown } } & { query: { sort_order?: 'asc' | 'desc' } }
        output: TicketSkipsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/suspension': {
      $get:
        | {
            input: { param: { user_id: unknown } }
            output: SuspensionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { user_id: unknown } } & { json: SuspensionCreateRequest }
            output: SuspensionResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { user_id: unknown } } & { json: SuspensionCreateRequest }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: unknown } } & { json: SuspensionCreateRequest }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: unknown } } & { json: SuspensionCreateRequest }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { user_id: unknown } } & { json: SuspensionUpdateRequest }
            output: SuspensionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } } & { json: SuspensionUpdateRequest }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: unknown } } & { json: SuspensionUpdateRequest }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: unknown } } & { json: SuspensionUpdateRequest }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | { input: { param: { user_id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { user_id: unknown } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: unknown } }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/users/:user_id/tags': {
      $get: {
        input: { param: { user_id: unknown } }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { user_id: unknown } } & { json: TagsRequest }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 201
      }
      $put: {
        input: { param: { user_id: unknown } } & { json: TagsAddRequest }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { user_id: unknown } }
        output: TagsByObjectIdResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/tickets/assigned': {
      $get: {
        input: { param: { user_id: unknown } }
        output: TicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/tickets/assigned/count': {
      $get: {
        input: { param: { user_id: unknown } }
        output: { count?: { refreshed_at?: string; value?: number } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/tickets/ccd': {
      $get: {
        input: { param: { user_id: unknown } }
        output: TicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/tickets/ccd/count': {
      $get: {
        input: { param: { user_id: unknown } }
        output: { count?: { refreshed_at?: string; value?: number } }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/tickets/followed': {
      $get: {
        input: { param: { user_id: unknown } } & {
          query: {
            sort_by?:
              | 'id'
              | 'subject'
              | 'deleted_at'
              | 'created_at'
              | 'updated_at'
              | 'status'
              | 'requester'
              | 'requester.name'
              | 'group'
              | 'assignee'
              | 'assignee.name'
            sort_order?: 'asc' | 'desc'
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            exclude_archived?: string
          }
        }
        output: TicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/:user_id/tickets/requested': {
      $get: {
        input: { param: { user_id: unknown } } & {
          query: {
            sort_by?:
              | 'id'
              | 'subject'
              | 'deleted_at'
              | 'created_at'
              | 'updated_at'
              | 'status'
              | 'requester'
              | 'requester.name'
              | 'group'
              | 'assignee'
              | 'assignee.name'
            sort_order?: 'asc' | 'desc'
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            include?: string
            exclude_archived?: string
            exclude_count?: string
          }
        }
        output: TicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/autocomplete': {
      $get:
        | {
            input: {
              query: {
                name?: string
                phone?: string
                filter?: 'assignable' | 'requester'
                field_id?: string
                source?: string
                'filter[dynamic_values]'?: { [key: string]: string }
                requester_id?: unknown
                assignee_id?: unknown
                organization_id?: unknown
                ticket_id?: string
                include?: string
                per_page?: unknown
                brand_id?: unknown
              }
            }
            output: UsersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                phone?: string
                filter?: 'assignable' | 'requester'
                field_id?: string
                source?: string
                'filter[dynamic_values]'?: { [key: string]: string }
                requester_id?: unknown
                assignee_id?: unknown
                organization_id?: unknown
                ticket_id?: string
                include?: string
                per_page?: unknown
                brand_id?: unknown
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { query: { include?: string; filter?: string; per_page?: unknown } } & {
              json: {
                assignee_id?: bigint
                brand_id?: 'all' | bigint
                field_id?: bigint
                filter?:
                  | 'assignable'
                  | 'requester'
                  | { dynamic_values?: { [key: string]: unknown } }
                name?: string
                organization_id?: bigint
                phone?: string
                requester_id?: bigint
                source?: string
                ticket_id?: string
              }
            }
            output: UsersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { include?: string; filter?: string; per_page?: unknown } } & {
              json: {
                assignee_id?: bigint
                brand_id?: 'all' | bigint
                field_id?: bigint
                filter?:
                  | 'assignable'
                  | 'requester'
                  | { dynamic_values?: { [key: string]: unknown } }
                name?: string
                organization_id?: bigint
                phone?: string
                requester_id?: bigint
                source?: string
                ticket_id?: string
              }
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { include?: string; filter?: string; per_page?: unknown } } & {
              json: {
                assignee_id?: bigint
                brand_id?: 'all' | bigint
                field_id?: bigint
                filter?:
                  | 'assignable'
                  | 'requester'
                  | { dynamic_values?: { [key: string]: unknown } }
                name?: string
                organization_id?: bigint
                phone?: string
                requester_id?: bigint
                source?: string
                ticket_id?: string
              }
            }
            output: { description?: string; error?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/api/v2/users/count': {
      $get: {
        input: {
          query: { role?: string; 'role[]'?: unknown; permission_set?: unknown; brand_id?: unknown }
        }
        output: CountResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/create_many': {
      $post: {
        input: { json: UsersRequest }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/create_or_update': {
      $post:
        | { input: { json: UserRequest }; output: UserResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: UserRequest }; output: UserResponse; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/api/v2/users/create_or_update_many': {
      $post: {
        input: { json: UsersRequest }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/destroy_many': {
      $delete: {
        input: { query: { ids?: string; external_ids?: string; brand_id?: unknown } }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/logout_many': {
      $post: {
        input: { query: { ids?: string } }
        output: string
        outputFormat: 'json'
        status: 202
      }
    }
  } & {
    '/api/v2/users/me': {
      $get: {
        input: { query: { include?: string } }
        output: CurrentUserResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/me/logout': {
      $delete: { input: {}; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/v2/users/me/oauth/clients': {
      $get: { input: {}; output: OAuthClientsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/users/me/session': {
      $get: { input: {}; output: SessionResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/users/me/session/renew': {
      $get: { input: {}; output: RenewSessionResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/users/me/settings': {
      $get: { input: {}; output: UserSettingsResponse; outputFormat: 'json'; status: 200 }
      $put:
        | {
            input: { json: UserSettingsUpdateRequest }
            output: UserSettingsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UserSettingsUpdateRequest }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: UserSettingsUpdateRequest }
            output: { error?: string }
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/api/v2/users/request_create': {
      $post: { input: { json: UserRequest }; output: string; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/users/search': {
      $get: {
        input: {
          query: {
            page?: unknown
            per_page?: unknown
            query?: string
            external_id?: string
            brand_id?: unknown
            include?: string
          }
        }
        output: UsersResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/users/show_many': {
      $get:
        | {
            input: {
              query: {
                ids?: string
                external_ids?: string
                include_deleted?: string
                brand_id?: unknown
                include?: string
              }
            }
            output: UsersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                ids?: string
                external_ids?: string
                include_deleted?: string
                brand_id?: unknown
                include?: string
              }
            }
            output: { error?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v2/users/update_many': {
      $put: {
        input: { query: { ids?: string; external_ids?: string; brand_id?: unknown } } & {
          json: UserUpdateRequest | UsersRequest
        }
        output: JobStatusResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views': {
      $get: {
        input: {
          query: {
            access?: string
            active?: string
            group_id?: unknown
            sort?: string
            sort_by?: string
            sort_order?: string
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
          }
        }
        output: ViewsResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { json: ViewRequest }
        output: ViewResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/:view_id': {
      $get: {
        input: { param: { view_id: unknown } } & { query: { include?: string } }
        output: ViewResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { view_id: unknown } } & { json: ViewUpdateRequest }
        output: ViewResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { view_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/views/:view_id/count': {
      $get: {
        input: { param: { view_id: unknown } }
        output: ViewCountResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/:view_id/execute': {
      $get: {
        input: { param: { view_id: unknown } } & {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            sort_by?: string
            sort_order?: string
            include?: string
            exclude?: string
            group_by?: string
          }
        }
        output: ViewResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/:view_id/export': {
      $get: {
        input: { param: { view_id: unknown } }
        output: ViewExportResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/:view_id/tickets': {
      $get: {
        input: { param: { view_id: unknown } } & {
          query: { sort_by?: string; sort_order?: string }
        }
        output: TicketsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/active': {
      $get: {
        input: {
          query: { access?: string; group_id?: unknown; sort_by?: string; sort_order?: string }
        }
        output: ViewsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/compact': {
      $get: { input: {}; output: ViewsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/views/count': {
      $get: { input: {}; output: ViewsCountResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/views/count_many': {
      $get:
        | {
            input: { query: { ids: string } }
            output: ViewCountsResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { ids: string } }; output: Errors; outputFormat: 'json'; status: 429 }
    }
  } & {
    '/api/v2/views/definitions': {
      $get: {
        input: {}
        output: {
          definitions?: {
            conditions_all?: { [key: string]: unknown }[]
            conditions_any?: { [key: string]: unknown }[]
            groupables?: { [key: string]: unknown }[]
            output?: { [key: string]: unknown }[]
            sortables?: { [key: string]: unknown }[]
          }
        }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/destroy_many': {
      $delete: { input: { query: { ids: string } }; output: {}; outputFormat: string; status: 204 }
    }
  } & {
    '/api/v2/views/preview': {
      $post: {
        input: {
          query: {
            page?: number | { after?: string; before?: string; size?: number }
            per_page?: unknown
            include?: string
            exclude?: string
          }
        } & { json: ViewPreviewRequest }
        output: ViewResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/preview/count': {
      $post: {
        input: { json: ViewPreviewCountRequest }
        output: ViewCountResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/search': {
      $get: {
        input: {
          query: {
            query: string
            access?: string
            active?: string
            group_id?: unknown
            sort_by?: string
            sort_order?: string
            include?: string
          }
        }
        output: ViewsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/show_many': {
      $get: {
        input: { query: { ids: string; active?: string } }
        output: ViewsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/views/update_many': {
      $put: { input: {}; output: ViewsResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/workspaces': {
      $get: { input: {}; output: WorkspaceResponse; outputFormat: 'json'; status: 200 }
      $post: {
        input: { json: { workspace?: WorkspaceInput } }
        output: { workspace?: WorkspaceObject }
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/api/v2/workspaces/:workspace_id': {
      $get: {
        input: { param: { workspace_id: unknown } }
        output: { workspace?: WorkspaceObject }
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { workspace_id: unknown } } & { json: { workspace?: WorkspaceInput } }
        output: { workspace?: WorkspaceObject }
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { workspace_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v2/workspaces/destroy_many': {
      $delete: {
        input: { query: { ids: unknown } }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v2/workspaces/reorder': {
      $put: {
        input: { json: { ids?: number[] } }
        output: string
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/oauth/tokens': {
      $post: { input: {}; output: OAuthTokenForGrantTypesObject; outputFormat: 'json'; status: 201 }
    }
  },
  '/'
>
export default routes
