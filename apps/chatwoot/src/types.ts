type AccountCreateUpdatePayload = {
  name?: string
  locale?: string
  domain?: string
  support_email?: string
  status?: 'active' | 'suspended'
  limits?: { [key: string]: unknown }
  custom_attributes?: { [key: string]: unknown }
}
type PlatformAccount = { id?: number; name?: string }
type RequestError = { field?: string; message?: string; code?: string }
type BadRequestError = { description?: string; errors?: RequestError[] }
type AccountUser = { account_id?: number; user_id?: number; role?: string }[]
type AccountUserCreateUpdatePayload = { user_id: number; role: string }
type AgentBot = {
  id?: number
  name?: string
  description?: string
  thumbnail?: string
  outgoing_url?: string
  bot_type?: string
  bot_config?: { [key: string]: unknown }
  account_id?: number
  access_token?: string
  system_bot?: boolean
}
type PlatformAgentBotCreateUpdatePayload = {
  name?: string
  description?: string
  outgoing_url?: string
  account_id?: number
  avatar?: File
  avatar_url?: string
}
type UserCreateUpdatePayload = {
  name?: string
  display_name?: string
  email?: string
  password?: string
  custom_attributes?: { [key: string]: unknown }
}
type User = {
  id?: number
  access_token?: string
  account_id?: number
  available_name?: string
  avatar_url?: string
  confirmed?: boolean
  display_name?: string | null
  message_signature?: string | null
  email?: string
  hmac_identifier?: string
  inviter_id?: number | null
  name?: string
  provider?: string
  pubsub_token?: string
  role?: 'agent' | 'administrator'
  ui_settings?: { [key: string]: unknown }
  uid?: string
  type?: string | null
  custom_attributes?: { [key: string]: unknown }
  accounts?: {
    id?: number
    name?: string
    status?: string
    active_at?: string | null
    role?: 'administrator' | 'agent'
    permissions?: string[]
    availability?: string
    availability_status?: string
    auto_offline?: boolean
    custom_role_id?: number | null
    custom_role?: { [key: string]: unknown } | null
  }[]
}
type PublicInbox = {
  identifier?: string
  name?: string
  timezone?: string
  working_hours?: {
    day_of_week?: number
    open_all_day?: boolean
    closed_all_day?: boolean
    open_hour?: number
    open_minutes?: number
    close_hour?: number
    close_minutes?: number
  }[]
  working_hours_enabled?: boolean
  csat_survey_enabled?: boolean
  greeting_enabled?: boolean
  identity_validation_enabled?: boolean
}
type PublicContactCreateUpdatePayload = {
  identifier?: string
  identifier_hash?: string
  email?: string
  name?: string
  phone_number?: string
  avatar?: File
  custom_attributes?: { [key: string]: unknown }
}
type PublicContact = {
  id?: number
  source_id?: string
  name?: string | null
  email?: string | null
  phone_number?: string | null
  pubsub_token?: string
}
type PublicContactRecord = {
  id?: number
  name?: string | null
  email?: string | null
  phone_number?: string | null
  identifier?: string | null
  blocked?: boolean
  additional_attributes?: { [key: string]: unknown } | null
  custom_attributes?: { [key: string]: unknown } | null
  contact_type?: string | null
  country_code?: string | null
  last_activity_at?: string | null
  created_at?: string | null
  updated_at?: string | null
  last_name?: string | null
  middle_name?: string | null
  location?: string | null
  account_id?: number
  company_id?: number | null
  label_list?: string[]
}
type PublicConversationCreatePayload = { custom_attributes?: { [key: string]: unknown } }
type PublicMessageAttachment = {
  id?: number
  message_id?: number
  file_type?:
    | 'image'
    | 'audio'
    | 'video'
    | 'file'
    | 'location'
    | 'fallback'
    | 'share'
    | 'story_mention'
    | 'contact'
    | 'ig_reel'
    | 'ig_post'
    | 'ig_story'
    | 'embed'
  account_id?: number
  extension?: string | null
  data_url?: string | null
  thumb_url?: string
  file_size?: number
  width?: number | null
  height?: number | null
  coordinates_lat?: number
  coordinates_long?: number
  fallback_title?: string | null
  meta?: { [key: string]: unknown }
  transcribed_text?: string
}
type PublicMessageSender = {
  id?: number
  name?: string | null
  avatar_url?: string
  thumbnail?: string
  type?: 'contact' | 'user' | 'agent_bot' | 'captain_assistant'
  available_name?: string | null
  availability_status?: string | null
  email?: string | null
  phone_number?: string | null
  identifier?: string | null
  blocked?: boolean
  additional_attributes?: { [key: string]: unknown } | null
  custom_attributes?: { [key: string]: unknown } | null
  description?: string | null
  created_at?: string | null
}
type PublicMessage = {
  id?: number
  content?: string | null
  message_type?: number
  content_type?: string
  content_attributes?: { [key: string]: unknown }
  created_at?: number
  conversation_id?: number
  attachments?: PublicMessageAttachment[]
  sender?: PublicMessageSender
}
type PublicConversation = {
  id?: number
  uuid?: string
  inbox_id?: number
  contact_last_seen_at?: number
  status?: 'open' | 'resolved' | 'pending' | 'snoozed'
  agent_last_seen_at?: number
  messages?: PublicMessage[]
  contact?: PublicContactRecord
}
type PublicMessageCreatePayload = { content?: string; echo_id?: string }
type PublicMessageUpdatePayload = {
  submitted_values?: {
    name?: string
    title?: string
    value?: string
    csat_survey_response?: { feedback_message?: string; rating?: number }
  }
}
type AccountDetail = {
  id?: number
  name?: string
  locale?: string
  domain?: string
  support_email?: string
  status?: string
  created_at?: string
  cache_keys?: { [key: string]: unknown }
  features?: { [key: string]: unknown }
  settings?: {
    auto_resolve_after?: number
    auto_resolve_message?: string
    auto_resolve_ignore_waiting?: boolean
  }
  custom_attributes?: {
    plan_name?: string | null
    subscribed_quantity?: number | null
    subscription_status?: string | null
    subscription_ends_on?: string | null
    industry?: string
    company_size?: string
    timezone?: string
    logo?: string
    onboarding_step?: string
    marked_for_deletion_at?: string
    marked_for_deletion_reason?: string
  }
}
type AccountShowResponse = AccountDetail & {
  latest_chatwoot_version?: string | null
  subscribed_features?: string[]
}
type AccountUpdatePayload = {
  name?: string
  locale?: string
  domain?: string
  support_email?: string
  auto_resolve_after?: number | null
  auto_resolve_message?: string | null
  auto_resolve_ignore_waiting?: boolean | null
  industry?: string
  company_size?: string
  timezone?: string
}
type AuditLog = {
  id?: number
  auditable_id?: number
  auditable_type?: string
  auditable?: { [key: string]: unknown } | null
  associated_id?: number
  associated_type?: string
  user_id?: number
  user_type?: string
  username?: string
  action?: 'create' | 'update' | 'destroy'
  audited_changes?: { [key: string]: unknown }
  version?: number
  comment?: string | null
  request_uuid?: string
  created_at?: number
  remote_address?: string | null
  location?: string | null
}
type AgentBotCreateUpdatePayload = {
  name?: string
  description?: string
  outgoing_url?: string
  avatar?: File
  avatar_url?: string
  bot_type?: number
  bot_config?: { [key: string]: unknown }
}
type Agent = {
  id?: number
  account_id?: number
  availability_status?: 'online' | 'busy' | 'offline'
  auto_offline?: boolean
  confirmed?: boolean
  email?: string
  available_name?: string
  name?: string
  role?: 'agent' | 'administrator'
  thumbnail?: string
  custom_role_id?: number | null
}
type AgentCreatePayload = {
  name: string
  email: string
  role: 'agent' | 'administrator'
  availability?: 'online' | 'busy' | 'offline'
  auto_offline?: boolean
}
type AgentUpdatePayload = {
  role: 'agent' | 'administrator'
  availability?: 'online' | 'busy' | 'offline'
  auto_offline?: boolean
}
type CannedResponse = {
  id: number
  account_id: number
  short_code: string
  content: string
  created_at: string
  updated_at: string
  files: {
    signed_id: string
    filename: string
    content_type: string
    byte_size: number
    file_url: string
  }[]
}
type CannedResponseCreateUpdatePayload = { content?: string; short_code?: string; files?: string[] }
type CustomAttribute = {
  id?: number
  attribute_display_name?: string
  attribute_display_type?: string
  attribute_description?: string
  attribute_key?: string
  regex_pattern?: string
  regex_cue?: string
  attribute_values?: string
  attribute_model?: string
  default_value?: string
  created_at?: string
  updated_at?: string
}
type CustomAttributeCreateUpdatePayload = {
  attribute_display_name?: string
  attribute_display_type?: number
  attribute_description?: string
  attribute_key?: string
  attribute_values?: string[]
  attribute_model?: number
  regex_pattern?: string
  regex_cue?: string
}
type ContactMeta = { count?: number; current_page?: string | number }
type ContactInbox = {
  source_id?: string
  inbox?: {
    id?: number
    avatar_url?: string
    channel_id?: number
    name?: string
    channel_type?: string
    provider?: string | null
  }
}
type ContactListItem = {
  additional_attributes?: {
    city?: string
    country?: string
    country_code?: string | null
    created_at_ip?: string
  }
  availability_status?: 'online' | 'offline'
  email?: string | null
  id?: number
  name?: string
  phone_number?: string | null
  blocked?: boolean
  identifier?: string | null
  thumbnail?: string
  custom_attributes?: { [key: string]: unknown }
  last_activity_at?: number | null
  created_at?: number
  contact_inboxes?: ContactInbox[]
}
type ContactsListResponse = { meta?: ContactMeta; payload?: ContactListItem[] }
type ContactCreatePayload = {
  inbox_id: number
  name?: string
  email?: string
  blocked?: boolean
  phone_number?: string
  avatar?: File
  avatar_url?: string
  identifier?: string
  additional_attributes?: { [key: string]: unknown }
  custom_attributes?: { [key: string]: unknown }
}
type InboxContact = {
  id?: number
  avatar_url?: string
  channel_id?: number
  name?: string
  channel_type?: string
  provider?: string
}
type ContactInboxes = { source_id?: string; inbox?: InboxContact }
type Contact = {
  payload?: {
    additional_attributes?: { [key: string]: unknown }
    availability_status?: string
    email?: string
    id?: number
    name?: string
    phone_number?: string
    blocked?: boolean
    identifier?: string
    thumbnail?: string
    custom_attributes?: { [key: string]: unknown }
    last_activity_at?: number
    created_at?: number
    contact_inboxes?: ContactInboxes[]
  }[]
}
type ExtendedContact = Contact & { id?: number; availability_status?: 'online' | 'offline' }
type ContactShowResponse = { payload?: ContactListItem }
type ContactUpdatePayload = {
  name?: string
  email?: string
  blocked?: boolean
  phone_number?: string
  avatar?: File
  avatar_url?: string
  identifier?: string
  additional_attributes?: { [key: string]: unknown }
  custom_attributes?: { [key: string]: unknown }
}
type GenericId = { id?: number }
type ContactBase = GenericId & Contact
type Message = {
  id?: number
  content?: string
  account_id?: number
  inbox_id?: number
  conversation_id?: number
  message_type?: 0 | 1 | 2 | 3
  created_at?: number
  updated_at?: number | string
  private?: boolean
  status?: 'sent' | 'delivered' | 'read' | 'failed' | null
  source_id?: string | null
  content_type?:
    | 'text'
    | 'input_text'
    | 'input_textarea'
    | 'input_email'
    | 'input_select'
    | 'cards'
    | 'form'
    | 'article'
    | 'incoming_email'
    | 'input_csat'
    | 'integrations'
    | 'sticker'
    | 'voice_call'
    | null
  content_attributes?: { [key: string]: unknown }
  sender_type?: 'Contact' | 'User' | 'AgentBot' | 'Captain::Assistant' | null
  sender_id?: number | null
  external_source_ids?: { [key: string]: unknown }
  additional_attributes?: { [key: string]: unknown }
  processed_message_content?: string | null
  sentiment?: { [key: string]: unknown } | null
  conversation?: { [key: string]: unknown } | null
  attachment?: { [key: string]: unknown } | null
  sender?: { [key: string]: unknown }
}
type Conversation = {
  id?: number
  messages?: Message[]
  account_id?: number
  uuid?: string
  additional_attributes?: { [key: string]: unknown }
  agent_last_seen_at?: number
  assignee_last_seen_at?: number
  can_reply?: boolean
  contact_last_seen_at?: number
  custom_attributes?: { [key: string]: unknown }
  inbox_id?: number
  labels?: string[]
  muted?: boolean
  snoozed_until?: number | null
  status?: 'open' | 'resolved' | 'pending'
  created_at?: number
  updated_at?: number
  timestamp?: number
  first_reply_created_at?: number | null
  unread_count?: number
  last_non_activity_message?: Message | null
  last_message_at?: number | null
  last_activity_at?: number
  priority?: string | null
  waiting_since?: number | null
  sla_policy_id?: number | null
  applied_sla?: { [key: string]: unknown }
  sla_events?: { [key: string]: unknown }[]
}
type ContactConversationsResponse = {
  payload?: (Conversation & {
    meta?: {
      sender?: {
        additional_attributes?: { [key: string]: unknown }
        availability_status?: string
        email?: string | null
        id?: number
        name?: string
        phone_number?: string | null
        blocked?: boolean
        identifier?: string | null
        thumbnail?: string | null
        custom_attributes?: { [key: string]: unknown }
        last_activity_at?: number
        created_at?: number
      }
      channel?: string
      assignee?: User
      hmac_verified?: boolean
    }
  })[]
}
type ContactLabels = { payload?: string[] }
type ContactableInboxesResponse = { payload?: ContactInbox[] }
type AutomationRuleItem = {
  id?: number
  account_id?: number
  name?: string
  description?: string
  event_name?: 'conversation_created' | 'conversation_updated' | 'message_created'
  conditions?: {
    values?: string[]
    attribute_key?: string
    query_operator?: string
    filter_operator?: string
  }[]
  actions?: { action_name?: string; action_params?: string[] }[]
  created_on?: number
  active?: boolean
}
type AutomationRule = { payload?: AutomationRuleItem[] | AutomationRuleItem }
type AutomationRuleCreateUpdatePayload = {
  name?: string
  description?: string
  event_name?:
    | 'conversation_created'
    | 'conversation_updated'
    | 'conversation_resolved'
    | 'message_created'
  active?: boolean
  actions?: { [key: string]: unknown }[]
  conditions?: { [key: string]: unknown }[]
}
type PortalCreateUpdatePayload = {
  color?: string
  custom_domain?: string
  header_text?: string
  homepage_link?: string
  name?: string
  page_title?: string
  slug?: string
  archived?: boolean
  config?: { [key: string]: unknown }
}
type PortalConfig = {
  allowed_locales?: { code?: string; articles_count?: number; categories_count?: number }[]
}
type Inbox = {
  id?: number
  name?: string
  website_url?: string | null
  page_id?: string | null
  instagram_id?: string | null
  business_id?: string | null
  provider_name?: string | null
  profile_id?: string | null
  line_channel_id?: string | null
  email?: string | null
  bot_name?: string | null
  inbox_identifier?: string | null
  channel_type?: string
  avatar_url?: string
  widget_color?: string | null
  website_token?: string | null
  enable_auto_assignment?: boolean
  web_widget_script?: string | null
  welcome_title?: string | null
  welcome_tagline?: string | null
  greeting_enabled?: boolean
  greeting_message?: string | null
  channel_id?: number
  working_hours_enabled?: boolean
  enable_email_collect?: boolean
  csat_survey_enabled?: boolean
  auto_assignment_config?: { [key: string]: unknown }
  out_of_office_message?: string | null
  working_hours?: {
    day_of_week?: number
    closed_all_day?: boolean
    open_hour?: number | null
    open_minutes?: number | null
    close_hour?: number | null
    close_minutes?: number | null
    open_all_day?: boolean
  }[]
  timezone?: string
  callback_webhook_url?: string | null
  allow_messages_after_resolved?: boolean
  lock_to_single_conversation?: boolean
  sender_name_type?: string
  business_name?: string | null
  branded_email_layout?: string | null
  hmac_mandatory?: boolean | null
  selected_feature_flags?: string[] | null
  reply_time?: string | null
  messaging_service_sid?: string | null
  phone_number?: string | null
  medium?: string
  provider?: string | null
}
type PortalLogo = {
  id?: number
  portal_id?: number
  file_type?: string
  account_id?: number
  file_url?: string
  blob_id?: number
  filename?: string
}
type PortalMeta = {
  all_articles_count?: number
  archived_articles_count?: number | null
  published_count?: number | null
  draft_articles_count?: number | null
  categories_count?: number
  default_locale?: string
}
type PortalItem = {
  id?: number
  archived?: boolean
  color?: string
  config?: PortalConfig
  custom_domain?: string
  header_text?: string
  homepage_link?: string
  name?: string
  slug?: string
  page_title?: string
  account_id?: number
  inbox?: Inbox
  logo?: PortalLogo
  meta?: PortalMeta
}
type Portal = { payload?: PortalItem[] }
type PortalSingle = { payload?: PortalItem }
type CategoryCreateUpdatePayload = {
  name?: string
  description?: string
  position?: number
  slug?: string
  locale?: string
  icon?: string
  parent_category_id?: number
  associated_category_id?: number
}
type Category = {
  id?: number
  description?: string
  locale?: string
  name?: string
  slug?: string
  position?: number
  portal_id?: number
  account_id?: number
  associated_category_id?: number
  parent_category_id?: number
}
type ArticleCreateUpdatePayload = {
  title?: string
  slug?: string
  position?: number
  content?: string
  description?: string
  category_id?: number
  author_id?: number
  associated_article_id?: number
  status?: number
  locale?: string
  meta?: { [key: string]: unknown }
}
type Article = {
  id?: number
  content?: string
  meta?: { [key: string]: unknown }
  position?: number
  status?: 'draft' | 'published' | 'archived'
  title?: string
  slug?: string
  views?: number
  portal_id?: number
  account_id?: number
  author_id?: number
  category_id?: number
  folder_id?: number
  associated_article_id?: number
}
type ConversationList = {
  data?: {
    meta?: {
      mine_count?: number
      unassigned_count?: number
      assigned_count?: number
      all_count?: number
    }
    payload?: (GenericId &
      Conversation & {
        meta?: {
          sender?: {
            additional_attributes?: { [key: string]: unknown }
            availability_status?: string
            email?: string | null
            id?: number
            name?: string
            phone_number?: string | null
            blocked?: boolean
            identifier?: string | null
            thumbnail?: string | null
            custom_attributes?: { [key: string]: unknown }
            last_activity_at?: number
            created_at?: number
          }
          channel?: string
          assignee?: User
          hmac_verified?: boolean
        }
      })[]
  }
}
type ConversationCreatePayload = {
  source_id: string
  inbox_id?: number
  contact_id?: number
  additional_attributes?: { [key: string]: unknown }
  custom_attributes?: { [key: string]: unknown }
  status?: 'open' | 'resolved' | 'pending'
  assignee_id?: number
  team_id?: number
  snoozed_until?: string
  message?: {
    content: string
    template_params?: {
      name?: string
      category?: string
      language?: string
      processed_params?: { [key: string]: unknown }
    }
  }
}
type ConversationShow = Conversation & {
  meta?: {
    sender?: {
      additional_attributes?: { [key: string]: unknown }
      availability_status?: string
      email?: string | null
      id?: number
      name?: string
      phone_number?: string | null
      blocked?: boolean
      identifier?: string | null
      thumbnail?: string | null
      custom_attributes?: { [key: string]: unknown }
      last_activity_at?: number
      created_at?: number
    }
    channel?: string
    assignee?: User
    hmac_verified?: boolean
  }
}
type ConversationLabels = { payload?: string[] }
type ReportingEvent = {
  id?: number
  name?: string
  value?: number
  value_in_business_hours?: number
  event_start_time?: string
  event_end_time?: string
  account_id?: number
  conversation_id?: number | null
  inbox_id?: number | null
  user_id?: number | null
  created_at?: string
  updated_at?: string
}
type BrandedEmailLayout = { branded_email_layout?: string | null }
type AccountBrandedEmailLayoutPayload = { branded_email_layout?: string | null }
type InboxCreateWebWidgetChannelPayload = {
  type: 'web_widget'
  website_url: string
  welcome_title?: string
  welcome_tagline?: string
  widget_color?: string
  reply_time?: 'in_a_few_minutes' | 'in_a_few_hours' | 'in_a_day'
  pre_chat_form_enabled?: boolean
  pre_chat_form_options?: { [key: string]: unknown }
  continuity_via_email?: boolean
  hmac_mandatory?: boolean
  allowed_domains?: string
  selected_feature_flags?: (
    | 'attachments'
    | 'emoji_picker'
    | 'end_conversation'
    | 'use_inbox_avatar_for_bot'
    | 'allow_mobile_webview'
  )[]
}
type InboxCreateApiChannelPayload = {
  type: 'api'
  webhook_url?: string
  hmac_mandatory?: boolean
  additional_attributes?: { [key: string]: unknown }
}
type InboxCreateEmailChannelPayload = {
  type: 'email'
  email: string
  imap_enabled?: boolean
  imap_login?: string
  imap_password?: string
  imap_address?: string
  imap_port?: number
  imap_enable_ssl?: boolean
  imap_authentication?: string
  smtp_enabled?: boolean
  smtp_login?: string
  smtp_password?: string
  smtp_address?: string
  smtp_port?: number
  smtp_domain?: string
  smtp_enable_starttls_auto?: boolean
  smtp_enable_ssl_tls?: boolean
  smtp_openssl_verify_mode?: string
  smtp_authentication?: string
  provider?: string
  verified_for_sending?: boolean
}
type InboxCreateLineChannelPayload = {
  type: 'line'
  line_channel_id: string
  line_channel_secret: string
  line_channel_token: string
}
type InboxCreateTelegramChannelPayload = { type: 'telegram'; bot_token: string }
type InboxCreateWhatsappChannelPayload =
  | {
      type: 'whatsapp'
      phone_number: string
      provider: 'whatsapp_cloud'
      provider_config: {
        api_key: string
        phone_number_id: string
        business_account_id: string
        app_secret: string
      }
    }
  | {
      type: 'whatsapp'
      phone_number: string
      provider?: 'default'
      provider_config: { api_key: string }
    }
