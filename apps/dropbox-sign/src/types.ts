type AccountApiKeySummaryResponse = {
  api_key_id: string
  account_id: string
  name: string | null
  is_primary: boolean
  last_used_at: number | null
  created_at: number
  updated_at: number
}
type WarningResponse = { warning_msg: string; warning_name: string }
type AccountApiKeyListResponse = {
  api_keys: AccountApiKeySummaryResponse[]
  warnings?: WarningResponse[]
}
type ErrorResponseError = { error_msg: string; error_path?: string; error_name: string }
type ErrorResponse = { error: ErrorResponseError }
type AccountApiKeyCreateRequest = { name: string }
type AccountApiKeyResponse = {
  api_key_id: string
  account_id: string
  name: string
  secret: string
  is_primary: boolean
  last_used_at?: number | null
  created_at: number
  updated_at: number
}
type AccountApiKeyCreateResponse = { api_key: AccountApiKeyResponse; warnings?: WarningResponse[] }
type AccountApiKeyGetResponse = {
  api_key: AccountApiKeySummaryResponse
  warnings?: WarningResponse[]
}
type AccountApiKeyUpdateRequest = { name?: string | null; is_primary?: boolean | null }
type AccountCreateRequest = {
  client_id?: string
  client_secret?: string
  email_address: string
  locale?: string
}
type AccountResponseQuotas = {
  api_signature_requests_left?: number | null
  documents_left?: number | null
  templates_total?: number | null
  templates_left?: number | null
  sms_verifications_left?: number | null
  num_fax_pages_left?: number | null
}
type AccountResponseUsage = { fax_pages_sent?: number | null }
type AccountResponseSettings = {
  signer_access_codes?: boolean
  sms_delivery?: boolean
  sms_authentication?: boolean
}
type AccountResponse = {
  account_id?: string
  email_address?: string
  is_locked?: boolean
  is_paid_hs?: boolean
  is_paid_hf?: boolean
  quotas?: AccountResponseQuotas
  callback_url?: string | null
  role_code?: string | null
  team_id?: string | null
  locale?: string | null
  usage?: AccountResponseUsage
  settings?: AccountResponseSettings
}
type OAuthTokenResponse = {
  access_token?: string
  token_type?: string
  refresh_token?: string
  expires_in?: number
  state?: string | null
}
type AccountCreateResponse = {
  account: AccountResponse
  oauth_data?: OAuthTokenResponse
  warnings?: WarningResponse[]
}
type AccountGetResponse = { account: AccountResponse; warnings?: WarningResponse[] }
type AccountUpdateRequest = { account_id?: string | null; callback_url?: string; locale?: string }
type TeamSettingLock = 'organization_admins' | 'team_admins' | 'members'
type SettingLockResponse = { mode: TeamSettingLock; source: 'team' | 'parent_team' | 'default' }
type SettingResponse = {
  value: any | null
  is_inherited: boolean
  source: 'account' | 'team' | 'parent_team' | 'default'
  type: 'boolean' | 'integer' | 'string' | 'array'
  writable: boolean
  lock: SettingLockResponse
}
type AccountSettingsResponseSettings = {
  company: SettingResponse
  custom_signing_redirect_enabled: SettingResponse
  custom_signing_redirect_url: SettingResponse
  custom_tagline: SettingResponse
  date_format: SettingResponse
  is_signature_reminders_enabled: SettingResponse
  request_email_from: SettingResponse
  request_email_signature: SettingResponse
  required_signature_types: SettingResponse
  should_enable_tamper_proof: SettingResponse
  should_include_distinct_pdfs: SettingResponse
  should_offer_signer_access_code: SettingResponse
  should_offer_signer_sms_authentication: SettingResponse
  should_remove_document_id: SettingResponse
  is_notify_on_sign_enabled: SettingResponse
  is_notify_on_view_enabled: SettingResponse
  should_autocomplete: SettingResponse
  should_include_requested_pdfs: SettingResponse
  should_include_requested_pdfs_for_others: SettingResponse
  should_include_sent_doc_pdfs: SettingResponse
  should_include_sent_doc_pdfs_for_others: SettingResponse
  should_send_daily_summary: SettingResponse
  should_send_embedded_signature_conf_emails: SettingResponse
  should_send_ordered_sr_email: SettingResponse
  should_send_outbound_conf_emails: SettingResponse
  template_link_signature_emails_enabled: SettingResponse
}
type AccountSettingsResponse = {
  account_id: string
  settings: AccountSettingsResponseSettings
  warnings?: WarningResponse[]
}
type DateFormat = 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY/MM/DD'
type RequiredSignatureType = 'draw' | 'phone' | 'type' | 'upload'
type AccountSettingsUpdateRequest = {
  set?: {
    company?: string
    custom_signing_redirect_enabled?: boolean
    custom_signing_redirect_url?: string
    custom_tagline?: string
    date_format?: DateFormat
    is_signature_reminders_enabled?: boolean
    request_email_from?: string
    request_email_signature?: string
    required_signature_types?: RequiredSignatureType[]
    should_enable_tamper_proof?: boolean
    should_include_distinct_pdfs?: boolean
    should_offer_signer_access_code?: boolean
    should_offer_signer_sms_authentication?: boolean
    should_remove_document_id?: boolean
    is_notify_on_sign_enabled?: boolean
    is_notify_on_view_enabled?: boolean
    should_autocomplete?: boolean
    should_include_requested_pdfs?: boolean
    should_include_requested_pdfs_for_others?: boolean
    should_include_sent_doc_pdfs?: boolean
    should_include_sent_doc_pdfs_for_others?: boolean
    should_send_daily_summary?: boolean
    should_send_embedded_signature_conf_emails?: boolean
    should_send_ordered_sr_email?: boolean
    should_send_outbound_conf_emails?: boolean
    template_link_signature_emails_enabled?: boolean
  }
  unset?: (
    | 'company'
    | 'custom_signing_redirect_enabled'
    | 'custom_signing_redirect_url'
    | 'custom_tagline'
    | 'date_format'
    | 'is_signature_reminders_enabled'
    | 'request_email_from'
    | 'request_email_signature'
    | 'required_signature_types'
    | 'should_enable_tamper_proof'
    | 'should_include_distinct_pdfs'
    | 'should_offer_signer_access_code'
    | 'should_offer_signer_sms_authentication'
    | 'should_remove_document_id'
    | 'is_notify_on_sign_enabled'
    | 'is_notify_on_view_enabled'
    | 'should_autocomplete'
    | 'should_include_requested_pdfs'
    | 'should_include_requested_pdfs_for_others'
    | 'should_include_sent_doc_pdfs'
    | 'should_include_sent_doc_pdfs_for_others'
    | 'should_send_daily_summary'
    | 'should_send_embedded_signature_conf_emails'
    | 'should_send_ordered_sr_email'
    | 'should_send_outbound_conf_emails'
    | 'template_link_signature_emails_enabled'
  )[]
}
type AccountVerifyRequest = { email_address: string }
type AccountVerifyResponseAccount = { email_address?: string }
type AccountVerifyResponse = {
  account?: AccountVerifyResponseAccount
  warnings?: WarningResponse[]
}
type SubOAuth = {
  callback_url?: string
  scopes?: (
    | 'request_signature'
    | 'basic_account_info'
    | 'account_access'
    | 'signature_request_access'
    | 'template_access'
    | 'team_access'
    | 'api_app_access'
    | ''
  )[]
}
type SubOptions = { can_insert_everywhere?: boolean }
type SubWhiteLabelingOptions = {
  header_background_color?: string
  legal_version?: 'terms1' | 'terms2'
  link_color?: string
  page_background_color?: string
  primary_button_color?: string
  primary_button_color_hover?: string
  primary_button_text_color?: string
  primary_button_text_color_hover?: string
  secondary_button_color?: string
  secondary_button_color_hover?: string
  secondary_button_text_color?: string
  secondary_button_text_color_hover?: string
  text_color1?: string
  text_color2?: string
  reset_to_default?: boolean
}
type ApiAppCreateRequest = {
  callback_url?: string
  custom_logo_file?: File
  domains: string[]
  name: string
  oauth?: SubOAuth
  options?: SubOptions
  white_labeling_options?: SubWhiteLabelingOptions
}
type ApiAppResponseOAuth = {
  callback_url?: string
  secret?: string | null
  scopes?: string[]
  charges_users?: boolean
} | null
type ApiAppResponseOptions = { can_insert_everywhere?: boolean } | null
type ApiAppResponseOwnerAccount = { account_id?: string; email_address?: string }
type ApiAppResponseWhiteLabelingOptions = {
  header_background_color?: string
  legal_version?: string
  link_color?: string
  page_background_color?: string
  primary_button_color?: string
  primary_button_color_hover?: string
  primary_button_text_color?: string
  primary_button_text_color_hover?: string
  secondary_button_color?: string
  secondary_button_color_hover?: string
  secondary_button_text_color?: string
  secondary_button_text_color_hover?: string
  text_color1?: string
  text_color2?: string
} | null
type ApiAppResponse = {
  callback_url?: string | null
  client_id?: string
  created_at?: number
  domains?: string[]
  name?: string
  is_approved?: boolean
  oauth?: ApiAppResponseOAuth
  options?: ApiAppResponseOptions
  owner_account?: ApiAppResponseOwnerAccount
  white_labeling_options?: ApiAppResponseWhiteLabelingOptions
}
type ApiAppGetResponse = { api_app: ApiAppResponse; warnings?: WarningResponse[] }
type ApiAppUpdateRequest = {
  callback_url?: string
  custom_logo_file?: File
  domains?: string[]
  name?: string
  oauth?: SubOAuth
  options?: SubOptions
  white_labeling_options?: SubWhiteLabelingOptions
}
type ListInfoResponse = {
  num_pages?: number
  num_results?: number | null
  page?: number
  page_size?: number
}
type ApiAppListResponse = {
  api_apps: ApiAppResponse[]
  list_info: ListInfoResponse
  warnings?: WarningResponse[]
}
type BulkSendJobResponse = {
  bulk_send_job_id?: string | null
  total?: number
  is_creator?: boolean
  created_at?: number
}
type SignatureRequestResponseCustomFieldBase = {
  type: string
  name: string
  required?: boolean
  api_id?: string
  editor?: string | null
}
type SignatureRequestResponseAttachment = {
  id: string
  signer: string
  name: string
  required: boolean
  instructions?: string | null
  uploaded_at?: number | null
}
type SignatureRequestResponseDataBase = {
  api_id?: string
  signature_id?: string
  name?: string
  required?: boolean
  type?: string
}
type SignatureRequestResponseSignatures = {
  signature_id?: string
  signer_group_guid?: string | null
  signer_email_address?: string
  signer_name?: string | null
  signer_role?: string | null
  order?: number | null
  status_code?: string
  decline_reason?: string | null
  signed_at?: number | null
  last_viewed_at?: number | null
  last_reminded_at?: number | null
  has_pin?: boolean
  has_sms_auth?: boolean | null
  has_sms_delivery?: boolean | null
  sms_phone_number?: string | null
  reassigned_by?: string | null
  reassignment_reason?: string | null
  reassigned_from?: string | null
  error?: string | null
}
type SignatureRequestResponse = {
  test_mode?: boolean
  signature_request_id?: string
  requester_email_address?: string | null
  title?: string
  original_title?: string
  subject?: string | null
  message?: string | null
  metadata?: { [key: string]: any }
  created_at?: number
  expires_at?: number | null
  is_complete?: boolean
  is_declined?: boolean
  has_error?: boolean
  files_url?: string
  signing_url?: string | null
  details_url?: string
  cc_email_addresses?: string[]
  signing_redirect_url?: string | null
  final_copy_uri?: string | null
  template_ids?: string[] | null
  custom_fields?: SignatureRequestResponseCustomFieldBase[] | null
  attachments?: SignatureRequestResponseAttachment[] | null
  response_data?: SignatureRequestResponseDataBase[] | null
  signatures?: SignatureRequestResponseSignatures[]
  bulk_send_job_id?: string | null
}
type BulkSendJobGetResponseSignatureRequests = SignatureRequestResponse & {
  bulk_send_job_id?: string
  metadata?: { [key: string]: any }
}
type BulkSendJobGetResponse = {
  bulk_send_job: BulkSendJobResponse
  list_info: ListInfoResponse
  signature_requests: BulkSendJobGetResponseSignatureRequests[]
  warnings?: WarningResponse[]
}
type BulkSendJobListResponse = {
  bulk_send_jobs: BulkSendJobResponse[]
  list_info: ListInfoResponse
  warnings?: WarningResponse[]
}
type DocumentFieldDetectionRequest = {
  file?: File
  file_url?: string
  detection_mode: string | string
  page_range?: string
}
type SubFormFieldsPerDocumentBase = {
  document_index: number
  api_id: string
  height: number
  name?: string
  page?: number | null
  required: boolean
  signer: string
  type: string
  width: number
  x: number
  y: number
}
type SubFormFieldGroup = { group_id: string; group_label: string; requirement: string }
type DocumentFieldDetectionResponseDetectionResult = {
  document_hash: string
  detection_mode: string | string
  page_count: number
  pages_analyzed: string
  detected_at: bigint
  form_fields_per_document: SubFormFieldsPerDocumentBase[]
  form_field_groups: SubFormFieldGroup[]
  warnings: WarningResponse[]
  errors: ErrorResponseError[]
  suggestions: string[]
}
type DocumentFieldDetectionResponse = {
  detection_result: DocumentFieldDetectionResponseDetectionResult
  warnings?: WarningResponse[]
}
type SubEditorOptions = { allow_edit_signers?: boolean; allow_edit_documents?: boolean }
type SubMergeField = { name: string; type: 'text' | 'checkbox' }
type EmbeddedEditUrlRequest = {
  allow_edit_ccs?: boolean
  cc_roles?: string[]
  editor_options?: SubEditorOptions
  force_signer_roles?: boolean
  force_subject_message?: boolean
  merge_fields?: SubMergeField[]
  preview_only?: boolean
  show_preview?: boolean
  show_progress_stepper?: boolean
  test_mode?: boolean
}
type EmbeddedEditUrlResponseEmbedded = { edit_url?: string; expires_at?: number }
type EmbeddedEditUrlResponse = {
  embedded: EmbeddedEditUrlResponseEmbedded
  warnings?: WarningResponse[]
}
type EmbeddedSignUrlResponseEmbedded = { sign_url?: string; expires_at?: number }
type EmbeddedSignUrlResponse = {
  embedded: EmbeddedSignUrlResponseEmbedded
  warnings?: WarningResponse[]
}
type FaxResponseTransmission = {
  recipient: string
  status_code:
    | 'success'
    | 'transmitting'
    | 'error_could_not_fax'
    | 'error_unknown'
    | 'error_busy'
    | 'error_no_answer'
    | 'error_disconnected'
    | 'error_bad_destination'
  sent_at?: number
}
type FaxResponse = {
  fax_id: string
  title: string
  original_title: string
  subject?: string | null
  message?: string | null
  metadata: { [key: string]: any }
  created_at: number
  sender: string
  files_url: string
  final_copy_uri?: string | null
  transmissions: FaxResponseTransmission[]
  test_mode: boolean
}
type FaxGetResponse = { fax: FaxResponse; warnings?: WarningResponse[] }
type FaxLineAddUserRequest = { number: string; account_id?: string; email_address?: string }
type FaxLineResponseFaxLine = {
  number?: string
  created_at?: number
  updated_at?: number
  accounts?: AccountResponse[]
}
type FaxLineResponse = { fax_line: FaxLineResponseFaxLine; warnings?: WarningResponse }
type FaxLineAreaCodeGetResponse = { area_codes: number[] }
type FaxLineCreateRequest = {
  area_code: number
  country: 'CA' | 'US' | 'UK'
  city?: string
  account_id?: string
}
type FaxLineDeleteRequest = { number: string }
type FaxLineListResponse = {
  list_info: ListInfoResponse
  fax_lines: FaxLineResponseFaxLine[]
  warnings?: WarningResponse
}
type FaxLineRemoveUserRequest = { number: string; account_id?: string; email_address?: string }
type FaxListResponse = { faxes: FaxResponse[]; list_info: ListInfoResponse }
type FaxSendRequest = {
  recipient: string
  sender?: string
  files?: File[]
  file_urls?: string[]
  test_mode?: boolean
  cover_page_to?: string
  cover_page_from?: string
  cover_page_message?: string
  title?: string
}
type OAuthTokenGenerateRequest = {
  client_id: string
  client_secret: string
  code: string
  grant_type: string
  state: string
}
type OAuthTokenRefreshRequest = {
  grant_type: string
  refresh_token: string
  client_id?: string
  client_secret?: string
}
type ReportCreateRequest = {
  end_date: string
  report_type: ('user_activity' | 'document_status' | 'sms_activity' | 'fax_usage')[]
  start_date: string
}
type ReportResponse = {
  success?: string
  start_date?: string
  end_date?: string
  report_type?: ('user_activity' | 'document_status' | 'sms_activity' | 'fax_usage')[]
}
type ReportCreateResponse = { report: ReportResponse; warnings?: WarningResponse[] }
type SubBulkSignerListCustomField = { name: string; value: string }
type SubSignatureRequestTemplateSigner = {
  role: string
  name: string
  email_address: string
  pin?: string
  sms_phone_number?: string
  sms_phone_number_type?: 'authentication' | 'delivery'
}
type SubBulkSignerList = {
  custom_fields?: SubBulkSignerListCustomField[]
  signers?: SubSignatureRequestTemplateSigner[]
  metadata?: { [key: string]: any }
}
type SubCC = { role: string; email_address: string }
type SubCustomField = { editor?: string; name: string; required?: boolean; value?: string }
type SignatureRequestBulkCreateEmbeddedWithTemplateRequest = {
  template_ids: string[]
  signer_file?: File
  signer_list?: SubBulkSignerList[]
  allow_decline?: boolean
  ccs?: SubCC[]
  client_id: string
  custom_fields?: SubCustomField[]
  message?: string
  metadata?: { [key: string]: any }
  signing_redirect_url?: string
  subject?: string
  test_mode?: boolean
  title?: string
  expires_at?: number | null
}
type BulkSendJobSendResponse = { bulk_send_job: BulkSendJobResponse; warnings?: WarningResponse[] }
type SignatureRequestBulkSendWithTemplateRequest = {
  template_ids: string[]
  signer_file?: File
  signer_list?: SubBulkSignerList[]
  allow_decline?: boolean
  ccs?: SubCC[]
  client_id?: string
  custom_fields?: SubCustomField[]
  message?: string
  metadata?: { [key: string]: any }
  signing_redirect_url?: string
  subject?: string
  test_mode?: boolean
  title?: string
  expires_at?: number | null
}
type SubSignatureRequestSigner = {
  name: string
  email_address: string
  order?: number | null
  pin?: string
  sms_phone_number?: string
  sms_phone_number_type?: 'authentication' | 'delivery'
}
type SubSignatureRequestGroupedSigners = {
  group: string
  order?: number | null
  signers: SubSignatureRequestSigner[]
}
type SubAttachment = {
  instructions?: string
  name: string
  required?: boolean
  signer_index: number
}
type SubFieldOptions = {
  date_format:
    | 'MM / DD / YYYY'
    | 'MM - DD - YYYY'
    | 'DD / MM / YYYY'
    | 'DD - MM - YYYY'
    | 'YYYY / MM / DD'
    | 'YYYY - MM - DD'
}
type SubFormFieldRuleTrigger = {
  id: string
  operator: 'any' | 'is' | 'match' | 'none' | 'not'
  value?: string
  values?: string[]
}
type SubFormFieldRuleAction = {
  field_id?: string
  group_id?: string
  hidden: boolean
  type: 'change-field-visibility' | 'change-group-visibility'
}
type SubFormFieldRule = {
  id: string
  trigger_operator: string
  triggers: SubFormFieldRuleTrigger[]
  actions: SubFormFieldRuleAction[]
}
type SubSigningOptions = {
  default_type: 'draw' | 'phone' | 'type' | 'upload'
  draw?: boolean
  phone?: boolean
  type?: boolean
  upload?: boolean
  force_advanced_signature_details?: boolean
}
type SignatureRequestCreateEmbeddedRequest = {
  files?: File[]
  file_urls?: string[]
  signers?: SubSignatureRequestSigner[]
  grouped_signers?: SubSignatureRequestGroupedSigners[]
  allow_decline?: boolean
  allow_reassign?: boolean
  attachments?: SubAttachment[]
  cc_email_addresses?: string[]
  client_id: string
  custom_fields?: SubCustomField[]
  field_options?: SubFieldOptions
  form_field_groups?: SubFormFieldGroup[]
  form_field_rules?: SubFormFieldRule[]
  form_fields_per_document?: SubFormFieldsPerDocumentBase[]
  hide_text_tags?: boolean
  message?: string
  metadata?: { [key: string]: any }
  signing_options?: SubSigningOptions
  subject?: string
  test_mode?: boolean
  title?: string
  use_text_tags?: boolean
  ignore_text_tags_extraction_errors?: boolean
  populate_auto_fill_fields?: boolean
  expires_at?: number | null
}
type SignatureRequestGetResponse = {
  signature_request: SignatureRequestResponse
  warnings?: WarningResponse[]
}
type SignatureRequestCreateEmbeddedWithTemplateRequest = {
  template_ids: string[]
  allow_decline?: boolean
  ccs?: SubCC[]
  client_id: string
  custom_fields?: SubCustomField[]
  files?: File[]
  file_urls?: string[]
  message?: string
  metadata?: { [key: string]: any }
  signers: SubSignatureRequestTemplateSigner[]
  signing_options?: SubSigningOptions
  subject?: string
  test_mode?: boolean
  title?: string
  populate_auto_fill_fields?: boolean
  expires_at?: number | null
}
type SignatureRequestEditRequest = {
  files?: File[]
  file_urls?: string[]
  signers?: SubSignatureRequestSigner[]
  grouped_signers?: SubSignatureRequestGroupedSigners[]
  allow_decline?: boolean
  allow_reassign?: boolean
  attachments?: SubAttachment[]
  cc_email_addresses?: string[]
  client_id?: string
  custom_fields?: SubCustomField[]
  field_options?: SubFieldOptions
  form_field_groups?: SubFormFieldGroup[]
  form_field_rules?: SubFormFieldRule[]
  form_fields_per_document?: SubFormFieldsPerDocumentBase[]
  hide_text_tags?: boolean
  is_eid?: boolean
  message?: string
  metadata?: { [key: string]: any }
  signing_options?: SubSigningOptions
  signing_redirect_url?: string
  subject?: string
  test_mode?: boolean
  title?: string
  use_text_tags?: boolean
  ignore_text_tags_extraction_errors?: boolean
  expires_at?: number | null
}
type SignatureRequestEditEmbeddedRequest = {
  files?: File[]
  file_urls?: string[]
  signers?: SubSignatureRequestSigner[]
  grouped_signers?: SubSignatureRequestGroupedSigners[]
  allow_decline?: boolean
  allow_reassign?: boolean
  attachments?: SubAttachment[]
  cc_email_addresses?: string[]
  client_id: string
  custom_fields?: SubCustomField[]
  field_options?: SubFieldOptions
  form_field_groups?: SubFormFieldGroup[]
  form_field_rules?: SubFormFieldRule[]
  form_fields_per_document?: SubFormFieldsPerDocumentBase[]
  hide_text_tags?: boolean
  message?: string
  metadata?: { [key: string]: any }
  signing_options?: SubSigningOptions
  subject?: string
  test_mode?: boolean
  title?: string
  use_text_tags?: boolean
  ignore_text_tags_extraction_errors?: boolean
  populate_auto_fill_fields?: boolean
  expires_at?: number | null
}
type SignatureRequestEditEmbeddedWithTemplateRequest = {
  template_ids: string[]
  allow_decline?: boolean
  ccs?: SubCC[]
  client_id: string
  custom_fields?: SubCustomField[]
  files?: File[]
  file_urls?: string[]
  message?: string
  metadata?: { [key: string]: any }
  signers: SubSignatureRequestTemplateSigner[]
  signing_options?: SubSigningOptions
  subject?: string
  test_mode?: boolean
  title?: string
  populate_auto_fill_fields?: boolean
}
type SignatureRequestEditWithTemplateRequest = {
  template_ids: string[]
  allow_decline?: boolean
  ccs?: SubCC[]
  client_id?: string
  custom_fields?: SubCustomField[]
  files?: File[]
  file_urls?: string[]
  is_eid?: boolean
  message?: string
  metadata?: { [key: string]: any }
  signers: SubSignatureRequestTemplateSigner[]
  signing_options?: SubSigningOptions
  signing_redirect_url?: string
  subject?: string
  test_mode?: boolean
  title?: string
}
type FileResponseDataUri = { data_uri: string }
type FileResponse = { file_url: string; expires_at: number }
type SignatureRequestListResponse = {
  signature_requests: SignatureRequestResponse[]
  list_info: ListInfoResponse
  warnings?: WarningResponse[]
}
type SignatureRequestRemindRequest = { email_address: string; name?: string }
type SignatureRequestSendRequest = {
  files?: File[]
  file_urls?: string[]
  signers?: SubSignatureRequestSigner[]
  grouped_signers?: SubSignatureRequestGroupedSigners[]
  allow_decline?: boolean
  allow_reassign?: boolean
  attachments?: SubAttachment[]
  cc_email_addresses?: string[]
  client_id?: string
  custom_fields?: SubCustomField[]
  field_options?: SubFieldOptions
  form_field_groups?: SubFormFieldGroup[]
  form_field_rules?: SubFormFieldRule[]
  form_fields_per_document?: SubFormFieldsPerDocumentBase[]
  hide_text_tags?: boolean
  is_eid?: boolean
  message?: string
  metadata?: { [key: string]: any }
  signing_options?: SubSigningOptions
  signing_redirect_url?: string
  subject?: string
  test_mode?: boolean
  title?: string
  use_text_tags?: boolean
  ignore_text_tags_extraction_errors?: boolean
  expires_at?: number | null
}
type SignatureRequestSendWithTemplateRequest = {
  template_ids: string[]
  allow_decline?: boolean
  ccs?: SubCC[]
  client_id?: string
  custom_fields?: SubCustomField[]
  files?: File[]
  file_urls?: string[]
  is_eid?: boolean
  message?: string
  metadata?: { [key: string]: any }
  signers: SubSignatureRequestTemplateSigner[]
  signing_options?: SubSigningOptions
  signing_redirect_url?: string
  subject?: string
  test_mode?: boolean
  title?: string
  expires_at?: number | null
}
type SignatureRequestUpdateRequest = {
  email_address?: string
  name?: string
  signature_id: string
  expires_at?: number | null
}
type TeamAddMemberRequest = {
  account_id?: string
  email_address?: string
  role?: 'Member' | 'Developer' | 'Team Manager' | 'Admin'
}
type TeamResponse = {
  name?: string
  accounts?: AccountResponse[]
  invited_accounts?: AccountResponse[]
  invited_emails?: string[]
  team_id?: string
  parent_team_id?: string | null
}
type TeamGetResponse = { team: TeamResponse; warnings?: WarningResponse[] }
type TeamCreateRequest = { name?: string; parent_team_id?: string }
type TeamUpdateRequest = { name?: string }
type TeamParentResponse = { team_id?: string; name?: string } | null
type TeamInfoResponse = {
  team_id?: string
  team_parent?: TeamParentResponse
  name?: string
  num_members?: number
  num_sub_teams?: number
}
type TeamGetInfoResponse = { team: TeamInfoResponse; warnings?: WarningResponse[] }
type TeamInviteResponse = {
  email_address?: string
  team_id?: string
  role?: string
  sent_at?: number
  redeemed_at?: number
  expires_at?: number
}
type TeamInvitesResponse = { team_invites: TeamInviteResponse[]; warnings?: WarningResponse[] }
type TeamMemberResponse = { account_id?: string; email_address?: string; role?: string }
type TeamMembersResponse = {
  team_members: TeamMemberResponse[]
  list_info: ListInfoResponse
  warnings?: WarningResponse[]
}
type TeamRemoveMemberRequest = {
  account_id?: string
  email_address?: string
  new_owner_email_address?: string
  new_team_id?: string
  new_role?: 'Member' | 'Developer' | 'Team Manager' | 'Admin'
}
type TeamSettingsResponseSettings = {
  company: SettingResponse
  custom_signing_redirect_enabled: SettingResponse
  custom_signing_redirect_url: SettingResponse
  custom_tagline: SettingResponse
  date_format: SettingResponse
  is_signature_reminders_enabled: SettingResponse
  request_email_from: SettingResponse
  request_email_signature: SettingResponse
  required_signature_types: SettingResponse
  should_enable_tamper_proof: SettingResponse
  should_include_distinct_pdfs: SettingResponse
  should_offer_signer_access_code: SettingResponse
  should_offer_signer_sms_authentication: SettingResponse
  should_remove_document_id: SettingResponse
  data_residency: SettingResponse
  allow_team_delete_document_for_everyone: SettingResponse
  allow_team_download_csv: SettingResponse
  lock_team_template_creation: SettingResponse
  lock_team_template_gallery: SettingResponse
  self_sign_message: SettingResponse
  self_sign_title: SettingResponse
  signature_request_message: SettingResponse
  signature_request_title: SettingResponse
  multifactor_auth_app: SettingResponse
  multifactor_auth_sms: SettingResponse
  qualified_esignature_enabled: SettingResponse
  sms_signature_delivery: SettingResponse
  nom151_enabled: SettingResponse
  should_enable_in_person_signing: SettingResponse
  everyone_has_signed_email: SettingResponse
  timezone: SettingResponse
  notify_cc_recipients_setting: SettingResponse
}
type TeamSettingsResponse = {
  team_id: string
  settings: TeamSettingsResponseSettings
  warnings?: WarningResponse[]
}
type DataResidency = 'us' | 'eu' | 'au' | 'jp' | 'uk' | 'ca'
type NotifyCCRecipientEvent = 'send' | 'complete' | 'view' | 'decline' | 'delegate'
type TeamSettingsUpdateRequest = {
  set?: {
    company?: string
    custom_signing_redirect_enabled?: boolean
    custom_signing_redirect_url?: string
    custom_tagline?: string
    date_format?: DateFormat
    is_signature_reminders_enabled?: boolean
    request_email_from?: string
    request_email_signature?: string
    required_signature_types?: RequiredSignatureType[]
    should_enable_tamper_proof?: boolean
    should_include_distinct_pdfs?: boolean
    should_offer_signer_access_code?: boolean
    should_offer_signer_sms_authentication?: boolean
    should_remove_document_id?: boolean
    data_residency?: DataResidency
    allow_team_delete_document_for_everyone?: boolean
    allow_team_download_csv?: boolean
    lock_team_template_creation?: boolean
    lock_team_template_gallery?: boolean
    self_sign_message?: string
    self_sign_title?: string
    signature_request_message?: string
    signature_request_title?: string
    multifactor_auth_app?: boolean
    multifactor_auth_sms?: boolean
    qualified_esignature_enabled?: boolean
    sms_signature_delivery?: boolean
    nom151_enabled?: boolean
    should_enable_in_person_signing?: boolean
    everyone_has_signed_email?: string
    timezone?: string
    notify_cc_recipients_setting?: NotifyCCRecipientEvent[]
  }
  lock?: {
    company?: TeamSettingLock
    custom_signing_redirect_enabled?: TeamSettingLock
    custom_signing_redirect_url?: TeamSettingLock
    custom_tagline?: TeamSettingLock
    date_format?: TeamSettingLock
    is_signature_reminders_enabled?: TeamSettingLock
    request_email_from?: TeamSettingLock
    request_email_signature?: TeamSettingLock
    required_signature_types?: TeamSettingLock
    should_enable_tamper_proof?: TeamSettingLock
    should_include_distinct_pdfs?: TeamSettingLock
    should_offer_signer_access_code?: TeamSettingLock
    should_offer_signer_sms_authentication?: TeamSettingLock
    should_remove_document_id?: TeamSettingLock
    data_residency?: TeamSettingLock
    allow_team_delete_document_for_everyone?: TeamSettingLock
    allow_team_download_csv?: TeamSettingLock
    lock_team_template_creation?: TeamSettingLock
    lock_team_template_gallery?: TeamSettingLock
    self_sign_message?: TeamSettingLock
    self_sign_title?: TeamSettingLock
    signature_request_message?: TeamSettingLock
    signature_request_title?: TeamSettingLock
    multifactor_auth_app?: TeamSettingLock
    multifactor_auth_sms?: TeamSettingLock
    qualified_esignature_enabled?: TeamSettingLock
    sms_signature_delivery?: TeamSettingLock
    nom151_enabled?: TeamSettingLock
    should_enable_in_person_signing?: TeamSettingLock
    everyone_has_signed_email?: TeamSettingLock
    timezone?: TeamSettingLock
    notify_cc_recipients_setting?: TeamSettingLock
  }
  unset?: (
    | 'company'
    | 'custom_signing_redirect_enabled'
    | 'custom_signing_redirect_url'
    | 'custom_tagline'
    | 'date_format'
    | 'is_signature_reminders_enabled'
    | 'request_email_from'
    | 'request_email_signature'
    | 'required_signature_types'
    | 'should_enable_tamper_proof'
    | 'should_include_distinct_pdfs'
    | 'should_offer_signer_access_code'
    | 'should_offer_signer_sms_authentication'
    | 'should_remove_document_id'
    | 'data_residency'
    | 'allow_team_delete_document_for_everyone'
    | 'allow_team_download_csv'
    | 'lock_team_template_creation'
    | 'lock_team_template_gallery'
    | 'self_sign_message'
    | 'self_sign_title'
    | 'signature_request_message'
    | 'signature_request_title'
    | 'multifactor_auth_app'
    | 'multifactor_auth_sms'
    | 'qualified_esignature_enabled'
    | 'sms_signature_delivery'
    | 'nom151_enabled'
    | 'should_enable_in_person_signing'
    | 'everyone_has_signed_email'
    | 'timezone'
    | 'notify_cc_recipients_setting'
  )[]
}
type SubTeamResponse = { team_id?: string; name?: string }
type TeamSubTeamsResponse = {
  sub_teams: SubTeamResponse[]
  list_info: ListInfoResponse
  warnings?: WarningResponse[]
}
type TemplateAddUserRequest = {
  account_id?: string
  email_address?: string
  skip_notification?: boolean
}
type TemplateResponseSignerRole = { name?: string; order?: number }
type TemplateResponseCCRole = { name?: string }
type TemplateResponseDocumentFieldGroupRule = { requirement?: string; groupLabel?: string }
type TemplateResponseDocumentFieldGroup = {
  name?: string
  rule?: TemplateResponseDocumentFieldGroupRule
}
type TemplateResponseDocumentFormFieldBase = {
  api_id?: string
  name?: string
  type: string
  signer?: string
  x?: number
  y?: number
  width?: number
  height?: number
  required?: boolean
}
type TemplateResponseDocumentCustomFieldBase = {
  api_id?: string
  name?: string
  type: string
  signer?: string | null
  x?: number
  y?: number
  width?: number
  height?: number
  required?: boolean
  group?: string | null
}
type TemplateResponseDocumentStaticFieldBase = {
  api_id?: string
  name?: string
  type: string
  signer?: string
  x?: number
  y?: number
  width?: number
  height?: number
  required?: boolean
  group?: string | null
}
type TemplateResponseDocument = {
  name?: string
  index?: number
  field_groups?: TemplateResponseDocumentFieldGroup[]
  form_fields?: TemplateResponseDocumentFormFieldBase[]
  custom_fields?: TemplateResponseDocumentCustomFieldBase[]
  static_fields?: TemplateResponseDocumentStaticFieldBase[]
}
type TemplateResponseAccountQuota = {
  templates_left?: number
  api_signature_requests_left?: number
  documents_left?: number
  sms_verifications_left?: number
}
type TemplateResponseAccount = {
  account_id?: string
  email_address?: string
  is_locked?: boolean
  is_paid_hs?: boolean
  is_paid_hf?: boolean
  quotas?: TemplateResponseAccountQuota
}
type TemplateResponse = {
  template_id?: string
  title?: string
  message?: string
  updated_at?: number
  is_embedded?: boolean | null
  is_creator?: boolean
  can_edit?: boolean
  is_locked?: boolean
  metadata?: { [key: string]: any }
  signer_roles?: TemplateResponseSignerRole[]
  cc_roles?: TemplateResponseCCRole[]
  documents?: TemplateResponseDocument[]
  custom_fields?: TemplateResponseDocumentCustomFieldBase[] | null
  named_form_fields?: TemplateResponseDocumentFormFieldBase[] | null
  accounts?: TemplateResponseAccount[]
  attachments?: SignatureRequestResponseAttachment[]
}
type TemplateGetResponse = { template: TemplateResponse; warnings?: WarningResponse[] }
type SubTemplateRole = { name?: string; order?: number | null }
type TemplateCreateRequest = {
  files?: File[]
  file_urls?: string[]
  allow_reassign?: boolean
  attachments?: SubAttachment[]
  cc_roles?: string[]
  client_id?: string
  field_options?: SubFieldOptions
  form_field_groups?: SubFormFieldGroup[]
  form_field_rules?: SubFormFieldRule[]
  form_fields_per_document: SubFormFieldsPerDocumentBase[]
  merge_fields?: SubMergeField[]
  message?: string
  metadata?: { [key: string]: any }
  signer_roles: SubTemplateRole[]
  subject?: string
  test_mode?: boolean
  title?: string
  use_preexisting_fields?: boolean
  ignore_text_tags_extraction_errors?: boolean
}
type TemplateCreateResponseTemplate = { template_id?: string }
type TemplateCreateResponse = {
  template: TemplateCreateResponseTemplate
  warnings?: WarningResponse[]
}
type TemplateCreateEmbeddedDraftRequest = {
  files?: File[]
  file_urls?: string[]
  allow_ccs?: boolean
  allow_reassign?: boolean
  attachments?: SubAttachment[]
  cc_roles?: string[]
  client_id: string
  editor_options?: SubEditorOptions
  field_options?: SubFieldOptions
  force_signer_roles?: boolean
  force_subject_message?: boolean
  form_field_groups?: SubFormFieldGroup[]
  form_field_rules?: SubFormFieldRule[]
  form_fields_per_document?: SubFormFieldsPerDocumentBase[]
  merge_fields?: SubMergeField[]
  message?: string
  metadata?: { [key: string]: any }
  show_preview?: boolean
  show_progress_stepper?: boolean
  signer_roles?: SubTemplateRole[]
  skip_me_now?: boolean
  subject?: string
  test_mode?: boolean
  title?: string
  use_preexisting_fields?: boolean
  ignore_text_tags_extraction_errors?: boolean
}
type TemplateCreateEmbeddedDraftResponseTemplate = {
  template_id?: string
  edit_url?: string
  expires_at?: number
  warnings?: WarningResponse[]
}
type TemplateCreateEmbeddedDraftResponse = {
  template: TemplateCreateEmbeddedDraftResponseTemplate
  warnings?: WarningResponse[]
}
type TemplateListResponse = {
  templates: TemplateResponse[]
  list_info: ListInfoResponse
  warnings?: WarningResponse[]
}
type TemplateRemoveUserRequest = { account_id?: string; email_address?: string }
type TemplateUpdateFilesRequest = {
  client_id?: string
  files?: File[]
  file_urls?: string[]
  message?: string
  subject?: string
  test_mode?: boolean
}
type TemplateUpdateFilesResponseTemplate = { template_id?: string; warnings?: WarningResponse[] }
type TemplateUpdateFilesResponse = { template: TemplateUpdateFilesResponseTemplate }
type SubUnclaimedDraftSigner = { email_address: string; name: string; order?: number | null }
type UnclaimedDraftCreateRequest = {
  files?: File[]
  file_urls?: string[]
  allow_decline?: boolean
  attachments?: SubAttachment[]
  cc_email_addresses?: string[]
  client_id?: string
  custom_fields?: SubCustomField[]
  field_options?: SubFieldOptions
  form_field_groups?: SubFormFieldGroup[]
  form_field_rules?: SubFormFieldRule[]
  form_fields_per_document?: SubFormFieldsPerDocumentBase[]
  hide_text_tags?: boolean
  message?: string
  metadata?: { [key: string]: any }
  show_progress_stepper?: boolean
  signers?: SubUnclaimedDraftSigner[]
  signing_options?: SubSigningOptions
  signing_redirect_url?: string
  subject?: string
  test_mode?: boolean
  type: 'send_document' | 'request_signature'
  use_preexisting_fields?: boolean
  use_text_tags?: boolean
  ignore_text_tags_extraction_errors?: boolean
  expires_at?: number | null
}
type UnclaimedDraftResponse = {
  signature_request_id?: string | null
  claim_url?: string
  signing_redirect_url?: string | null
  requesting_redirect_url?: string | null
  expires_at?: number | null
  test_mode?: boolean
}
type UnclaimedDraftCreateResponse = {
  unclaimed_draft: UnclaimedDraftResponse
  warnings?: WarningResponse[]
}
type UnclaimedDraftCreateEmbeddedRequest = {
  files?: File[]
  file_urls?: string[]
  allow_ccs?: boolean
  allow_decline?: boolean
  allow_reassign?: boolean
  attachments?: SubAttachment[]
  cc_email_addresses?: string[]
  client_id: string
  custom_fields?: SubCustomField[]
  editor_options?: SubEditorOptions
  field_options?: SubFieldOptions
  force_signer_page?: boolean
  force_subject_message?: boolean
  form_field_groups?: SubFormFieldGroup[]
  form_field_rules?: SubFormFieldRule[]
  form_fields_per_document?: SubFormFieldsPerDocumentBase[]
  hide_text_tags?: boolean
  hold_request?: boolean
  is_for_embedded_signing?: boolean
  message?: string
  metadata?: { [key: string]: any }
  requester_email_address: string
  requesting_redirect_url?: string
  show_preview?: boolean
  show_progress_stepper?: boolean
  signers?: SubUnclaimedDraftSigner[]
  signing_options?: SubSigningOptions
  signing_redirect_url?: string
  skip_me_now?: boolean
  subject?: string
  test_mode?: boolean
  type?: 'send_document' | 'request_signature'
  use_preexisting_fields?: boolean
  use_text_tags?: boolean
  ignore_text_tags_extraction_errors?: boolean
  populate_auto_fill_fields?: boolean
  expires_at?: number | null
}
type SubUnclaimedDraftTemplateSigner = { role: string; name: string; email_address: string }
type UnclaimedDraftCreateEmbeddedWithTemplateRequest = {
  allow_decline?: boolean
  allow_reassign?: boolean
  ccs?: SubCC[]
  client_id: string
  custom_fields?: SubCustomField[]
  editor_options?: SubEditorOptions
  field_options?: SubFieldOptions
  files?: File[]
  file_urls?: string[]
  force_signer_roles?: boolean
  force_subject_message?: boolean
  hold_request?: boolean
  is_for_embedded_signing?: boolean
  message?: string
  metadata?: { [key: string]: any }
  preview_only?: boolean
  requester_email_address: string
  requesting_redirect_url?: string
  show_preview?: boolean
  show_progress_stepper?: boolean
  signers?: SubUnclaimedDraftTemplateSigner[]
  signing_options?: SubSigningOptions
  signing_redirect_url?: string
  skip_me_now?: boolean
  subject?: string
  template_ids: string[]
  test_mode?: boolean
  title?: string
  populate_auto_fill_fields?: boolean
  allow_ccs?: boolean
}
type UnclaimedDraftEditAndResendRequest = {
  client_id: string
  editor_options?: SubEditorOptions
  is_for_embedded_signing?: boolean
  requester_email_address?: string
  requesting_redirect_url?: string
  show_progress_stepper?: boolean
  signing_redirect_url?: string
  test_mode?: boolean
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api_key': {
      $get:
        | {
            input: { query: { account_id?: string } }
            output: AccountApiKeyListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { account_id?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { query: { account_id?: string } } & { json: AccountApiKeyCreateRequest }
            output: AccountApiKeyCreateResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { account_id?: string } } & { json: AccountApiKeyCreateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api_key/:api_key_id': {
      $get:
        | {
            input: { param: { api_key_id: string } } & { query: { account_id?: string } }
            output: AccountApiKeyGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { api_key_id: string } } & { query: { account_id?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $put:
        | {
            input: { param: { api_key_id: string } } & { query: { account_id?: string } } & {
              json: AccountApiKeyUpdateRequest
            }
            output: AccountApiKeyGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { api_key_id: string } } & { query: { account_id?: string } } & {
              json: AccountApiKeyUpdateRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | {
            input: { param: { api_key_id: string } } & { query: { account_id?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { api_key_id: string } } & { query: { account_id?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/account/create': {
      $post:
        | {
            input: { json: AccountCreateRequest }
            output: AccountCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AccountCreateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/account': {
      $get:
        | {
            input: { query: { account_id?: string; email_address?: string } }
            output: AccountGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { account_id?: string; email_address?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $put:
        | {
            input: { json: AccountUpdateRequest }
            output: AccountGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AccountUpdateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/account/settings': {
      $get:
        | {
            input: { query: { account_id?: string } }
            output: AccountSettingsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { account_id?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { query: { account_id?: string } } & { json: AccountSettingsUpdateRequest }
            output: AccountSettingsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { account_id?: string } } & { json: AccountSettingsUpdateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/account/verify': {
      $post:
        | {
            input: { json: AccountVerifyRequest }
            output: AccountVerifyResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AccountVerifyRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api_app': {
      $post:
        | {
            input: { json: ApiAppCreateRequest } & { form: ApiAppCreateRequest }
            output: ApiAppGetResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ApiAppCreateRequest } & { form: ApiAppCreateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api_app/:client_id': {
      $get:
        | {
            input: { param: { client_id: string } }
            output: ApiAppGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { client_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $put:
        | {
            input: { param: { client_id: string } } & { json: ApiAppUpdateRequest } & {
              form: ApiAppUpdateRequest
            }
            output: ApiAppGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { client_id: string } } & { json: ApiAppUpdateRequest } & {
              form: ApiAppUpdateRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | { input: { param: { client_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { client_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/api_app/list': {
      $get:
        | {
            input: { query: { page?: unknown; page_size?: unknown } }
            output: ApiAppListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; page_size?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/bulk_send_job/:bulk_send_job_id': {
      $get:
        | {
            input: { param: { bulk_send_job_id: string } } & {
              query: { page?: unknown; page_size?: unknown }
            }
            output: BulkSendJobGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bulk_send_job_id: string } } & {
              query: { page?: unknown; page_size?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/bulk_send_job/list': {
      $get:
        | {
            input: { query: { page?: unknown; page_size?: unknown } }
            output: BulkSendJobListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; page_size?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/document/detect_fields': {
      $post:
        | {
            input: { json: DocumentFieldDetectionRequest } & { form: DocumentFieldDetectionRequest }
            output: DocumentFieldDetectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: DocumentFieldDetectionRequest } & { form: DocumentFieldDetectionRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/embedded/edit_url/:template_id': {
      $post:
        | {
            input: { param: { template_id: string } } & { json: EmbeddedEditUrlRequest }
            output: EmbeddedEditUrlResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & { json: EmbeddedEditUrlRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/embedded/sign_url/:signature_id': {
      $get:
        | {
            input: { param: { signature_id: string } }
            output: EmbeddedSignUrlResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/fax/:fax_id': {
      $get:
        | {
            input: { param: { fax_id: string } }
            output: FaxGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fax_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | { input: { param: { fax_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { fax_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/fax/files/:fax_id': {
      $get:
        | { input: { param: { fax_id: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { fax_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/fax_line/add_user': {
      $put:
        | {
            input: { json: FaxLineAddUserRequest }
            output: FaxLineResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: FaxLineAddUserRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/fax_line/area_codes': {
      $get:
        | {
            input: {
              query: {
                country: 'CA' | 'US' | 'UK'
                state?:
                  | 'AK'
                  | 'AL'
                  | 'AR'
                  | 'AZ'
                  | 'CA'
                  | 'CO'
                  | 'CT'
                  | 'DC'
                  | 'DE'
                  | 'FL'
                  | 'GA'
                  | 'HI'
                  | 'IA'
                  | 'ID'
                  | 'IL'
                  | 'IN'
                  | 'KS'
                  | 'KY'
                  | 'LA'
                  | 'MA'
                  | 'MD'
                  | 'ME'
                  | 'MI'
                  | 'MN'
                  | 'MO'
                  | 'MS'
                  | 'MT'
                  | 'NC'
                  | 'ND'
                  | 'NE'
                  | 'NH'
                  | 'NJ'
                  | 'NM'
                  | 'NV'
                  | 'NY'
                  | 'OH'
                  | 'OK'
                  | 'OR'
                  | 'PA'
                  | 'RI'
                  | 'SC'
                  | 'SD'
                  | 'TN'
                  | 'TX'
                  | 'UT'
                  | 'VA'
                  | 'VT'
                  | 'WA'
                  | 'WI'
                  | 'WV'
                  | 'WY'
                province?:
                  | 'AB'
                  | 'BC'
                  | 'MB'
                  | 'NB'
                  | 'NL'
                  | 'NT'
                  | 'NS'
                  | 'NU'
                  | 'ON'
                  | 'PE'
                  | 'QC'
                  | 'SK'
                  | 'YT'
                city?: string
              }
            }
            output: FaxLineAreaCodeGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                country: 'CA' | 'US' | 'UK'
                state?:
                  | 'AK'
                  | 'AL'
                  | 'AR'
                  | 'AZ'
                  | 'CA'
                  | 'CO'
                  | 'CT'
                  | 'DC'
                  | 'DE'
                  | 'FL'
                  | 'GA'
                  | 'HI'
                  | 'IA'
                  | 'ID'
                  | 'IL'
                  | 'IN'
                  | 'KS'
                  | 'KY'
                  | 'LA'
                  | 'MA'
                  | 'MD'
                  | 'ME'
                  | 'MI'
                  | 'MN'
                  | 'MO'
                  | 'MS'
                  | 'MT'
                  | 'NC'
                  | 'ND'
                  | 'NE'
                  | 'NH'
                  | 'NJ'
                  | 'NM'
                  | 'NV'
                  | 'NY'
                  | 'OH'
                  | 'OK'
                  | 'OR'
                  | 'PA'
                  | 'RI'
                  | 'SC'
                  | 'SD'
                  | 'TN'
                  | 'TX'
                  | 'UT'
                  | 'VA'
                  | 'VT'
                  | 'WA'
                  | 'WI'
                  | 'WV'
                  | 'WY'
                province?:
                  | 'AB'
                  | 'BC'
                  | 'MB'
                  | 'NB'
                  | 'NL'
                  | 'NT'
                  | 'NS'
                  | 'NU'
                  | 'ON'
                  | 'PE'
                  | 'QC'
                  | 'SK'
                  | 'YT'
                city?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/fax_line/create': {
      $post:
        | {
            input: { json: FaxLineCreateRequest }
            output: FaxLineResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: FaxLineCreateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/fax_line': {
      $get:
        | {
            input: { query: { number: string } }
            output: FaxLineResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { number: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $delete:
        | { input: { json: FaxLineDeleteRequest }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { json: FaxLineDeleteRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/fax_line/list': {
      $get:
        | {
            input: {
              query: {
                account_id?: string
                page?: unknown
                page_size?: unknown
                show_team_lines?: string
              }
            }
            output: FaxLineListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                account_id?: string
                page?: unknown
                page_size?: unknown
                show_team_lines?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/fax_line/remove_user': {
      $put:
        | {
            input: { json: FaxLineRemoveUserRequest }
            output: FaxLineResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: FaxLineRemoveUserRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/fax/list': {
      $get:
        | {
            input: { query: { page?: unknown; page_size?: unknown } }
            output: FaxListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; page_size?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/fax/send': {
      $post:
        | {
            input: { json: FaxSendRequest } & { form: FaxSendRequest }
            output: FaxGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: FaxSendRequest } & { form: FaxSendRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/oauth/token': {
      $post:
        | {
            input: { json: OAuthTokenGenerateRequest }
            output: OAuthTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: OAuthTokenGenerateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/oauth/token?refresh': {
      $post:
        | {
            input: { json: OAuthTokenRefreshRequest }
            output: OAuthTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: OAuthTokenRefreshRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/report/create': {
      $post:
        | {
            input: { json: ReportCreateRequest }
            output: ReportCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ReportCreateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/bulk_create_embedded_with_template': {
      $post:
        | {
            input: { json: SignatureRequestBulkCreateEmbeddedWithTemplateRequest } & {
              form: SignatureRequestBulkCreateEmbeddedWithTemplateRequest
            }
            output: BulkSendJobSendResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SignatureRequestBulkCreateEmbeddedWithTemplateRequest } & {
              form: SignatureRequestBulkCreateEmbeddedWithTemplateRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/bulk_send_with_template': {
      $post:
        | {
            input: { json: SignatureRequestBulkSendWithTemplateRequest } & {
              form: SignatureRequestBulkSendWithTemplateRequest
            }
            output: BulkSendJobSendResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SignatureRequestBulkSendWithTemplateRequest } & {
              form: SignatureRequestBulkSendWithTemplateRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/cancel/:signature_request_id': {
      $post:
        | {
            input: { param: { signature_request_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/create_embedded': {
      $post:
        | {
            input: { json: SignatureRequestCreateEmbeddedRequest } & {
              form: SignatureRequestCreateEmbeddedRequest
            }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SignatureRequestCreateEmbeddedRequest } & {
              form: SignatureRequestCreateEmbeddedRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/create_embedded_with_template': {
      $post:
        | {
            input: { json: SignatureRequestCreateEmbeddedWithTemplateRequest } & {
              form: SignatureRequestCreateEmbeddedWithTemplateRequest
            }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SignatureRequestCreateEmbeddedWithTemplateRequest } & {
              form: SignatureRequestCreateEmbeddedWithTemplateRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/edit/:signature_request_id': {
      $put:
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestEditRequest
            } & { form: SignatureRequestEditRequest }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestEditRequest
            } & { form: SignatureRequestEditRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/edit_embedded/:signature_request_id': {
      $put:
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestEditEmbeddedRequest
            } & { form: SignatureRequestEditEmbeddedRequest }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestEditEmbeddedRequest
            } & { form: SignatureRequestEditEmbeddedRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/edit_embedded_with_template/:signature_request_id': {
      $put:
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestEditEmbeddedWithTemplateRequest
            } & { form: SignatureRequestEditEmbeddedWithTemplateRequest }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestEditEmbeddedWithTemplateRequest
            } & { form: SignatureRequestEditEmbeddedWithTemplateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/edit_with_template/:signature_request_id': {
      $put:
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestEditWithTemplateRequest
            } & { form: SignatureRequestEditWithTemplateRequest }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestEditWithTemplateRequest
            } & { form: SignatureRequestEditWithTemplateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/files/:signature_request_id': {
      $get:
        | {
            input: { param: { signature_request_id: string } } & {
              query: { file_type?: 'pdf' | 'zip' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } } & {
              query: { file_type?: 'pdf' | 'zip' }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/files_as_data_uri/:signature_request_id': {
      $get:
        | {
            input: { param: { signature_request_id: string } }
            output: FileResponseDataUri
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/files_as_file_url/:signature_request_id': {
      $get:
        | {
            input: { param: { signature_request_id: string } } & {
              query: { force_download?: unknown }
            }
            output: FileResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } } & {
              query: { force_download?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/:signature_request_id': {
      $get:
        | {
            input: { param: { signature_request_id: string } }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/list': {
      $get:
        | {
            input: {
              query: { account_id?: string; page?: unknown; page_size?: unknown; query?: string }
            }
            output: SignatureRequestListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { account_id?: string; page?: unknown; page_size?: unknown; query?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/release_hold/:signature_request_id': {
      $post:
        | {
            input: { param: { signature_request_id: string } }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/remind/:signature_request_id': {
      $post:
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestRemindRequest
            }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestRemindRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/remove/:signature_request_id': {
      $post:
        | {
            input: { param: { signature_request_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/send': {
      $post:
        | {
            input: { json: SignatureRequestSendRequest } & { form: SignatureRequestSendRequest }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SignatureRequestSendRequest } & { form: SignatureRequestSendRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/send_with_template': {
      $post:
        | {
            input: { json: SignatureRequestSendWithTemplateRequest } & {
              form: SignatureRequestSendWithTemplateRequest
            }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SignatureRequestSendWithTemplateRequest } & {
              form: SignatureRequestSendWithTemplateRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/signature_request/update/:signature_request_id': {
      $post:
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestUpdateRequest
            }
            output: SignatureRequestGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } } & {
              json: SignatureRequestUpdateRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/team/add_member': {
      $put:
        | {
            input: { query: { team_id?: string } } & { json: TeamAddMemberRequest }
            output: TeamGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { team_id?: string } } & { json: TeamAddMemberRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/team/create': {
      $post:
        | {
            input: { json: TeamCreateRequest }
            output: TeamGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TeamCreateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/team/destroy': {
      $delete:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 400 }
    }
  } & {
    '/team': {
      $get:
        | { input: {}; output: TeamGetResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 400 }
      $put:
        | {
            input: { json: TeamUpdateRequest }
            output: TeamGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TeamUpdateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/team/info': {
      $get:
        | {
            input: { query: { team_id?: string } }
            output: TeamGetInfoResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { team_id?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/team/invites': {
      $get:
        | {
            input: { query: { email_address?: string } }
            output: TeamInvitesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { email_address?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/team/members/:team_id': {
      $get:
        | {
            input: { param: { team_id: string } } & {
              query: { page?: unknown; page_size?: unknown }
            }
            output: TeamMembersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string } } & {
              query: { page?: unknown; page_size?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/team/remove_member': {
      $post:
        | {
            input: { json: TeamRemoveMemberRequest }
            output: TeamGetResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: TeamRemoveMemberRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/team/settings': {
      $get:
        | {
            input: { query: { team_id?: string } }
            output: TeamSettingsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { team_id?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: { query: { team_id?: string } } & { json: TeamSettingsUpdateRequest }
            output: TeamSettingsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { team_id?: string } } & { json: TeamSettingsUpdateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/team/sub_teams/:team_id': {
      $get:
        | {
            input: { param: { team_id: string } } & {
              query: { page?: unknown; page_size?: unknown }
            }
            output: TeamSubTeamsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string } } & {
              query: { page?: unknown; page_size?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/add_user/:template_id': {
      $post:
        | {
            input: { param: { template_id: string } } & { json: TemplateAddUserRequest }
            output: TemplateGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & { json: TemplateAddUserRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/create': {
      $post:
        | {
            input: { json: TemplateCreateRequest } & { form: TemplateCreateRequest }
            output: TemplateCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TemplateCreateRequest } & { form: TemplateCreateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/create_embedded_draft': {
      $post:
        | {
            input: { json: TemplateCreateEmbeddedDraftRequest } & {
              form: TemplateCreateEmbeddedDraftRequest
            }
            output: TemplateCreateEmbeddedDraftResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TemplateCreateEmbeddedDraftRequest } & {
              form: TemplateCreateEmbeddedDraftRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/delete/:template_id': {
      $post:
        | {
            input: { param: { template_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { template_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/files/:template_id': {
      $get:
        | {
            input: { param: { template_id: string } } & { query: { file_type?: 'pdf' | 'zip' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { template_id: string } } & { query: { file_type?: 'pdf' | 'zip' } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/files_as_data_uri/:template_id': {
      $get:
        | {
            input: { param: { template_id: string } }
            output: FileResponseDataUri
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/files_as_file_url/:template_id': {
      $get:
        | {
            input: { param: { template_id: string } } & { query: { force_download?: unknown } }
            output: FileResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & { query: { force_download?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/:template_id': {
      $get:
        | {
            input: { param: { template_id: string } }
            output: TemplateGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/list': {
      $get:
        | {
            input: {
              query: { account_id?: string; page?: unknown; page_size?: unknown; query?: string }
            }
            output: TemplateListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { account_id?: string; page?: unknown; page_size?: unknown; query?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/remove_user/:template_id': {
      $post:
        | {
            input: { param: { template_id: string } } & { json: TemplateRemoveUserRequest }
            output: TemplateGetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & { json: TemplateRemoveUserRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/template/update_files/:template_id': {
      $post:
        | {
            input: { param: { template_id: string } } & { json: TemplateUpdateFilesRequest } & {
              form: TemplateUpdateFilesRequest
            }
            output: TemplateUpdateFilesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { template_id: string } } & { json: TemplateUpdateFilesRequest } & {
              form: TemplateUpdateFilesRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/unclaimed_draft/create': {
      $post:
        | {
            input: { json: UnclaimedDraftCreateRequest } & { form: UnclaimedDraftCreateRequest }
            output: UnclaimedDraftCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UnclaimedDraftCreateRequest } & { form: UnclaimedDraftCreateRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/unclaimed_draft/create_embedded': {
      $post:
        | {
            input: { json: UnclaimedDraftCreateEmbeddedRequest } & {
              form: UnclaimedDraftCreateEmbeddedRequest
            }
            output: UnclaimedDraftCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UnclaimedDraftCreateEmbeddedRequest } & {
              form: UnclaimedDraftCreateEmbeddedRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/unclaimed_draft/create_embedded_with_template': {
      $post:
        | {
            input: { json: UnclaimedDraftCreateEmbeddedWithTemplateRequest } & {
              form: UnclaimedDraftCreateEmbeddedWithTemplateRequest
            }
            output: UnclaimedDraftCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UnclaimedDraftCreateEmbeddedWithTemplateRequest } & {
              form: UnclaimedDraftCreateEmbeddedWithTemplateRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/unclaimed_draft/edit_and_resend/:signature_request_id': {
      $post:
        | {
            input: { param: { signature_request_id: string } } & {
              json: UnclaimedDraftEditAndResendRequest
            }
            output: UnclaimedDraftCreateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { signature_request_id: string } } & {
              json: UnclaimedDraftEditAndResendRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  },
  '/'
>
export default routes