type InboxCreateSmsChannelPayload = {
  type: 'sms'
  phone_number: string
  provider_config: {
    account_id: string
    application_id: string
    client_id: string
    client_secret: string
  }
}
type InboxCreatePayload = {
  name?: string
  avatar?: File
  greeting_enabled?: boolean
  greeting_message?: string
  enable_email_collect?: boolean
  csat_survey_enabled?: boolean
  csat_config?: {
    response_window_days?: number
    display_type?: 'emoji' | 'star'
    message?: string
    button_text?: string
    language?: string
    survey_rules?: { operator?: string; values?: string[] }
  }
  enable_auto_assignment?: boolean
  working_hours_enabled?: boolean
  out_of_office_message?: string
  timezone?: string
  allow_messages_after_resolved?: boolean
  lock_to_single_conversation?: boolean
  portal_id?: number
  sender_name_type?: 'friendly' | 'professional'
  business_name?: string
  channel?:
    | InboxCreateWebWidgetChannelPayload
    | InboxCreateApiChannelPayload
    | InboxCreateEmailChannelPayload
    | InboxCreateLineChannelPayload
    | InboxCreateTelegramChannelPayload
    | InboxCreateWhatsappChannelPayload
    | InboxCreateSmsChannelPayload
}
type InboxUpdateWebWidgetChannelPayload = {
  website_url?: string
  welcome_title?: string
  welcome_tagline?: string
  widget_color?: string
  reply_time?: 'in_a_few_minutes' | 'in_a_few_hours' | 'in_a_day'
  pre_chat_form_enabled?: boolean
  pre_chat_form_options?: { [key: string]: unknown }
  continuity_via_email?: boolean
  hmac_mandatory?: boolean
  allowed_domains?: string
  selected_feature_flags?: (
    | 'attachments'
    | 'emoji_picker'
    | 'end_conversation'
    | 'use_inbox_avatar_for_bot'
    | 'allow_mobile_webview'
  )[]
}
type InboxUpdateApiChannelPayload = {
  webhook_url?: string
  hmac_mandatory?: boolean
  additional_attributes?: { [key: string]: unknown }
}
type InboxUpdateEmailChannelPayload = {
  email?: string
  imap_enabled?: boolean
  imap_login?: string
  imap_password?: string
  imap_address?: string
  imap_port?: number
  imap_enable_ssl?: boolean
  imap_authentication?: string
  smtp_enabled?: boolean
  smtp_login?: string
  smtp_password?: string
  smtp_address?: string
  smtp_port?: number
  smtp_domain?: string
  smtp_enable_starttls_auto?: boolean
  smtp_enable_ssl_tls?: boolean
  smtp_openssl_verify_mode?: string
  smtp_authentication?: string
  provider?: string
  verified_for_sending?: boolean
}
type InboxUpdateLineChannelPayload = {
  line_channel_id?: string
  line_channel_secret?: string
  line_channel_token?: string
}
type InboxUpdateTelegramChannelPayload = { bot_token?: string }
type InboxUpdateWhatsappChannelPayload = {
  phone_number?: string
  provider?: 'whatsapp_cloud' | 'default'
  provider_config?: {
    api_key?: string
    phone_number_id?: string
    business_account_id?: string
    app_secret?: string
  }
}
type InboxUpdateSmsChannelPayload = {
  phone_number?: string
  provider_config?: { [key: string]: unknown }
}
type InboxUpdatePayload = {
  name?: string
  avatar?: File
  greeting_enabled?: boolean
  greeting_message?: string
  enable_email_collect?: boolean
  csat_survey_enabled?: boolean
  csat_config?: {
    response_window_days?: number
    display_type?: 'emoji' | 'star'
    message?: string
    button_text?: string
    language?: string
    survey_rules?: { operator?: string; values?: string[] }
  }
  enable_auto_assignment?: boolean
  working_hours_enabled?: boolean
  out_of_office_message?: string
  timezone?: string
  allow_messages_after_resolved?: boolean
  lock_to_single_conversation?: boolean
  portal_id?: number
  sender_name_type?: 'friendly' | 'professional'
  business_name?: string
  branded_email_layout?: string | null
  channel?:
    | InboxUpdateWebWidgetChannelPayload
    | InboxUpdateApiChannelPayload
    | InboxUpdateEmailChannelPayload
    | InboxUpdateLineChannelPayload
    | InboxUpdateTelegramChannelPayload
    | InboxUpdateWhatsappChannelPayload
    | InboxUpdateSmsChannelPayload
}
type Label = {
  id?: number
  title?: string
  description?: string
  color?: string
  show_on_sidebar?: boolean
}
type LabelCreateUpdatePayload = {
  title?: string
  description?: string
  color?: string
  show_on_sidebar?: boolean
}
type ConversationMessageCreatePayload = {
  content: string
  message_type?: 'outgoing' | 'incoming'
  private?: boolean
  content_type?: 'text' | 'input_email' | 'cards' | 'input_select' | 'form' | 'article'
  content_attributes?: { [key: string]: unknown }
  source_id?: string
  sender_type?: 'AgentBot'
  sender_id?: number
  echo_id?: string
  campaign_id?: number
  template_params?: {
    name: string
    category: 'UTILITY' | 'MARKETING' | 'SHIPPING_UPDATE' | 'TICKET_UPDATE' | 'ISSUE_RESOLUTION'
    language: string
    content_mode?: 'raw_template' | 'rendered'
    processed_params: {
      body?: { [key: string]: string }
      header?: { media_url?: string; media_type?: 'image' | 'video' | 'document' }
      buttons?: { type?: 'url' | 'copy_code'; parameter?: string }[]
    }
  }
}
type IntegrationsApp = {
  id?: string
  name?: string
  description?: string
  hook_type?: string
  enabled?: boolean
  allow_multiple_hooks?: boolean
  hooks?: { [key: string]: unknown }[]
}
type IntegrationsHookCreatePayload = {
  app_id?: number
  inbox_id?: number
  status?: number
  settings?: { [key: string]: unknown }
}
type IntegrationsHook = {
  id?: string
  app_id?: string
  inbox_id?: string
  account_id?: string
  status?: boolean
  hook_type?: boolean
  settings?: { [key: string]: unknown }
}
type IntegrationsHookUpdatePayload = { status?: number; settings?: { [key: string]: unknown } }
type Team = {
  id?: number
  name?: string
  description?: string | null
  allow_auto_assign?: boolean
  icon?: string
  icon_color?: string
  account_id?: number
  is_member?: boolean
}
type TeamCreateUpdatePayload = {
  name?: string
  description?: string
  allow_auto_assign?: boolean
  icon?: string
  icon_color?: string
}
type CustomFilter = {
  id?: number
  name?: string
  type?: 'conversation' | 'contact' | 'report'
  query?: { [key: string]: unknown }
  created_at?: string
  updated_at?: string
}
type CustomFilterCreateUpdatePayload = {
  name?: string
  type?: 'conversation' | 'contact' | 'report'
  query?: { [key: string]: unknown }
}
type Webhook = {
  id?: number
  url?: string
  name?: string
  subscriptions?: (
    | 'conversation_created'
    | 'conversation_status_changed'
    | 'conversation_updated'
    | 'contact_created'
    | 'contact_updated'
    | 'message_created'
    | 'message_updated'
    | 'webwidget_triggered'
    | 'conversation_typing_on'
    | 'conversation_typing_off'
    | 'article_created'
    | 'article_updated'
    | 'article_deleted'
  )[]
  secret?: string | null
  account_id?: number
}
type WebhookCreateUpdatePayload = {
  url?: string
  name?: string
  subscriptions?: (
    | 'conversation_created'
    | 'conversation_status_changed'
    | 'conversation_updated'
    | 'message_created'
    | 'message_updated'
    | 'contact_created'
    | 'contact_updated'
    | 'webwidget_triggered'
    | 'conversation_typing_on'
    | 'conversation_typing_off'
    | 'article_created'
    | 'article_updated'
    | 'article_deleted'
  )[]
}
type ReportingEventMeta = { count?: number; current_page?: number; total_pages?: number }
type ReportingEventsListResponse = { meta?: ReportingEventMeta; payload?: ReportingEvent[] }
type AccountSummary = {
  avg_first_response_time?: string
  avg_resolution_time?: string
  conversations_count?: number
  incoming_messages_count?: number
  outgoing_messages_count?: number
  resolutions_count?: number
  previous?: {
    avg_first_response_time?: string
    avg_resolution_time?: string
    conversations_count?: number
    incoming_messages_count?: number
    outgoing_messages_count?: number
    resolutions_count?: number
  }
}
type AgentConversationMetrics = {
  id?: number
  name?: string
  email?: string
  thumbnail?: string
  availability?: string
  metric?: { open?: number; unattended?: number }
}
type ChannelSummary = {
  [key: string]: {
    open?: number
    resolved?: number
    pending?: number
    snoozed?: number
    total?: number
  }
}
type InboxSummary = {
  id?: number
  conversations_count?: number
  resolved_conversations_count?: number
  avg_resolution_time?: number | null
  avg_first_response_time?: number | null
  avg_reply_time?: number | null
}[]
type AgentSummary = {
  id?: number
  conversations_count?: number
  resolved_conversations_count?: number
  avg_resolution_time?: number | null
  avg_first_response_time?: number | null
  avg_reply_time?: number | null
}[]
type TeamSummary = {
  id?: number
  conversations_count?: number
  resolved_conversations_count?: number
  avg_resolution_time?: number | null
  avg_first_response_time?: number | null
  avg_reply_time?: number | null
}[]
type FirstResponseTimeDistribution = {
  [key: string]: {
    '0-1h'?: number
    '1-4h'?: number
    '4-8h'?: number
    '8-24h'?: number
    '24h+'?: number
  }
}
type InboxLabelMatrix = {
  inboxes?: { id?: number; name?: string }[]
  labels?: { id?: number; title?: string }[]
  matrix?: number[][]
}
type OutgoingMessagesCount = { id?: number; name?: string; outgoing_messages_count?: number }[]
type ContactDetail = {
  additional_attributes?: {
    city?: string
    country?: string
    country_code?: string | null
    created_at_ip?: string
  }
  custom_attributes?: { [key: string]: unknown }
  email?: string
  id?: number
  identifier?: string | null
  name?: string
  phone_number?: string | null
  thumbnail?: string
  blocked?: boolean
  type?: 'contact'
}
type ConversationMeta = {
  labels?: string[]
  additional_attributes?: {
    browser?: {
      device_name?: string
      browser_name?: string
      platform_name?: string
      browser_version?: string
      platform_version?: string
    }
    referer?: string
    initiated_at?: { timestamp?: string }
    browser_language?: string
    conversation_language?: string
  }
  contact?: ContactDetail
  assignee?: Agent | null
  agent_last_seen_at?: string | null
  assignee_last_seen_at?: string | null
}
type MessageDetailed = {
  id?: number
  content?: string
  inbox_id?: number
  conversation_id?: number
  message_type?: 0 | 1 | 2 | 3
  content_type?:
    | 'text'
    | 'input_text'
    | 'input_textarea'
    | 'input_email'
    | 'input_select'
    | 'cards'
    | 'form'
    | 'article'
    | 'incoming_email'
    | 'input_csat'
    | 'integrations'
    | 'sticker'
    | 'voice_call'
  status?: 'sent' | 'delivered' | 'read' | 'failed'
  content_attributes?: { in_reply_to?: string | null }
  echo_id?: string | null
  created_at?: number
  private?: boolean
  source_id?: string | null
  sender?: ContactDetail
  attachments?: {
    id?: number
    message_id?: number
    file_type?:
      | 'image'
      | 'video'
      | 'audio'
      | 'file'
      | 'location'
      | 'fallback'
      | 'share'
      | 'story_mention'
      | 'contact'
      | 'ig_reel'
    account_id?: number
    data_url?: string
    thumb_url?: string
    file_size?: number
  }[]
}
type ConversationMessages = { meta?: ConversationMeta; payload?: MessageDetailed[] }
type Campaign = {
  id?: number
  title?: string
  description?: string | null
  account_id?: number
  inbox?: Inbox
  sender?: { [key: string]: unknown }
  message?: string
  template_params?: { [key: string]: unknown } | null
  campaign_status?: 'active' | 'processing' | 'completed'
  campaign_type?: 'ongoing' | 'one_off'
  enabled?: boolean
  scheduled_at?: number
  started_at?: number | null
  completed_at?: number | null
  audience?: { type?: string; id?: number }[] | null
  trigger_rules?: { [key: string]: unknown }
  trigger_only_during_business_hours?: boolean
  created_at?: string
  updated_at?: string
}
type CampaignWhatsappTemplateParams = {
  name: string
  language: string
  namespace?: string
  category?: string
  processed_params?: {
    body?: { [key: string]: string }
    header?: { [key: string]: unknown }
    footer?: { [key: string]: string }
    buttons?: { [key: string]: unknown }[]
  }
}
type CampaignFields = {
  title?: string
  description?: string | null
  inbox_id?: number
  sender_id?: number | null
  message?: string
  enabled?: boolean
  scheduled_at?: string
  audience?: { type: 'Label'; id: number }[]
  trigger_rules?: { [key: string]: unknown }
  trigger_only_during_business_hours?: boolean
  template_params?: CampaignWhatsappTemplateParams
}
type CampaignCreatePayload = {
  campaign: CampaignFields & { [key: string]: unknown } & (
      | { trigger_rules: { url: string } }
      | { [key: string]: unknown }
      | { [key: string]: unknown }
    )
}
type CampaignUpdatePayload = { campaign: CampaignFields }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/platform/api/v1/accounts': {
      $post:
        | {
            input: { json: AccountCreateUpdatePayload }
            output: PlatformAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AccountCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/platform/api/v1/accounts/:account_id': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: PlatformAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { account_id: unknown } } & { json: AccountCreateUpdatePayload }
            output: PlatformAccount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: AccountCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $delete:
        | {
            input: { param: { account_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/platform/api/v1/accounts/:account_id/account_users': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: AccountUser
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: AccountUserCreateUpdatePayload }
            output: { account_id?: number; user_id?: number; role?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: AccountUserCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $delete:
        | {
            input: { param: { account_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/platform/api/v1/agent_bots': {
      $get:
        | { input: {}; output: AgentBot[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: BadRequestError; outputFormat: 'json'; status: 401 }
      $post:
        | {
            input: { json: PlatformAgentBotCreateUpdatePayload }
            output: AgentBot
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PlatformAgentBotCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/platform/api/v1/agent_bots/:id': {
      $get:
        | { input: { param: { id: unknown } }; output: AgentBot; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: unknown } } & { json: PlatformAgentBotCreateUpdatePayload }
            output: AgentBot
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: PlatformAgentBotCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/platform/api/v1/users': {
      $post:
        | {
            input: { json: UserCreateUpdatePayload }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UserCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/platform/api/v1/users/:id': {
      $get:
        | { input: { param: { id: unknown } }; output: User; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: unknown } } & { json: UserCreateUpdatePayload }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: UserCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/platform/api/v1/users/:id/login': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: { url?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/platform/api/v1/users/:id/token': {
      $post:
        | {
            input: { param: { id: unknown } }
            output: {
              access_token?: string
              expiry?: number | null
              user?: {
                id?: number
                name?: string
                display_name?: string
                email?: string
                pubsub_token?: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 401 }
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/public/api/v1/inboxes/:inbox_identifier': {
      $get:
        | {
            input: { param: { inbox_identifier: string } }
            output: PublicInbox
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { inbox_identifier: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { inbox_identifier: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/public/api/v1/inboxes/:inbox_identifier/contacts': {
      $post:
        | {
            input: { param: { inbox_identifier: string } } & {
              json: PublicContactCreateUpdatePayload
            }
            output: PublicContact
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { inbox_identifier: string } } & {
              json: PublicContactCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier': {
      $get:
        | {
            input: { param: { inbox_identifier: string; contact_identifier: string } }
            output: PublicContact
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { inbox_identifier: string; contact_identifier: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { inbox_identifier: string; contact_identifier: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { inbox_identifier: string; contact_identifier: string } } & {
              json: PublicContactCreateUpdatePayload
            }
            output: PublicContactRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { inbox_identifier: string; contact_identifier: string } } & {
              json: PublicContactCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations': {
      $post:
        | {
            input: { param: { inbox_identifier: string; contact_identifier: string } } & {
              query: { identifier_hash?: string }
            } & { json: PublicConversationCreatePayload }
            output: PublicConversation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { inbox_identifier: string; contact_identifier: string } } & {
              query: { identifier_hash?: string }
            } & { json: PublicConversationCreatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $get:
        | {
            input: { param: { inbox_identifier: string; contact_identifier: string } } & {
              query: { identifier_hash?: string }
            }
            output: PublicConversation[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { inbox_identifier: string; contact_identifier: string } } & {
              query: { identifier_hash?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id': {
      $get:
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: PublicConversation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_status': {
      $post:
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: PublicConversation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_typing': {
      $post:
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { typing_status: string; identifier_hash?: string } } & {
              json: { typing_status?: 'on' | 'off' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { typing_status: string; identifier_hash?: string } } & {
              json: { typing_status?: 'on' | 'off' }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { typing_status: string; identifier_hash?: string } } & {
              json: { typing_status?: 'on' | 'off' }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/update_last_seen': {
      $post:
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages': {
      $post:
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } } & { json: PublicMessageCreatePayload }
            output: PublicMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } } & { json: PublicMessageCreatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $get:
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: PublicMessage[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
              }
            } & { query: { identifier_hash?: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages/:message_id': {
      $patch:
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
                message_id: unknown
              }
            } & { query: { identifier_hash?: string } } & { json: PublicMessageUpdatePayload }
            output: PublicMessage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                inbox_identifier: string
                contact_identifier: string
                conversation_id: unknown
                message_id: unknown
              }
            } & { query: { identifier_hash?: string } } & { json: PublicMessageUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/survey/responses/:conversation_uuid': {
      $get: {
        input: { param: { conversation_uuid: unknown } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v1/accounts/:account_id': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: AccountShowResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { account_id: unknown } } & { json: AccountUpdatePayload } & {
              form: AccountUpdatePayload
            }
            output: AccountDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: AccountUpdatePayload } & {
              form: AccountUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown } } & { json: AccountUpdatePayload } & {
              form: AccountUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: unknown } } & { json: AccountUpdatePayload } & {
              form: AccountUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/audit_logs': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                page?: unknown
                q?: string
                types?: unknown
                since?: unknown
                until?: unknown
                sort?: 'desc' | 'asc'
              }
            }
            output: {
              per_page?: number
              total_entries?: number
              current_page?: number
              audit_logs?: AuditLog[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                page?: unknown
                q?: string
                types?: unknown
                since?: unknown
                until?: unknown
                sort?: 'desc' | 'asc'
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                page?: unknown
                q?: string
                types?: unknown
                since?: unknown
                until?: unknown
                sort?: 'desc' | 'asc'
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/agent_bots': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: AgentBot[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: AgentBotCreateUpdatePayload }
            output: AgentBot
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: AgentBotCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/api/v1/accounts/:account_id/agent_bots/:id': {
      $get:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: AgentBot
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { account_id: unknown; id: unknown } } & {
              json: AgentBotCreateUpdatePayload
            }
            output: AgentBot
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & {
              json: AgentBotCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $delete:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/agents': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: Agent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: AgentCreatePayload }
            output: Agent
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: AgentCreatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v1/accounts/:account_id/agents/:id': {
      $patch:
        | {
            input: { param: { id: unknown; account_id: unknown } } & { json: AgentUpdatePayload }
            output: Agent
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; account_id: unknown } } & { json: AgentUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown; account_id: unknown } } & { json: AgentUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/canned_responses': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: CannedResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: CannedResponseCreateUpdatePayload }
            output: CannedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: CannedResponseCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & { json: CannedResponseCreateUpdatePayload }
            output: { error: string } | { message: string; attributes: string[] }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/canned_responses/:id': {
      $patch:
        | {
            input: { param: { id: unknown; account_id: unknown } } & {
              json: CannedResponseCreateUpdatePayload
            }
            output: CannedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; account_id: unknown } } & {
              json: CannedResponseCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown; account_id: unknown } } & {
              json: CannedResponseCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: unknown; account_id: unknown } } & {
              json: CannedResponseCreateUpdatePayload
            }
            output: { error: string } | { message: string; attributes: string[] }
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/custom_attribute_definitions': {
      $get:
        | {
            input: { param: { account_id: unknown } } & { query: { attribute_model: '0' | '1' } }
            output: CustomAttribute[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { query: { attribute_model: '0' | '1' } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: CustomAttributeCreateUpdatePayload }
            output: CustomAttribute
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: CustomAttributeCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v1/accounts/:account_id/custom_attribute_definitions/:id': {
      $get:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: CustomAttribute
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: unknown; account_id: unknown } } & {
              json: CustomAttributeCreateUpdatePayload
            }
            output: CustomAttribute
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; account_id: unknown } } & {
              json: CustomAttributeCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown; account_id: unknown } } & {
              json: CustomAttributeCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/contacts': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                sort?:
                  | 'name'
                  | 'email'
                  | 'phone_number'
                  | 'last_activity_at'
                  | '-name'
                  | '-email'
                  | '-phone_number'
                  | '-last_activity_at'
                page?: unknown
              }
            }
            output: ContactsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                sort?:
                  | 'name'
                  | 'email'
                  | 'phone_number'
                  | 'last_activity_at'
                  | '-name'
                  | '-email'
                  | '-phone_number'
                  | '-last_activity_at'
                page?: unknown
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: ContactCreatePayload }
            output: ExtendedContact
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: ContactCreatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v1/accounts/:account_id/contacts/:id': {
      $get:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: ContactShowResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: ContactUpdatePayload }
            output: ContactBase
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: ContactUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: ContactUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/contacts/:id/conversations': {
      $get:
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: ContactConversationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/contacts/:id/labels': {
      $get:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: ContactLabels
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: { labels: string[] } }
            output: ContactLabels
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: { labels: string[] } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: { labels: string[] } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/contacts/search': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                q?: string
                sort?:
                  | 'name'
                  | 'email'
                  | 'phone_number'
                  | 'last_activity_at'
                  | '-name'
                  | '-email'
                  | '-phone_number'
                  | '-last_activity_at'
                page?: unknown
              }
            }
            output: ContactsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                q?: string
                sort?:
                  | 'name'
                  | 'email'
                  | 'phone_number'
                  | 'last_activity_at'
                  | '-name'
                  | '-email'
                  | '-phone_number'
                  | '-last_activity_at'
                page?: unknown
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/api/v1/accounts/:account_id/contacts/filter': {
      $post:
        | {
            input: { param: { account_id: unknown } } & { query: { page?: unknown } } & {
              json: {
                payload?: {
                  attribute_key?: string
                  filter_operator?: 'equal_to' | 'not_equal_to' | 'contains' | 'does_not_contain'
                  values?: string[]
                  timezone?: string
                  query_operator?: 'AND' | 'OR'
                }[]
              }
            }
            output: ContactsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { query: { page?: unknown } } & {
              json: {
                payload?: {
                  attribute_key?: string
                  filter_operator?: 'equal_to' | 'not_equal_to' | 'contains' | 'does_not_contain'
                  values?: string[]
                  timezone?: string
                  query_operator?: 'AND' | 'OR'
                }[]
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v1/accounts/:account_id/contacts/:id/contact_inboxes': {
      $post:
        | {
            input: { param: { account_id: unknown; id: unknown } } & {
              json: { inbox_id: number; source_id?: string }
            }
            output: ContactInboxes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & {
              json: { inbox_id: number; source_id?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & {
              json: { inbox_id: number; source_id?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/contacts/:id/contactable_inboxes': {
      $get:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: ContactableInboxesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/data_exports': {
      $post:
        | {
            input: { param: { account_id: unknown } } & {
              json: {
                column_names?: string[]
                payload?: {
                  attribute_key: string
                  attribute_model?: string | null
                  filter_operator: string
                  query_operator?: string | null
                  custom_attribute_type?: string | null
                  values: (string | number | boolean)[]
                  timezone?: string
                }[]
                label?: string
                scope_name?: string
              }
            }
            output: {
              id: number
              name: string
              data_type: 'contacts'
              status: 'pending' | 'processing' | 'completed' | 'failed'
              export_options: { [key: string]: unknown }
              processed_records: number
              total_records?: number | null
              error_message?: string | null
              initiated_by?: { id?: number; name?: string; email?: string } | null
              created_at?: string
              updated_at?: string
              started_at?: string | null
              completed_at?: string | null
              artifacts_expired_at?: string | null
              stalled?: boolean
              downloadable: boolean
              can_rerun?: boolean
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: {
                column_names?: string[]
                payload?: {
                  attribute_key: string
                  attribute_model?: string | null
                  filter_operator: string
                  query_operator?: string | null
                  custom_attribute_type?: string | null
                  values: (string | number | boolean)[]
                  timezone?: string
                }[]
                label?: string
                scope_name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: {
                column_names?: string[]
                payload?: {
                  attribute_key: string
                  attribute_model?: string | null
                  filter_operator: string
                  query_operator?: string | null
                  custom_attribute_type?: string | null
                  values: (string | number | boolean)[]
                  timezone?: string
                }[]
                label?: string
                scope_name?: string
              }
            }
            output: { message: string }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/actions/contact_merge': {
      $post:
        | {
            input: { param: { account_id: unknown } } & {
              json: { base_contact_id: number; mergee_contact_id: number }
            }
            output: ContactBase
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { base_contact_id: number; mergee_contact_id: number }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { base_contact_id: number; mergee_contact_id: number }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { base_contact_id: number; mergee_contact_id: number }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/automation_rules': {
      $get:
        | {
            input: { param: { account_id: unknown } } & { query: { page?: unknown } }
            output: AutomationRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { query: { page?: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: AutomationRuleCreateUpdatePayload }
            output: AutomationRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: AutomationRuleCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v1/accounts/:account_id/automation_rules/:id': {
      $get:
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: AutomationRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { id: unknown; account_id: unknown } } & {
              json: AutomationRuleCreateUpdatePayload
            }
            output: AutomationRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; account_id: unknown } } & {
              json: AutomationRuleCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown; account_id: unknown } } & {
              json: AutomationRuleCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/portals': {
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: PortalCreateUpdatePayload }
            output: Portal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: PortalCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: Portal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v1/accounts/:account_id/portals/:portal_slug': {
      $get:
        | {
            input: { param: { account_id: unknown; portal_slug: string } }
            output: PortalItem
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; portal_slug: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; portal_slug: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { account_id: unknown; portal_slug: string } } & {
              json: PortalCreateUpdatePayload
            }
            output: PortalSingle
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; portal_slug: string } } & {
              json: PortalCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; portal_slug: string } } & {
              json: PortalCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/portals/:portal_slug/categories': {
      $post:
        | {
            input: { param: { account_id: unknown; portal_slug: string } } & {
              json: CategoryCreateUpdatePayload
            }
            output: Category
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; portal_slug: string } } & {
              json: CategoryCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v1/accounts/:account_id/portals/:portal_slug/articles': {
      $post:
        | {
            input: { param: { account_id: unknown; portal_slug: string } } & {
              json: ArticleCreateUpdatePayload
            }
            output: Article
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; portal_slug: string } } & {
              json: ArticleCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/meta': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                status?: 'all' | 'open' | 'resolved' | 'pending' | 'snoozed'
                q?: string
                inbox_id?: unknown
                team_id?: unknown
                labels?: unknown
              }
            }
            output: {
              meta?: {
                mine_count?: number
                unassigned_count?: number
                assigned_count?: number
                all_count?: number
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                status?: 'all' | 'open' | 'resolved' | 'pending' | 'snoozed'
                q?: string
                inbox_id?: unknown
                team_id?: unknown
                labels?: unknown
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                assignee_type?: 'me' | 'unassigned' | 'all' | 'assigned'
                status?: 'all' | 'open' | 'resolved' | 'pending' | 'snoozed'
                sort_by?:
                  | 'last_activity_at_asc'
                  | 'last_activity_at_desc'
                  | 'last_message_at_desc'
                  | 'last_message_at_asc'
                  | 'created_at_asc'
                  | 'created_at_desc'
                  | 'priority_asc'
                  | 'priority_desc'
                  | 'waiting_since_asc'
                  | 'waiting_since_desc'
                  | 'priority_desc_created_at_asc'
                  | 'unread'
                q?: string
                inbox_id?: unknown
                team_id?: unknown
                labels?: unknown
                page?: unknown
              }
            }
            output: ConversationList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                assignee_type?: 'me' | 'unassigned' | 'all' | 'assigned'
                status?: 'all' | 'open' | 'resolved' | 'pending' | 'snoozed'
                sort_by?:
                  | 'last_activity_at_asc'
                  | 'last_activity_at_desc'
                  | 'last_message_at_desc'
                  | 'last_message_at_asc'
                  | 'created_at_asc'
                  | 'created_at_desc'
                  | 'priority_asc'
                  | 'priority_desc'
                  | 'waiting_since_asc'
                  | 'waiting_since_desc'
                  | 'priority_desc_created_at_asc'
                  | 'unread'
                q?: string
                inbox_id?: unknown
                team_id?: unknown
                labels?: unknown
                page?: unknown
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: ConversationCreatePayload }
            output: { id?: number; account_id?: number; inbox_id?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: ConversationCreatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/filter': {
      $post:
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                page?: unknown
                sort_by?:
                  | 'last_activity_at_asc'
                  | 'last_activity_at_desc'
                  | 'last_message_at_desc'
                  | 'last_message_at_asc'
                  | 'created_at_asc'
                  | 'created_at_desc'
                  | 'priority_asc'
                  | 'priority_desc'
                  | 'waiting_since_asc'
                  | 'waiting_since_desc'
                  | 'priority_desc_created_at_asc'
                  | 'unread'
              }
            } & {
              json: {
                payload?: {
                  attribute_key?: string
                  filter_operator?: 'equal_to' | 'not_equal_to' | 'contains' | 'does_not_contain'
                  values?: string[]
                  timezone?: string
                  query_operator?: 'AND' | 'OR'
                }[]
              }
            }
            output: ConversationList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                page?: unknown
                sort_by?:
                  | 'last_activity_at_asc'
                  | 'last_activity_at_desc'
                  | 'last_message_at_desc'
                  | 'last_message_at_asc'
                  | 'created_at_asc'
                  | 'created_at_desc'
                  | 'priority_asc'
                  | 'priority_desc'
                  | 'waiting_since_asc'
                  | 'waiting_since_desc'
                  | 'priority_desc_created_at_asc'
                  | 'unread'
              }
            } & {
              json: {
                payload?: {
                  attribute_key?: string
                  filter_operator?: 'equal_to' | 'not_equal_to' | 'contains' | 'does_not_contain'
                  values?: string[]
                  timezone?: string
                  query_operator?: 'AND' | 'OR'
                }[]
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id': {
      $get:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: ConversationShow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: {
                priority?: 'urgent' | 'high' | 'medium' | 'low' | null
                sla_policy_id?: number
              }
            }
            output: Conversation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: {
                priority?: 'urgent' | 'high' | 'medium' | 'low' | null
                sla_policy_id?: number
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: {
                priority?: 'urgent' | 'high' | 'medium' | 'low' | null
                sla_policy_id?: number
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: {
                priority?: 'urgent' | 'high' | 'medium' | 'low' | null
                sla_policy_id?: number
              }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_status': {
      $post:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { status: 'open' | 'resolved' | 'pending' | 'snoozed'; snoozed_until?: number }
            }
            output: {
              meta?: { [key: string]: unknown }
              payload?: {
                success?: boolean
                current_status?: 'open' | 'resolved' | 'pending' | 'snoozed'
                conversation_id?: number
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { status: 'open' | 'resolved' | 'pending' | 'snoozed'; snoozed_until?: number }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { status: 'open' | 'resolved' | 'pending' | 'snoozed'; snoozed_until?: number }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_priority': {
      $post:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { priority?: 'urgent' | 'high' | 'medium' | 'low' | null }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { priority?: 'urgent' | 'high' | 'medium' | 'low' | null }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { priority?: 'urgent' | 'high' | 'medium' | 'low' | null }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { priority?: 'urgent' | 'high' | 'medium' | 'low' | null }
            }
            output: { error: string }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/toggle_typing_status': {
      $post:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { typing_status: 'on' | 'off'; is_private?: boolean }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { typing_status: 'on' | 'off'; is_private?: boolean }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { typing_status: 'on' | 'off'; is_private?: boolean }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/update_last_seen': {
      $post:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: ConversationShow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/custom_attributes': {
      $post:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { custom_attributes: { [key: string]: unknown }; merge?: boolean }
            }
            output: { custom_attributes?: { [key: string]: unknown } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { custom_attributes: { [key: string]: unknown }; merge?: boolean }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { custom_attributes: { [key: string]: unknown }; merge?: boolean }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/destroy_custom_attributes': {
      $post:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { custom_attributes: string[] }
            }
            output: { custom_attributes?: { [key: string]: unknown } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { custom_attributes: string[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { custom_attributes: string[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/assignments': {
      $post:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { assignee_id?: number; team_id?: number }
            }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { assignee_id?: number; team_id?: number }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { assignee_id?: number; team_id?: number }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/labels': {
      $get:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: ConversationLabels
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { labels: string[] }
            }
            output: ConversationLabels
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { labels: string[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: { labels: string[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/reporting_events': {
      $get:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: ReportingEvent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/branded_email_layout': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: BrandedEmailLayout
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $patch:
        | {
            input: { param: { account_id: unknown } } & { json: AccountBrandedEmailLayoutPayload }
            output: BrandedEmailLayout
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: AccountBrandedEmailLayoutPayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown } } & { json: AccountBrandedEmailLayoutPayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/inboxes': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: { payload?: Inbox[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: InboxCreatePayload }
            output: Inbox
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: InboxCreatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & { json: InboxCreatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/inboxes/:id': {
      $get:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: Inbox
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: InboxUpdatePayload }
            output: Inbox
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: InboxUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: InboxUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/inboxes/:id/message_templates': {
      $get:
        | {
            input: { param: { account_id: unknown; id: unknown } } & { query: { name?: string } }
            output: {
              payload?: { [key: string]: unknown }[]
              meta?: { last_sync_attempt_at?: string | null }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { query: { name?: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { query: { name?: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { query: { name?: string } }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/inboxes/:id/agent_bot': {
      $get:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: AgentBot
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/inboxes/:id/set_agent_bot': {
      $post:
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: { agent_bot: number } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: { agent_bot: number } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: { agent_bot: number } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/inbox_members/:inbox_id': {
      $get:
        | {
            input: { param: { inbox_id: unknown; account_id: unknown } }
            output: { payload?: Agent[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { inbox_id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { inbox_id: unknown; account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/inbox_members': {
      $post:
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: number; user_ids: number[] }
            }
            output: { payload?: Agent[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: number; user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: number; user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: number; user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: string; user_ids: number[] }
            }
            output: { payload?: Agent[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: string; user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: string; user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: string; user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: string; user_ids: number[] }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: string; user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: string; user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: unknown } } & {
              json: { inbox_id: string; user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/labels': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: { payload?: Label[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: LabelCreateUpdatePayload }
            output: Label
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: LabelCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/api/v1/accounts/:account_id/labels/:id': {
      $get:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: Label
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { account_id: unknown; id: unknown } } & {
              json: LabelCreateUpdatePayload
            }
            output: Label
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & {
              json: LabelCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $delete:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages': {
      $get:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              query: { after?: unknown; before?: unknown }
            }
            output: {
              meta?: {
                labels?: string[]
                additional_attributes?: { [key: string]: unknown }
                contact?: Contact
                assignee?: Agent
                agent_last_seen_at?: string | null
                assignee_last_seen_at?: string | null
              }
              payload?: Message[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              query: { after?: unknown; before?: unknown }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              query: { after?: unknown; before?: unknown }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: ConversationMessageCreatePayload
            } & {
              form: {
                content?: string
                message_type?: 'outgoing' | 'incoming'
                private?: boolean
                content_type?:
                  | 'text'
                  | 'input_email'
                  | 'cards'
                  | 'input_select'
                  | 'form'
                  | 'article'
                content_attributes?: { [key: string]: unknown }
                'attachments[]'?: File[]
              }
            }
            output: GenericId & Message
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: ConversationMessageCreatePayload
            } & {
              form: {
                content?: string
                message_type?: 'outgoing' | 'incoming'
                private?: boolean
                content_type?:
                  | 'text'
                  | 'input_email'
                  | 'cards'
                  | 'input_select'
                  | 'form'
                  | 'article'
                content_attributes?: { [key: string]: unknown }
                'attachments[]'?: File[]
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown } } & {
              json: ConversationMessageCreatePayload
            } & {
              form: {
                content?: string
                message_type?: 'outgoing' | 'incoming'
                private?: boolean
                content_type?:
                  | 'text'
                  | 'input_email'
                  | 'cards'
                  | 'input_select'
                  | 'form'
                  | 'article'
                content_attributes?: { [key: string]: unknown }
                'attachments[]'?: File[]
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/conversations/:conversation_id/messages/:message_id': {
      $patch:
        | {
            input: {
              param: { account_id: unknown; conversation_id: unknown; message_id: unknown }
            } & {
              json: { status: 'sent' | 'delivered' | 'read' | 'failed'; external_error?: string }
            }
            output: GenericId & Message
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { account_id: unknown; conversation_id: unknown; message_id: unknown }
            } & {
              json: { status: 'sent' | 'delivered' | 'read' | 'failed'; external_error?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { account_id: unknown; conversation_id: unknown; message_id: unknown }
            } & {
              json: { status: 'sent' | 'delivered' | 'read' | 'failed'; external_error?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { account_id: unknown; conversation_id: unknown; message_id: unknown }
            } & {
              json: { status: 'sent' | 'delivered' | 'read' | 'failed'; external_error?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { account_id: unknown; conversation_id: unknown; message_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown; message_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; conversation_id: unknown; message_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/integrations/apps': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: { payload?: IntegrationsApp[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/integrations/hooks': {
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: IntegrationsHookCreatePayload }
            output: IntegrationsHook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: IntegrationsHookCreatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/api/v1/accounts/:account_id/integrations/hooks/:hook_id': {
      $patch:
        | {
            input: { param: { account_id: unknown; hook_id: unknown } } & {
              json: IntegrationsHookUpdatePayload
            }
            output: IntegrationsHook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; hook_id: unknown } } & {
              json: IntegrationsHookUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $delete:
        | {
            input: { param: { account_id: unknown; hook_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; hook_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; hook_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/profile': {
      $get:
        | { input: {}; output: User; outputFormat: 'json'; status: 200 }
        | { input: {}; output: BadRequestError; outputFormat: 'json'; status: 401 }
      $put:
        | {
            input: {
              json: {
                profile: {
                  name?: string
                  email?: string
                  display_name?: string
                  message_signature?: string
                  phone_number?: string
                  current_password?: string
                  password?: string
                  password_confirmation?: string
                  ui_settings?: { [key: string]: unknown }
                }
              }
            } & {
              form: {
                profile: {
                  name?: string
                  email?: string
                  display_name?: string
                  message_signature?: string
                  phone_number?: string
                  current_password?: string
                  password?: string
                  password_confirmation?: string
                  avatar?: File
                  ui_settings?: { [key: string]: unknown }
                }
              }
            }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                profile: {
                  name?: string
                  email?: string
                  display_name?: string
                  message_signature?: string
                  phone_number?: string
                  current_password?: string
                  password?: string
                  password_confirmation?: string
                  ui_settings?: { [key: string]: unknown }
                }
              }
            } & {
              form: {
                profile: {
                  name?: string
                  email?: string
                  display_name?: string
                  message_signature?: string
                  phone_number?: string
                  current_password?: string
                  password?: string
                  password_confirmation?: string
                  avatar?: File
                  ui_settings?: { [key: string]: unknown }
                }
              }
            }
            output: {}
            outputFormat: string
            status: 401
          }
    }
  } & {
    '/api/v1/accounts/:account_id/teams': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: Team[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: TeamCreateUpdatePayload }
            output: Team
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: TeamCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/api/v1/accounts/:account_id/teams/:team_id': {
      $get:
        | {
            input: { param: { account_id: unknown; team_id: unknown } }
            output: Team
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: TeamCreateUpdatePayload
            }
            output: Team
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: TeamCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $delete:
        | {
            input: { param: { account_id: unknown; team_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/teams/:team_id/team_members': {
      $get:
        | {
            input: { param: { account_id: unknown; team_id: unknown } }
            output: Agent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: Agent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: Agent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { account_id: unknown; team_id: unknown } } & {
              json: { user_ids: number[] }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/custom_filters': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: { filter_type?: 'conversation' | 'contact' | 'report' }
            }
            output: CustomFilter[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { filter_type?: 'conversation' | 'contact' | 'report' }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & {
              query: { filter_type?: 'conversation' | 'contact' | 'report' }
            } & { json: CustomFilterCreateUpdatePayload }
            output: CustomFilter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { filter_type?: 'conversation' | 'contact' | 'report' }
            } & { json: CustomFilterCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/api/v1/accounts/:account_id/custom_filters/:custom_filter_id': {
      $get:
        | {
            input: { param: { account_id: unknown; custom_filter_id: unknown } }
            output: CustomFilter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; custom_filter_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; custom_filter_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { account_id: unknown; custom_filter_id: unknown } } & {
              json: CustomFilterCreateUpdatePayload
            }
            output: CustomFilter
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; custom_filter_id: unknown } } & {
              json: CustomFilterCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $delete:
        | {
            input: { param: { account_id: unknown; custom_filter_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; custom_filter_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; custom_filter_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/webhooks': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: Webhook[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: WebhookCreateUpdatePayload }
            output: Webhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: WebhookCreateUpdatePayload }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/api/v1/accounts/:account_id/webhooks/:webhook_id': {
      $patch:
        | {
            input: { param: { account_id: unknown; webhook_id: unknown } } & {
              json: WebhookCreateUpdatePayload
            }
            output: Webhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; webhook_id: unknown } } & {
              json: WebhookCreateUpdatePayload
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 401
          }
      $delete:
        | {
            input: { param: { account_id: unknown; webhook_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; webhook_id: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { account_id: unknown; webhook_id: unknown } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v1/accounts/:account_id/reporting_events': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                page?: unknown
                since?: string
                until?: string
                inbox_id?: unknown
                user_id?: unknown
                name?: string
              }
            }
            output: ReportingEventsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                page?: unknown
                since?: string
                until?: string
                inbox_id?: unknown
                user_id?: unknown
                name?: string
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v2/accounts/:account_id/reports': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                metric:
                  | 'conversations_count'
                  | 'incoming_messages_count'
                  | 'outgoing_messages_count'
                  | 'avg_first_response_time'
                  | 'avg_resolution_time'
                  | 'resolutions_count'
                type: 'account' | 'agent' | 'inbox' | 'label' | 'team'
                id?: string
                since?: string
                until?: string
              }
            }
            output: { value?: string; timestamp?: number }[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                metric:
                  | 'conversations_count'
                  | 'incoming_messages_count'
                  | 'outgoing_messages_count'
                  | 'avg_first_response_time'
                  | 'avg_resolution_time'
                  | 'resolutions_count'
                type: 'account' | 'agent' | 'inbox' | 'label' | 'team'
                id?: string
                since?: string
                until?: string
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                metric:
                  | 'conversations_count'
                  | 'incoming_messages_count'
                  | 'outgoing_messages_count'
                  | 'avg_first_response_time'
                  | 'avg_resolution_time'
                  | 'resolutions_count'
                type: 'account' | 'agent' | 'inbox' | 'label' | 'team'
                id?: string
                since?: string
                until?: string
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/accounts/:account_id/reports/summary': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                type: 'account' | 'agent' | 'inbox' | 'label' | 'team'
                id?: string
                since?: string
                until?: string
              }
            }
            output: AccountSummary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                type: 'account' | 'agent' | 'inbox' | 'label' | 'team'
                id?: string
                since?: string
                until?: string
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                type: 'account' | 'agent' | 'inbox' | 'label' | 'team'
                id?: string
                since?: string
                until?: string
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/accounts/:account_id/reports/conversations': {
      $get:
        | {
            input: { param: { account_id: unknown } } & { query: { type: 'account' } }
            output: { open?: number; unattended?: number; unassigned?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { query: { type: 'account' } }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & { query: { type: 'account' } }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/accounts/:account_id/reports/conversations/': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: { type: 'agent'; user_id?: string }
            }
            output: AgentConversationMetrics[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { type: 'agent'; user_id?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { type: 'agent'; user_id?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v2/accounts/:account_id/summary_reports/channel': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string }
            }
            output: ChannelSummary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v2/accounts/:account_id/summary_reports/inbox': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string; business_hours?: string }
            }
            output: InboxSummary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string; business_hours?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v2/accounts/:account_id/summary_reports/agent': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string; business_hours?: string }
            }
            output: AgentSummary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string; business_hours?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v2/accounts/:account_id/summary_reports/team': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string; business_hours?: string }
            }
            output: TeamSummary
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string; business_hours?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v2/accounts/:account_id/reports/first_response_time_distribution': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string }
            }
            output: FirstResponseTimeDistribution
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v2/accounts/:account_id/reports/inbox_label_matrix': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string; inbox_ids?: unknown; label_ids?: unknown }
            }
            output: InboxLabelMatrix
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { since?: string; until?: string; inbox_ids?: unknown; label_ids?: unknown }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/api/v2/accounts/:account_id/reports/outgoing_messages_count': {
      $get:
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                group_by: 'agent' | 'team' | 'inbox' | 'label'
                since?: string
                until?: string
              }
            }
            output: OutgoingMessagesCount
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: {
                group_by: 'agent' | 'team' | 'inbox' | 'label'
                since?: string
                until?: string
              }
            }
            output: BadRequestError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/accounts/:account_id/conversations/:conversation_id/messages': {
      $get: {
        input: { param: { account_id: unknown; conversation_id: unknown } }
        output: ConversationMessages
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v1/accounts/:account_id/campaigns': {
      $get:
        | {
            input: { param: { account_id: unknown } }
            output: Campaign[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
      $post:
        | {
            input: { param: { account_id: unknown } } & { json: CampaignCreatePayload }
            output: Campaign
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown } } & { json: CampaignCreatePayload }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: unknown } } & { json: CampaignCreatePayload }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: unknown } } & { json: CampaignCreatePayload }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/api/v1/accounts/:account_id/campaigns/:id': {
      $get:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: Campaign
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
      $patch:
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: CampaignUpdatePayload }
            output: Campaign
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: CampaignUpdatePayload }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: CampaignUpdatePayload }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { account_id: unknown; id: unknown } } & { json: CampaignUpdatePayload }
            output: {}
            outputFormat: string
            status: 422
          }
      $delete:
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { account_id: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  },
  '/'
>
export default routes
