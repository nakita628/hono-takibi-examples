type UserCompact = { gid?: string; resource_type?: string; name?: string }
type AccessRequestTargetIdCompact = { gid?: string; resource_type?: string }
type AccessRequestResponse = {
  gid?: string
  resource_type?: string
  message?: string
  approval_status?: 'pending' | 'approved' | 'denied'
  requester?: UserCompact
  target?: AccessRequestTargetIdCompact
}
type Error = { message?: string; help?: string; phrase?: string }
type ErrorResponse = { errors?: Error[] }
type AccessRequestCreateRequest = { target: string; message?: string | null }
type EmptyResponse = { [key: string]: unknown }
type AgentCompact = {
  gid?: string
  resource_type?: string
  resource_subtype?: 'asana_teammate'
  name?: string
}
type NextPage = { offset?: string; path?: string; uri?: string } | null
type WorkspaceCompact = { gid?: string; resource_type?: string; name?: string }
type AgentResponse = AgentCompact & {
  description?: string | null
  behavior_guidance?: string | null
  workspace: WorkspaceCompact & { [key: string]: unknown }
  photo?: {
    image_21x21?: string
    image_27x27?: string
    image_36x36?: string
    image_60x60?: string
    image_128x128?: string
    image_1024x1024?: string
  } | null
}
type AiStudioRunCompact = { gid?: string; resource_type?: string }
type AiStudioRunResponse = AiStudioRunCompact & {
  rule?: { gid?: string; resource_type?: string; name?: string } | null
  automation?: { gid?: string; resource_type?: string; name?: string } | null
  rule_owner?: UserCompact & { email?: string }
  triggered_by?: UserCompact & { email?: string }
  triggering_container?: { gid?: string; resource_type?: 'project' | 'portfolio' } | null
  division?: { gid?: string; resource_type?: string; name?: string } | null
  run_started_at?: string | null
  run_completed_at?: string | null
  status?: 'success' | 'failed' | 'cancelled'
  model?: string
  credits_used?: number
  credit_source?: 'paid' | 'free'
}
type AiStudioSeatCompact = { gid?: string; resource_type?: string }
type AiStudioSeatResponse = AiStudioSeatCompact & {
  user?: UserCompact & { email?: string }
  license?: 'ai_studio_plus' | 'ai_studio_pro' | 'ai_studio_max'
  state?: 'active' | 'revoked' | 'expired'
  assigned_at?: string
  revoked_at?: string | null
  assigned_by?: UserCompact & ({ [key: string]: unknown } | null)
}
type AllocationBase = {
  gid?: string
  resource_type?: string
  start_date?: string
  end_date?: string
  effort?: { type?: 'hours' | 'percent'; value?: number } | null
}
type ProjectCompact = {
  gid?: string
  resource_type?: string
  name?: string
  resource_subtype?: 'default_project' | 'custom'
}
type AllocationResponse = AllocationBase & {
  assignee?: UserCompact & { name?: string }
  created_by?: UserCompact
  parent?: ProjectCompact
  resource_subtype?: string
}
type AllocationRequest = AllocationBase & { assignee?: string; parent?: string }
type AttachmentCompact = {
  gid?: string
  resource_type?: string
  name?: string
  resource_subtype?: string
}
type TaskCompact = {
  gid?: string
  resource_type?: string
  name?: string
  resource_subtype?: 'default_task' | 'milestone' | 'approval' | 'custom'
  created_by?: { gid?: string; resource_type?: string }
}
type AttachmentResponse = AttachmentCompact & {
  created_at?: string
  download_url?: string | null
  permanent_url?: string | null
  host?: string
  parent?: TaskCompact & ({ resource_subtype?: string | null } | null)
  size?: number
  view_url?: string | null
  connected_to_app?: boolean
}
type AttachmentRequest = {
  resource_subtype?: 'asana' | 'external'
  file?: File
  parent: string
  url?: string
  name?: string
  connect_to_app?: boolean
}
type AuditLogEventActor = {
  actor_type?:
    | 'user'
    | 'asana'
    | 'asana_support'
    | 'anonymous'
    | 'external_administrator'
    | 'data_retention_policy'
  gid?: string
  name?: string
  email?: string
}
type AuditLogEventResource = {
  resource_type?: string
  resource_subtype?: string
  gid?: string
  name?: string | null
  email?: string
}
type AuditLogEventDetails = {
  old_value?: string | null
  new_value?: string | null
  group?: { [key: string]: unknown }
  saml_response?: string | null
}
type AuditLogEventContext = {
  context_type?: 'web' | 'desktop' | 'mobile' | 'asana_support' | 'asana' | 'email' | 'api'
  api_authentication_method?: 'cookie' | 'oauth' | 'personal_access_token' | 'service_account'
  client_ip_address?: string
  user_agent?: string
  oauth_app_name?: string
  rule_name?: string
  on_behalf_of_user_id?: number
}
type AuditLogEvent = {
  gid?: string
  created_at?: string
  event_type?: string
  event_category?: string
  actor?: AuditLogEventActor
  resource?: AuditLogEventResource
  details?: AuditLogEventDetails
  context?: AuditLogEventContext
}
type BatchRequestAction = {
  relative_path: string
  method: 'get' | 'post' | 'put' | 'delete' | 'patch' | 'head'
  data?: { [key: string]: unknown }
  options?: { limit?: number; offset?: number; fields?: string[] }
}
type BatchRequest = { actions?: BatchRequestAction[] }
type BatchResponse = {
  status_code?: number
  headers?: { [key: string]: unknown }
  body?: { [key: string]: unknown }
}
type BudgetCompact = { gid?: string; resource_type?: string; budget_type?: 'cost' | 'time' }
type BudgetEstimateRequest = {
  billable_status_filter?: 'billable' | 'non_billable' | 'any'
  source?: 'none' | 'tasks' | 'capacity_plans'
  enabled?: boolean
}
type BudgetEstimateResponse = BudgetEstimateRequest & { units?: string; value?: number }
type BudgetActualRequest = { billable_status_filter?: 'billable' | 'non_billable' | 'any' }
type BudgetActualResponse = BudgetActualRequest & { value?: number; units?: string }
type BudgetTotalRequest = { enabled?: boolean; value?: number }
type BudgetTotalResponse = BudgetTotalRequest & { units?: string }
type BudgetResponse = BudgetCompact & {
  estimate?: BudgetEstimateResponse
  actual?: BudgetActualResponse
  total?: BudgetTotalResponse
  parent?: ProjectCompact & { [key: string]: unknown }
}
type BudgetRequest = BudgetCompact & {
  estimate?: BudgetEstimateRequest
  actual?: BudgetActualRequest
  total?: BudgetTotalRequest
  parent?: string
}
type CommandCodingAgentSessionCreateRequest = {
  target: string
  coding_agent: string
  repository_urls?: string[]
}
type CommandCodingAgentSessionCompact = {
  gid?: string
  resource_type?: string
  status?: 'launching' | 'active' | 'completed' | 'failed'
}
type CommandCodingAgentCompact = { gid?: string; resource_type?: string; name?: string }
type CommandTicketCompact = {
  gid?: string
  resource_type?: string
  name?: string
  short_id?: string | null
}
type CommandTodoCompact = { gid?: string; resource_type?: string; name?: string }
type CommandCodingAgentSessionResponse = CommandCodingAgentSessionCompact & {
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  coding_agent?: CommandCodingAgentCompact & { [key: string]: unknown }
  target?: CommandTicketCompact | CommandTodoCompact
  fail_reason?:
    | 'missing_api_key'
    | 'missing_teamspace'
    | 'missing_settings'
    | 'provider_error'
    | null
  external_url?: string | null
  created_by?: UserCompact & ({ [key: string]: unknown } | null)
  created_at?: string
}
type CommandLabelCreateRequest = {
  teamspace: string
  name: string
  color?:
    | 'none'
    | 'red'
    | 'orange'
    | 'yellow-orange'
    | 'yellow'
    | 'yellow-green'
    | 'green'
    | 'blue-green'
    | 'aqua'
    | 'blue'
    | 'indigo'
    | 'purple'
    | 'magenta'
    | 'hot-pink'
    | 'pink'
    | 'cool-gray'
}
type CommandLabelCompact = { gid?: string; resource_type?: string; name?: string; color?: string }
type CommandReleaseCompact = { gid?: string; resource_type?: string; name?: string }
type CommandReleaseCreateRequest = {
  workspace: string
  name: string
  description?: string
  html_description?: string
  owner?: string | null
  start_on?: string | null
  due_on?: string | null
  teamspaces?: string[]
}
type CommandTeamspaceCompact = {
  gid?: string
  resource_type?: string
  name?: string
  is_archived?: boolean
}
type CommandReleaseResponse = CommandReleaseCompact & {
  description?: string
  html_description?: string
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  owner?: UserCompact & ({ [key: string]: unknown } | null)
  start_on?: string | null
  due_on?: string | null
  is_completed?: boolean
  completed_at?: string | null
  status?:
    | 'on_track'
    | 'at_risk'
    | 'off_track'
    | 'on_hold'
    | 'not_started'
    | 'complete'
    | 'dropped'
    | null
  forecast?: string | null
  teamspaces?: CommandTeamspaceCompact[]
  created_at?: string
  modified_at?: string
  permalink_url?: string
}
type CommandReleaseUpdateRequest = {
  name?: string
  description?: string
  html_description?: string
  owner?: string | null
  start_on?: string | null
  due_on?: string | null
  is_completed?: boolean
}
type CommandReleaseTicketsRequest = { tickets: string[] }
type CommandReleaseTeamspacesRequest = { teamspaces: string[] }
type CommandTeamspaceCreateRequest = {
  workspace: string
  name: string
  description?: string
  html_description?: string
  ticket_prefix?: string
  cycle_length_weeks?: number
  cycle_start_on?: string
}
type CommandWorkStageCompact = {
  gid?: string
  resource_type?: string
  name?: string
  category?: 'unplanned' | 'not_started' | 'in_progress' | 'completed' | 'canceled'
}
type CommandTeamspaceResponse = CommandTeamspaceCompact & {
  description?: string
  html_description?: string
  ticket_prefix?: string | null
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  owner?: UserCompact & ({ [key: string]: unknown } | null)
  created_at?: string
  modified_at?: string
  permalink_url?: string
  cycle_length_weeks?: number
  cycle_start_on?: string
  current_cycle?: { start_on?: string; end_on?: string }
  work_stages?: CommandWorkStageCompact[]
  labels?: CommandLabelCompact[]
}
type CommandTeamspaceUpdateRequest = {
  name?: string
  description?: string
  html_description?: string
  ticket_prefix?: string
  cycle_length_weeks?: number
  cycle_start_on?: string
}
type CommandTicketCreateRequest = {
  silent?: boolean
  name: string
  teamspace?: string
  releases?: string[]
  description?: string
  html_description?: string
  type?: 'feature' | 'bug' | 'chore'
  size?: 's' | 'm' | 'l' | 'xl'
  work_stage?: string
  assignee?: string
  labels?: string[]
}
type CommandCodeChange = {
  gid?: string
  resource_type?: string
  provider?: 'github' | 'gitlab'
  number?: number
  title?: string
  url?: string
  state?: 'draft' | 'open' | 'queued' | 'merged' | 'closed' | null
  repository?: { name?: string; url?: string }
  author?: { username?: string } | null
  coding_agent_session?: CommandCodingAgentSessionCompact & ({ [key: string]: unknown } | null)
  created_at?: string | null
  merged_at?: string | null
}
type CommandTicketResponse = CommandTicketCompact & {
  description?: string
  html_description?: string
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  teamspace?: CommandTeamspaceCompact & ({ [key: string]: unknown } | null)
  type?: 'feature' | 'bug' | 'chore' | null
  size?: 's' | 'm' | 'l' | 'xl' | null
  work_stage?: CommandWorkStageCompact & ({ [key: string]: unknown } | null)
  is_completed?: boolean
  completed_at?: string | null
  assignee?: UserCompact & ({ [key: string]: unknown } | null)
  labels?: CommandLabelCompact[]
  releases?: CommandReleaseCompact[]
  dependencies?: (CommandTicketCompact | CommandTodoCompact | TaskCompact)[]
  dependents?: (CommandTicketCompact | CommandTodoCompact | TaskCompact)[]
  todos?: CommandTodoCompact[]
  delegated_coding_agents?: CommandCodingAgentCompact[]
  coding_agent_sessions?: CommandCodingAgentSessionCompact[]
  code_changes?: CommandCodeChange[]
  created_at?: string
  modified_at?: string
  permalink_url?: string | null
  predicted_start_on?: string | null
  predicted_completion_on?: string | null
}
type CommandTicketUpdateRequest = {
  silent?: boolean
  name?: string
  description?: string
  html_description?: string
  type?: 'feature' | 'bug' | 'chore'
  size?: 's' | 'm' | 'l' | 'xl' | null
  work_stage?: string
  assignee?: string | null
  teamspace?: string | null
}
type CommandTicketLabelsRequest = { labels: string[] }
type CommandTodoResponse = CommandTodoCompact & {
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  ticket?: CommandTicketCompact & ({ [key: string]: unknown } | null)
  assignee?: UserCompact & ({ [key: string]: unknown } | null)
  is_completed?: boolean
  completed_at?: string | null
  delegated_coding_agents?: CommandCodingAgentCompact[]
  created_at?: string
  modified_at?: string
}
type CommandTodoUpdateRequest = { name?: string; assignee?: string | null; is_completed?: boolean }
type CommandTodoCreateRequest = {
  name: string
  assignee?: string
  insert_before?: string
  insert_after?: string
}
type CustomFieldSettingCompact = { gid?: string; resource_type?: string }
type EnumOption = {
  gid?: string
  resource_type?: string
  name?: string
  enabled?: boolean
  color?: string
}
type CustomFieldCompact = {
  gid?: string
  resource_type?: string
  name?: string
  type?: 'text' | 'enum' | 'multi_enum' | 'number' | 'date' | 'people' | 'reference'
  enum_options?: EnumOption[]
  enabled?: boolean
  representation_type?:
    | 'text'
    | 'enum'
    | 'multi_enum'
    | 'number'
    | 'date'
    | 'people'
    | 'formula'
    | 'custom_id'
    | 'reference'
  id_prefix?: string | null
  input_restrictions?: ('task' | 'project' | 'portfolio' | 'goal' | 'team' | 'record')[]
  is_formula_field?: boolean
  is_lookup_field?: boolean
  date_value?: { date?: string; date_time?: string } | null
  enum_value?: EnumOption & ({ [key: string]: unknown } | null)
  multi_enum_values?: EnumOption[]
  number_value?: number | null
  text_value?: string | null
  display_value?: string | null
}
type CustomFieldBase = CustomFieldCompact & {
  description?: string
  enum_options?: EnumOption[]
  precision?: number
  format?: 'currency' | 'identifier' | 'percentage' | 'custom' | 'duration' | 'none'
  currency_code?: string | null
  custom_label?: string | null
  custom_label_position?: 'prefix' | 'suffix' | null
  is_global_to_workspace?: boolean
  has_notifications_enabled?: boolean
  asana_created_field?:
    | 'a_v_requirements'
    | 'account_name'
    | 'actionable'
    | 'align_shipping_link'
    | 'align_status'
    | 'allotted_time'
    | 'appointment'
    | 'approval_stage'
    | 'approved'
    | 'article_series'
    | 'board_committee'
    | 'browser'
    | 'campaign_audience'
    | 'campaign_project_status'
    | 'campaign_regions'
    | 'channel_primary'
    | 'client_topic_type'
    | 'complete_by'
    | 'contact'
    | 'contact_email_address'
    | 'content_channels'
    | 'content_channels_needed'
    | 'content_stage'
    | 'content_type'
    | 'contract'
    | 'contract_status'
    | 'cost'
    | 'creation_stage'
    | 'creative_channel'
    | 'creative_needed'
    | 'creative_needs'
    | 'data_sensitivity'
    | 'deal_size'
    | 'delivery_appt'
    | 'delivery_appt_date'
    | 'department'
    | 'department_responsible'
    | 'design_request_needed'
    | 'design_request_type'
    | 'discussion_category'
    | 'do_this_task'
    | 'editorial_content_status'
    | 'editorial_content_tag'
    | 'editorial_content_type'
    | 'effort'
    | 'effort_level'
    | 'est_completion_date'
    | 'estimated_time'
    | 'estimated_value'
    | 'expected_cost'
    | 'external_steps_needed'
    | 'favorite_idea'
    | 'feedback_type'
    | 'financial'
    | 'funding_amount'
    | 'grant_application_process'
    | 'hiring_candidate_status'
    | 'idea_status'
    | 'ids_link'
    | 'ids_patient_link'
    | 'implementation_stage'
    | 'insurance'
    | 'interview_area'
    | 'interview_question_score'
    | 'itero_scan_link'
    | 'job_s_applied_to'
    | 'lab'
    | 'launch_status'
    | 'lead_status'
    | 'localization_language'
    | 'localization_market_team'
    | 'localization_status'
    | 'meeting_minutes'
    | 'meeting_needed'
    | 'minutes'
    | 'mrr'
    | 'must_localize'
    | 'name_of_foundation'
    | 'need_to_follow_up'
    | 'next_appointment'
    | 'next_steps_sales'
    | 'num_people'
    | 'number_of_user_reports'
    | 'office_location'
    | 'onboarding_activity'
    | 'owner'
    | 'participants_needed'
    | 'patient_date_of_birth'
    | 'patient_email'
    | 'patient_phone'
    | 'patient_status'
    | 'phone_number'
    | 'planning_category'
    | 'point_of_contact'
    | 'position'
    | 'post_format'
    | 'prescription'
    | 'priority'
    | 'priority_level'
    | 'product'
    | 'product_stage'
    | 'progress'
    | 'project_size'
    | 'project_status'
    | 'proposed_budget'
    | 'publish_status'
    | 'reason_for_scan'
    | 'referral'
    | 'request_type'
    | 'research_status'
    | 'responsible_department'
    | 'responsible_team'
    | 'risk_assessment_status'
    | 'room_name'
    | 'sales_counterpart'
    | 'sentiment'
    | 'shipping_link'
    | 'social_channels'
    | 'stage'
    | 'status'
    | 'status_design'
    | 'status_of_initiative'
    | 'system_setup'
    | 'task_progress'
    | 'team'
    | 'team_marketing'
    | 'team_responsible'
    | 'time_it_takes_to_complete_tasks'
    | 'timeframe'
    | 'treatment_type'
    | 'type_work_requests_it'
    | 'use_agency'
    | 'user_name'
    | 'vendor_category'
    | 'vendor_type'
    | 'word_count'
    | null
}
type AsanaNamedResource = { gid?: string; resource_type?: string; name?: string }
type CustomFieldResponse = CustomFieldBase & {
  representation_type?:
    | 'text'
    | 'enum'
    | 'multi_enum'
    | 'number'
    | 'date'
    | 'people'
    | 'formula'
    | 'custom_id'
    | 'reference'
  id_prefix?: string | null
  input_restrictions?: ('task' | 'project' | 'portfolio' | 'goal' | 'team' | 'record')[]
  is_formula_field?: boolean
  is_lookup_field?: boolean
  is_value_read_only?: boolean
  created_by?: UserCompact | null
  people_value?: UserCompact[]
  reference_value?: AsanaNamedResource[]
  html_text_value?: string | null
  privacy_setting?: 'public_with_guests' | 'public' | 'private'
  default_access_level?: 'admin' | 'editor' | 'user'
  resource_subtype?: 'text' | 'enum' | 'multi_enum' | 'number' | 'date' | 'people' | 'reference'
}
type CustomFieldSettingResponse = CustomFieldSettingCompact & {
  project?: ProjectCompact & { [key: string]: unknown }
  is_important?: boolean
  parent?: ProjectCompact & { [key: string]: unknown }
  custom_field?: CustomFieldResponse & { [key: string]: unknown }
}
type CustomFieldRequest = CustomFieldBase & {
  workspace: string
  owned_by_app?: boolean
  people_value?: string[]
  reference_value?: string[]
}
type CustomFieldCreateRequest = CustomFieldRequest & {
  resource_subtype: 'text' | 'enum' | 'multi_enum' | 'number' | 'date' | 'people' | 'reference'
}
type EnumOptionRequest = EnumOption & { insert_before?: string; insert_after?: string }
type EnumOptionInsertRequest = {
  enum_option: string
  before_enum_option?: string
  after_enum_option?: string
}
type CustomTypeCompact = {
  gid?: string
  resource_type?: string
  name?: string
  asana_created_type_identifier?:
    | 'COMMAND_TICKET'
    | 'COMMAND_RELEASE'
    | 'COMMAND_TEAMSPACE'
    | 'SERVICE_TICKET'
    | 'SERVICE_CONVERSATION'
    | 'SERVICE_QUEUE'
    | null
}
type CustomTypeStatusOptionCompact = { gid?: string; resource_type?: string; name?: string }
type CustomTypeStatusOptionResponse = CustomTypeStatusOptionCompact & {
  completion_state?: string | null
  enabled?: boolean | null
  color?: string | null
}
type CustomTypeResponse = CustomTypeCompact & {
  status_options?: CustomTypeStatusOptionResponse[] | null
}
type EventResponse = {
  user?: UserCompact
  resource?: AsanaNamedResource
  type?: string
  action?: string
  parent?: AsanaNamedResource
  created_at?: string
  change?: {
    field?: string
    action?: string
    new_value?: any
    added_value?: any
    removed_value?: any
  }
}
type GraphExportRequest = { parent?: string }
type GraphExportCompact = {
  gid?: string
  resource_type?: string
  created_at?: string
  download_url?: string | null
  completed_at?: string
}
type GraphExportResponse = {
  gid?: string
  resource_type?: string
  resource_subtype?: string
  status?: 'not_started' | 'in_progress' | 'succeeded' | 'failed'
  new_graph_export?: GraphExportCompact
}
type ResourceExportFilters = {
  'assigned_by.any'?: string[]
  'assignee.any'?: string[]
  'commented_on_by.any'?: string[]
  'created_at.after'?: string
  'created_at.before'?: string
  'created_by.any'?: string[]
  'followers.any'?: string[]
  'liked_by.any'?: string[]
  'modified_at.after'?: string
  'modified_at.before'?: string
}
type ResourceExportRequestParameter = {
  resource_type?: string
  filters?: ResourceExportFilters
  fields?: string[]
}
type ResourceExportRequest = {
  workspace?: string
  export_request_parameters?: ResourceExportRequestParameter[]
}
type ResourceExportCompact = {
  gid?: string
  resource_type?: string
  created_at?: string
  download_url?: string | null
  completed_at?: string
}
type ResourceExportResponse = {
  gid?: string
  resource_type?: string
  resource_subtype?: string
  status?: 'not_started' | 'in_progress' | 'succeeded' | 'failed'
  new_resource_export?: ResourceExportCompact
}
type GoalRelationshipCompact = {
  gid?: string
  resource_type?: string
  resource_subtype?: 'subgoal' | 'supporting_work'
  supporting_resource?: ProjectCompact & { [key: string]: unknown }
  contribution_weight?: number
}
type GoalCompact = {
  gid?: string
  resource_type?: string
  name?: string
  owner?: UserCompact & ({ [key: string]: unknown } | null)
}
type GoalRelationshipBase = GoalRelationshipCompact & {
  supported_goal?: GoalCompact & { [key: string]: unknown }
}
type GoalRelationshipResponse = GoalRelationshipBase & { [key: string]: unknown }
type GoalRelationshipRequest = GoalRelationshipBase & { [key: string]: unknown }
type GoalAddSupportingRelationshipRequest = {
  supporting_resource: string
  insert_before?: string
  insert_after?: string
  contribution_weight?: number
}
type GoalRemoveSupportingRelationshipRequest = { supporting_resource: string }
type GoalBase = {
  gid?: string
  resource_type?: string
  name?: string
  html_notes?: string
  notes?: string
  due_on?: string | null
  start_on?: string | null
  is_workspace_level?: boolean
  liked?: boolean
}
type Like = { gid?: string; user?: UserCompact }
type TeamCompact = { gid?: string; resource_type?: string; name?: string }
type TimePeriodCompact = {
  gid?: string
  resource_type?: string
  end_on?: string
  start_on?: string
  period?: 'FY' | 'H1' | 'H2' | 'Q1' | 'Q2' | 'Q3' | 'Q4'
  display_name?: string
}
type GoalMetricBase = {
  gid?: string
  resource_type?: string
  resource_subtype?: 'number'
  precision?: number
  unit?: 'none' | 'currency' | 'percentage'
  currency_code?: string | null
  initial_number_value?: number
  target_number_value?: number
  current_number_value?: number
  current_display_value?: string
  progress_source?:
    | 'manual'
    | 'subgoal_progress'
    | 'project_task_completion'
    | 'project_milestone_completion'
    | 'task_completion'
    | 'external'
  is_custom_weight?: boolean
}
type StatusUpdateCompact = {
  gid?: string
  resource_type?: string
  title?: string
  resource_subtype?: 'project_status_update' | 'portfolio_status_update' | 'goal_status_update'
}
type GoalResponse = GoalBase & {
  likes?: Like[]
  num_likes?: number
  team?: TeamCompact & ({ [key: string]: unknown } | null)
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  followers?: UserCompact[]
  time_period?: TimePeriodCompact & ({ [key: string]: unknown } | null)
  metric?: GoalMetricBase & ({ can_manage?: boolean } | null)
  owner?: UserCompact & ({ [key: string]: unknown } | null)
  current_status_update?: StatusUpdateCompact | null
  status?: string | null
  privacy_setting?: 'public_to_workspace' | 'members_only'
  default_access_level?: 'admin' | 'editor' | 'commenter' | 'viewer'
  custom_fields?: CustomFieldCompact[]
  custom_field_settings?: CustomFieldSettingResponse[]
}
type GoalRequestBase = GoalBase & {
  team?: string | null
  workspace?: string
  time_period?: string | null
  owner?: string | null
}
type GoalUpdateRequest = GoalRequestBase & {
  status?: string | null
  custom_fields?: { [key: string]: string }
  html_custom_fields?: { [key: string]: string }
}
type GoalRequest = GoalRequestBase & { followers?: string[] }
type GoalMetricCurrentValueRequest = {
  gid?: string
  resource_type?: string
  current_number_value?: number
}
type TaskAddFollowersRequest = { followers: string[] }
type AddCustomFieldSettingRequest = {
  custom_field: string | CustomFieldCreateRequest
  is_important?: boolean
  insert_before?: string
  insert_after?: string
}
type RemoveCustomFieldSettingRequest = { custom_field: string }
type PortfolioCompact = {
  gid?: string
  resource_type?: string
  name?: string
  resource_subtype?: 'default_portfolio' | 'custom'
}
type ProjectTemplateCompact = { gid?: string; resource_type?: string; name?: string }
type JobCompact = {
  gid?: string
  resource_type?: string
  resource_subtype?: string
  status?: 'not_started' | 'in_progress' | 'succeeded' | 'failed'
  dates_rollup_progress?: { updated_tasks?: number; total_tasks?: number }
  new_portfolio?: PortfolioCompact
  new_project?: ProjectCompact
  new_task?: TaskCompact & ({ [key: string]: unknown } | null)
  new_project_template?: ProjectTemplateCompact
  new_graph_export?: GraphExportCompact
  new_resource_export?: ResourceExportCompact
}
type MemberCompact = { gid?: string; resource_type?: string; name?: string }
type GoalMembershipBase = {
  gid?: string
  resource_type?: string
  resource_subtype?: string
  member?: MemberCompact
  parent?: GoalCompact & { [key: string]: unknown }
  role?: 'commenter' | 'editor'
  access_level?: 'viewer' | 'commenter' | 'editor' | 'admin'
  goal?: GoalCompact & { [key: string]: unknown }
}
type GoalMembershipCompact = GoalMembershipBase & { is_commenter?: boolean; is_editor?: boolean }
type ProjectMembershipCompact = {
  gid?: string
  resource_type?: string
  parent?: ProjectCompact
  member?: MemberCompact
  access_level?: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type ProjectMembershipCompactResponse = ProjectMembershipCompact & {
  resource_type?: string
  resource_subtype?: string
}
type PortfolioMembershipCompact = {
  gid?: string
  resource_type?: string
  parent?: PortfolioCompact
  member?: MemberCompact
  access_level?: 'admin' | 'editor' | 'viewer'
}
type PortfolioMembershipCompactResponse = PortfolioMembershipCompact & {
  resource_type?: string
  resource_subtype?: string
}
type CustomFieldMembershipCompact = {
  gid?: string
  resource_type?: string
  resource_subtype?: string
  parent?: CustomFieldCompact
  member?: MemberCompact
  access_level?: 'admin' | 'editor' | 'user'
}
type CustomTypeMembershipCompact = {
  gid?: string
  resource_type?: string
  resource_subtype?: string
  parent?: CustomTypeCompact
  member?: MemberCompact
  access_level?: 'admin' | 'editor' | 'user' | 'viewer'
}
type TableCompact = { gid?: string; resource_type?: string; name?: string }
type TableMembershipCompact = {
  gid?: string
  resource_type?: string
  resource_subtype?: string
  parent?: TableCompact
  member?: MemberCompact
  access_level?: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type RecordItemCompact = { gid?: string; resource_type?: string; name?: string }
type RecordMembershipCompact = {
  gid?: string
  resource_type?: string
  resource_subtype?: string
  parent?: RecordItemCompact
  member?: MemberCompact
  access_level?: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type MembershipCompact =
  | GoalMembershipCompact
  | ProjectMembershipCompactResponse
  | PortfolioMembershipCompactResponse
  | CustomFieldMembershipCompact
  | CustomTypeMembershipCompact
  | TableMembershipCompact
  | RecordMembershipCompact
type MembershipRequest = { access_level?: string }
type CreateMembershipRequest = MembershipRequest & {
  member?: string
  parent?: string
  role?: string
}
type GoalMembershipResponse = GoalMembershipBase & {
  user?: UserCompact & { [key: string]: unknown }
  workspace?: WorkspaceCompact & { [key: string]: unknown }
}
type MembershipResponse =
  | GoalMembershipResponse
  | ProjectMembershipCompactResponse
  | PortfolioMembershipCompact
  | CustomFieldMembershipCompact
  | CustomTypeMembershipCompact
  | TableMembershipCompact
  | RecordMembershipCompact
type NotificationCompact = { gid: string; resource_type: string }
type NotificationBase = NotificationCompact
type StoryCompact = {
  gid?: string
  resource_type?: string
  comment_gid?: string | null
  anchor_gid?: string | null
  created_at?: string
  created_by?: UserCompact
  resource_subtype?: string
  text?: string
}
type NotificationResponse = NotificationBase & {
  priority_classification: 'unclassified'
  story_resource_subtype: string
  work_objects: AsanaNamedResource[]
  story: StoryCompact | null
  created_by: AsanaNamedResource & ({ [key: string]: unknown } | null)
  created_at: string
  is_read: boolean
}
type MarkNotificationsRequest = { workspace: string; notification_gids: string[] }
type MarkNotificationsResponse = { failed_gids?: string[] }
type OooEntryBase = { gid?: string; resource_type?: string; start_date?: string; end_date?: string }
type OooEntryResponse = OooEntryBase & { user?: UserCompact; created_by?: UserCompact }
type OooEntryCreateRequest = OooEntryBase & { user?: string; workspace?: string }
type OrganizationExportRequest = { organization?: string }
type OrganizationExportCompact = {
  gid?: string
  resource_type?: string
  created_at?: string
  download_url?: string | null
  state?: 'pending' | 'started' | 'finished' | 'error'
  organization?: WorkspaceCompact
}
type DeprecatedPortfolioMembershipCompact = {
  gid?: string
  resource_type?: string
  portfolio?: PortfolioCompact
  user?: UserCompact
  access_level?: 'admin' | 'editor' | 'viewer'
}
type PortfolioBase = PortfolioCompact & {
  archived?: boolean
  color?:
    | 'dark-pink'
    | 'dark-green'
    | 'dark-blue'
    | 'dark-red'
    | 'dark-teal'
    | 'dark-brown'
    | 'dark-orange'
    | 'dark-purple'
    | 'dark-warm-gray'
    | 'light-pink'
    | 'light-green'
    | 'light-blue'
    | 'light-red'
    | 'light-teal'
    | 'light-brown'
    | 'light-orange'
    | 'light-purple'
    | 'light-warm-gray'
  start_on?: string | null
  due_on?: string | null
  default_access_level?: 'admin' | 'editor' | 'viewer'
  public?: boolean
}
type PortfolioRequest = PortfolioBase & { workspace?: string; custom_type?: string | null }
type PortfolioResponse = PortfolioBase & {
  created_at?: string
  created_by?: UserCompact
  custom_field_settings?: CustomFieldSettingResponse[]
  current_status_update?: StatusUpdateCompact | null
  custom_fields?: CustomFieldCompact[]
  members?: UserCompact[]
  owner?: UserCompact
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  permalink_url?: string
  privacy_setting?: 'public_to_domain' | 'members_only'
  project_templates?: ProjectTemplateCompact[]
  custom_type?: CustomTypeCompact | null
}
type PortfolioUpdateRequest = PortfolioBase & {
  custom_fields?: { [key: string]: string }
  html_custom_fields?: { [key: string]: string }
  custom_type?: string | null
}
type PortfolioItemCompact = ProjectCompact | PortfolioCompact
type PortfolioAddItemRequest = { item: string; insert_before?: string; insert_after?: string }
type PortfolioRemoveItemRequest = { item: string }
type AddMembersRequest = { members: string }
type RemoveMembersRequest = { members: string }
type PortfolioDuplicateRequest = { name: string; include?: string }
type ProjectBriefCompact = { gid?: string; resource_type?: string }
type ProjectBriefBase = ProjectBriefCompact & { title?: string; html_text?: string }
type ProjectBriefResponse = ProjectBriefBase & {
  text?: string
  permalink_url?: string
  project?: ProjectCompact & { [key: string]: unknown }
}
type ProjectBriefRequest = ProjectBriefBase & { text?: string }
type ProjectMembershipNormalResponse = ProjectMembershipCompact & {
  user?: UserCompact
  project?: ProjectCompact
  resource_type?: string
  write_access?: 'full_write' | 'comment_only'
}
type ProjectPortfolioSettingCompact = {
  gid?: string
  resource_type?: string
  project?: ProjectCompact & { [key: string]: unknown }
  portfolio?: PortfolioCompact & { [key: string]: unknown }
  is_access_control_inherited?: boolean
}
type ProjectPortfolioSettingResponse = ProjectPortfolioSettingCompact & { created_at?: string }
type ProjectPortfolioSettingUpdateRequest = { is_access_control_inherited?: boolean }
type ProjectStatusCompact = { gid?: string; resource_type?: string; title?: string }
type ProjectStatusBase = ProjectStatusCompact & {
  text?: string
  html_text?: string
  color?: 'green' | 'yellow' | 'red' | 'blue' | 'complete'
}
type ProjectStatusResponse = ProjectStatusBase & {
  author?: UserCompact
  created_at?: string
  created_by?: UserCompact
  modified_at?: string
}
type ProjectStatusRequest = ProjectStatusBase & { [key: string]: unknown }
type DateVariableCompact = { gid?: string; name?: string; description?: string }
type TemplateRole = { gid?: string; resource_type?: string; name?: string }
type ProjectTemplateBase = ProjectTemplateCompact & {
  description?: string
  html_description?: string
  public?: boolean
  owner?: UserCompact & ({ [key: string]: unknown } | null)
  team?: TeamCompact
  requested_dates?: DateVariableCompact[]
  color?:
    | 'dark-pink'
    | 'dark-green'
    | 'dark-blue'
    | 'dark-red'
    | 'dark-teal'
    | 'dark-brown'
    | 'dark-orange'
    | 'dark-purple'
    | 'dark-warm-gray'
    | 'light-pink'
    | 'light-green'
    | 'light-blue'
    | 'light-red'
    | 'light-teal'
    | 'light-brown'
    | 'light-orange'
    | 'light-purple'
    | 'light-warm-gray'
    | null
  requested_roles?: TemplateRole[]
}
type ProjectTemplateResponse = ProjectTemplateBase
type DateVariableRequest = { gid?: string; value?: string | null }
type RequestedRoleRequest = { gid?: string; value?: string }
type ProjectTemplateInstantiateProjectRequest = {
  name: string
  team?: string
  public?: boolean
  privacy_setting?: 'public_to_workspace' | 'private_to_team' | 'private'
  is_strict?: boolean
  requested_dates?: DateVariableRequest[]
  requested_roles?: RequestedRoleRequest[]
}
type ProjectBase = ProjectCompact & {
  archived?: boolean
  color?:
    | 'dark-pink'
    | 'dark-green'
    | 'dark-blue'
    | 'dark-red'
    | 'dark-teal'
    | 'dark-brown'
    | 'dark-orange'
    | 'dark-purple'
    | 'dark-warm-gray'
    | 'light-pink'
    | 'light-green'
    | 'light-blue'
    | 'light-red'
    | 'light-teal'
    | 'light-brown'
    | 'light-orange'
    | 'light-purple'
    | 'light-warm-gray'
    | 'none'
    | null
  icon?:
    | 'list'
    | 'board'
    | 'timeline'
    | 'calendar'
    | 'rocket'
    | 'people'
    | 'graph'
    | 'star'
    | 'bug'
    | 'light_bulb'
    | 'globe'
    | 'gear'
    | 'notebook'
    | 'computer'
    | 'check'
    | 'target'
    | 'html'
    | 'megaphone'
    | 'chat_bubbles'
    | 'briefcase'
    | 'page_layout'
    | 'mountain_flag'
    | 'puzzle'
    | 'presentation'
    | 'line_and_symbols'
    | 'speed_dial'
    | 'ribbon'
    | 'shoe'
    | 'shopping_basket'
    | 'map'
    | 'ticket'
    | 'coins'
    | null
  created_at?: string
  current_status?: ProjectStatusResponse & ({ [key: string]: unknown } | null)
  current_status_update?: StatusUpdateCompact & ({ [key: string]: unknown } | null)
  custom_field_settings?: CustomFieldSettingResponse[]
  default_view?: 'list' | 'board' | 'calendar' | 'timeline'
  due_date?: string | null
  due_on?: string | null
  html_notes?: string
  members?: UserCompact[]
  modified_at?: string
  notes?: string
  public?: boolean
  privacy_setting?: 'public_to_workspace' | 'private_to_team' | 'private'
  start_on?: string | null
  default_access_level?: 'admin' | 'editor' | 'commenter' | 'viewer'
  minimum_access_level_for_customization?: 'admin' | 'editor'
  minimum_access_level_for_sharing?: 'admin' | 'editor'
}
type ProjectRequest = ProjectBase & {
  custom_fields?: { [key: string]: string }
  html_custom_fields?: { [key: string]: string }
  followers?: string
  owner?: string | null
  team?: string
  workspace?: string
  custom_type?: string | null
}
type ProjectResponse = ProjectBase & {
  custom_fields?: CustomFieldCompact[]
  completed?: boolean
  completed_at?: string | null
  completed_by?: UserCompact | null
  followers?: UserCompact[]
  owner?: UserCompact & ({ [key: string]: unknown } | null)
  team?: TeamCompact & { [key: string]: unknown }
  permalink_url?: string
  project_brief?: ProjectBriefCompact & ({ [key: string]: unknown } | null)
  created_from_template?: ProjectTemplateCompact & ({ [key: string]: unknown } | null)
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  custom_type?: CustomTypeCompact | null
}
type ProjectUpdateRequest = ProjectBase & {
  custom_fields?: { [key: string]: string }
  html_custom_fields?: { [key: string]: string }
  followers?: string
  owner?: string | null
  team?: string
  custom_type?: string | null
}
type ProjectDuplicateRequest = {
  name: string
  include?: string
  schedule_dates?: { should_skip_weekends?: boolean; due_on?: string; start_on?: string }
}
type TaskCountResponse = {
  num_tasks?: number
  num_incomplete_tasks?: number
  num_completed_tasks?: number
  num_milestones?: number
  num_incomplete_milestones?: number
  num_completed_milestones?: number
}
type AddFollowersRequest = { followers: string }
type RemoveFollowersRequest = { followers: string }
type ProjectSaveAsTemplateRequest = {
  name: string
  team?: string
  workspace?: string
  public: boolean
}
type RateCompact = {
  gid?: string
  resource_type?: string
  parent?: ProjectCompact
  resource?: UserCompact
  rate?: number
  currency_code?: string
  created_by?: UserCompact
}
type PlaceholderCompact = { gid?: string; resource_type?: string; name?: string }
type PlaceholderRateCompact = RateCompact & { resource?: PlaceholderCompact }
type RateOrPlaceholderCompact = RateCompact | PlaceholderRateCompact
type RateRequest = {
  gid?: string
  resource_type?: string
  parent: string
  resource: string
  rate: number
}
type RateResponse = RateCompact & { [key: string]: unknown }
type RateUpdateRequest = { gid?: string; resource_type?: string; rate?: number }
type ReactionCompact = { gid?: string; emoji?: string; user?: UserCompact }
type RecordItemRequest = RecordItemCompact & {
  table: string
  custom_fields?: { [key: string]: string }
  unique_fingerprint?: string
  default_access_level?: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type RecordItemResponse = RecordItemCompact & {
  table?: TableCompact | null
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  custom_fields?: CustomFieldResponse[]
  modified_at?: string
  created_at?: string
  deleted_at?: string | null
  created_by?: UserCompact
  permalink_url?: string
  comment_count?: number
  is_in_archived_table?: boolean
  default_access_level?: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type RecordItemUpdateRequest = {
  name?: string
  default_access_level?: 'admin' | 'editor' | 'commenter' | 'viewer'
  custom_fields?: { [key: string]: string }
}
type RbacRoleCompact = {
  gid?: string
  resource_type?: string
  name?: string
  description?: string
  is_standard_role?: boolean
}
type RbacRoleBase = RbacRoleCompact & {
  creation_time?: string
  modified_at?: string
  base_role_type?: 'guest' | 'member' | 'admin' | 'super_admin' | 'csm'
  permissions?: {
    create_app_authorization?: boolean
    create_pat_authorization?: boolean
    share_goal_with_domain?: boolean
    share_portfolios_with_org?: boolean
    assign_roles?: boolean
    manage_roles?: boolean
    export_project_data?: boolean
    task_deletion_policy?: 'all' | 'owned' | 'none'
    download_mobile_attachments?: boolean
    import_data?: boolean
    create_global_custom_fields?: boolean
    upload_attachments?: boolean
    create_team?: boolean
    allowed_guest_invites?: 'all' | 'none'
    create_and_edit_ai_automations?: boolean
    proactive_ai?: boolean
    standard_ai?: boolean
    create_and_edit_ai_teammates?: boolean
    share_teams_with_org?: boolean
    create_goal?: boolean
    create_project?: boolean
    create_read_only_link?: boolean
    create_portfolio?: boolean
    view_public_teams?: boolean
    view_shared_with_org_projects?: boolean
    view_shared_with_org_tasks?: boolean
    view_shared_with_org_portfolios?: boolean
  }
}
type RbacRoleRequest = RbacRoleBase & {
  base_role_type: 'guest' | 'member' | 'admin'
  workspace: string
}
type RbacRoleResponse = RbacRoleBase & { workspace?: WorkspaceCompact & { [key: string]: unknown } }
type RbacRoleUpdateRequest = RbacRoleBase
type RuleTriggerRequest = { resource: string; action_data: { [key: string]: unknown } }
type RuleTriggerResponse = { message?: string }
type SectionCompact = { gid?: string; resource_type?: string; name?: string }
type SectionResponse = SectionCompact & {
  created_at?: string
  project?: ProjectCompact
  projects?: ProjectCompact[]
}
type SectionRequest = { name: string; insert_before?: string; insert_after?: string }
type SectionTaskInsertRequest = { task: string; insert_before?: string; insert_after?: string }
type ProjectSectionInsertRequest = {
  section: string
  before_section?: string
  after_section?: string
}
type StatusUpdateBase = StatusUpdateCompact & {
  text: string
  html_text?: string
  status_type:
    | 'on_track'
    | 'at_risk'
    | 'off_track'
    | 'on_hold'
    | 'complete'
    | 'achieved'
    | 'partial'
    | 'missed'
    | 'dropped'
}
type ReactionSummaryItemCompact = {
  emoji_base?: string
  variant?: string
  count?: number
  reacted?: boolean
}
type StatusUpdateResponse = StatusUpdateBase & {
  author?: UserCompact
  created_at?: string
  created_by?: UserCompact
  hearted?: boolean
  hearts?: Like[]
  liked?: boolean
  likes?: Like[]
  reaction_summary?: ReactionSummaryItemCompact[]
  modified_at?: string
  num_hearts?: number
  num_likes?: number
  parent?: ProjectCompact & { [key: string]: unknown }
}
type StatusUpdateRequest = StatusUpdateBase & { parent: string }
type StoryBase = {
  gid?: string
  resource_type?: string
  created_at?: string
  resource_subtype?: string
  text?: string
  html_text?: string
  is_pinned?: boolean
  sticker_name?:
    | 'green_checkmark'
    | 'people_dancing'
    | 'dancing_unicorn'
    | 'heart'
    | 'party_popper'
    | 'people_waving_flags'
    | 'splashing_narwhal'
    | 'trophy'
    | 'yeti_riding_unicorn'
    | 'celebrating_people'
    | 'determined_climbers'
    | 'phoenix_spreading_love'
}
type Preview = {
  fallback?: string
  footer?: string
  header?: string
  header_link?: string
  html_text?: string
  text?: string
  title?: string
  title_link?: string
}
type StoryResponseDates = { start_on?: string | null; due_at?: string | null; due_on?: string }
type TagCompact = { gid?: string; resource_type?: string; name?: string }
type StoryResponse = StoryBase & {
  comment_gid?: string | null
  anchor_gid?: string | null
  created_by?: UserCompact
  type?: 'comment' | 'system'
  is_editable?: boolean
  is_edited?: boolean
  hearted?: boolean
  hearts?: Like[]
  num_hearts?: number
  liked?: boolean
  likes?: Like[]
  num_likes?: number
  reaction_summary?: ReactionSummaryItemCompact[]
  previews?: Preview[]
  old_name?: string
  new_name?: string | null
  old_dates?: StoryResponseDates
  new_dates?: StoryResponseDates
  old_resource_subtype?: string
  new_resource_subtype?: string
  story?: StoryCompact
  assignee?: UserCompact
  follower?: UserCompact
  old_section?: SectionCompact
  new_section?: SectionCompact
  task?: TaskCompact
  project?: ProjectCompact
  tag?: TagCompact
  custom_field?: CustomFieldCompact
  old_text_value?: string
  new_text_value?: string
  old_number_value?: number | null
  new_number_value?: number
  old_enum_value?: EnumOption
  new_enum_value?: EnumOption
  old_date_value?: StoryResponseDates
  new_date_value?: StoryResponseDates
  old_people_value?: UserCompact[]
  new_people_value?: UserCompact[]
  old_multi_enum_values?: EnumOption[]
  new_multi_enum_values?: EnumOption[]
  new_approval_status?: string
  old_approval_status?: string
  duplicate_of?: TaskCompact
  duplicated_from?: TaskCompact
  dependency?: TaskCompact
  source?: 'web' | 'email' | 'mobile' | 'api' | 'unknown'
  target?: TaskCompact & { [key: string]: unknown }
}
type ReactionRequest = { emoji: string; reacted: boolean }
type StoryUpdateRequest = StoryBase & { reactions?: ReactionRequest[] }
type TaskStoryCreateRequest = StoryBase & { parent_comment?: string }
type TableRequest = TableCompact & { workspace: string }
type CustomFieldTableSettingCompact = { gid?: string; resource_type?: string }
type CustomFieldTableSettingResponse = CustomFieldTableSettingCompact & {
  custom_field?: CustomFieldCompact & { [key: string]: unknown }
  is_important?: boolean
}
type TableResponse = TableCompact & {
  modified_at?: string
  created_at?: string
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  custom_field_settings?: CustomFieldTableSettingResponse[]
  default_access_level?: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type TableUpdateRequest = {
  name?: string
  default_access_level?: 'admin' | 'editor' | 'commenter' | 'viewer'
}
type TagBase = TagCompact & {
  color?:
    | 'dark-pink'
    | 'dark-green'
    | 'dark-blue'
    | 'dark-red'
    | 'dark-teal'
    | 'dark-brown'
    | 'dark-orange'
    | 'dark-purple'
    | 'dark-warm-gray'
    | 'light-pink'
    | 'light-green'
    | 'light-blue'
    | 'light-red'
    | 'light-teal'
    | 'light-brown'
    | 'light-orange'
    | 'light-purple'
    | 'light-warm-gray'
    | null
  notes?: string
}
type TagCreateRequest = TagBase & { followers?: string[]; workspace?: string }
type TagResponse = TagBase & {
  created_at?: string
  followers?: UserCompact[]
  workspace?: WorkspaceCompact
  permalink_url?: string
}
type TagCreateTagForWorkspaceRequest = TagBase & { followers?: string[] }
type TaskTemplateCompact = { gid?: string; resource_type?: string; name?: string }
type TaskTemplateBase = TaskTemplateCompact
type TaskTemplateRecipeCompact = {
  name?: string
  task_resource_subtype?: 'default_task' | 'milestone_task' | 'approval_task'
}
type TaskTemplateRecipe = TaskTemplateRecipeCompact & {
  description?: string
  html_description?: string
  memberships?: ProjectCompact[]
  relative_start_on?: number | null
  relative_due_on?: number | null
  due_time?: string | null
  dependencies?: TaskTemplateRecipeCompact[]
  dependents?: TaskTemplateRecipeCompact[]
  followers?: UserCompact[]
  attachments?: AttachmentCompact[]
  subtasks?: TaskTemplateRecipeCompact[]
  custom_fields?: CustomFieldCompact[]
}
type TaskTemplateResponse = TaskTemplateBase & {
  name?: string
  project?: ProjectCompact | null
  template?: TaskTemplateRecipe
  created_by?: UserCompact
  created_at?: string
}
type TaskTemplateInstantiateTaskRequest = { name?: string }
type AsanaResource = { gid?: string; resource_type?: string }
type TaskMembership = { project?: ProjectCompact; section?: SectionCompact | null }
type TaskBase = TaskCompact & {
  approval_status?: 'pending' | 'approved' | 'rejected' | 'changes_requested'
  assignee_status?: 'today' | 'upcoming' | 'later' | 'new' | 'inbox'
  assigned_by?: UserCompact | null
  completed?: boolean
  completed_at?: string | null
  completed_by?: UserCompact | null
  created_at?: string
  dependencies?: AsanaResource[]
  dependents?: AsanaResource[]
  due_at?: string | null
  due_on?: string | null
  external?: { gid?: string; data?: string }
  html_notes?: string
  hearted?: boolean
  hearts?: Like[]
  has_subtasks_date_mismatch?: boolean
  is_rendered_as_separator?: boolean
  liked?: boolean
  likes?: Like[]
  memberships?: TaskMembership[]
  modified_at?: string
  name?: string
  notes?: string
  num_hearts?: number
  num_likes?: number
  num_subtasks?: number
  start_at?: string | null
  start_on?: string | null
  actual_time_minutes?: number | null
}
type TaskRequestBase = TaskBase & {
  assignee?: string | null
  assignee_section?: string | null
  custom_fields?: { [key: string]: string }
  custom_type?: string | null
  custom_type_status_option?: string | null
  html_custom_fields?: { [key: string]: string }
  parent?: string | null
}
type TaskCreateRequest = TaskRequestBase & {
  followers?: string[]
  projects?: string[]
  tags?: string[]
  workspace?: string
}
type EffectiveTaskMembership = TaskMembership & { is_inherited?: boolean }
type TaskResponse = TaskBase & {
  assignee?: UserCompact | null
  assignee_section?: SectionCompact & ({ [key: string]: unknown } | null)
  custom_fields?: CustomFieldResponse[]
  custom_type?: CustomTypeCompact | null
  custom_type_status_option?: CustomTypeStatusOptionCompact | null
  followers?: UserCompact[]
  parent?: TaskCompact & ({ [key: string]: unknown } | null)
  projects?: ProjectCompact[]
  effective_memberships?: EffectiveTaskMembership[]
  tags?: TagCompact[]
  workspace?: WorkspaceCompact & { [key: string]: unknown }
  permalink_url?: string
}
type TaskUpdateRequest = TaskRequestBase
type TaskDuplicateRequest = { name?: string; include?: string }
type TaskSetParentRequest = { parent: string; insert_after?: string; insert_before?: string }
type ModifyDependenciesRequest = { dependencies?: string[] }
type DependencyTypeRequest = { [key: string]: unknown }
type ModifyDependentsRequest = { dependents?: string[] }
type TaskAddProjectRequest = {
  project: string
  insert_after?: string | null
  insert_before?: string | null
  section?: string | null
}
type TaskRemoveProjectRequest = { project: string }
type TaskAddTagRequest = { tag: string }
type TaskRemoveTagRequest = { tag: string }
type TaskRemoveFollowersRequest = { followers: string[] }
type TeamMembershipCompact = {
  gid?: string
  resource_type?: string
  user?: UserCompact
  team?: TeamCompact
  is_guest?: boolean
  is_limited_access?: boolean
  is_admin?: boolean
}
type TeamRequest = TeamCompact & {
  description?: string
  html_description?: string
  organization?: string
  visibility?: 'secret' | 'request_to_join' | 'public'
  edit_team_name_or_description_access_level?: 'all_team_members' | 'only_team_admins'
  edit_team_visibility_or_trash_team_access_level?: 'all_team_members' | 'only_team_admins'
  member_invite_management_access_level?: 'all_team_members' | 'only_team_admins'
  guest_invite_management_access_level?: 'all_team_members' | 'only_team_admins'
  join_request_management_access_level?: 'all_team_members' | 'only_team_admins'
  team_member_removal_access_level?: 'all_team_members' | 'only_team_admins'
  team_content_management_access_level?: 'no_restriction' | 'only_team_admins'
  endorsed?: boolean
}
type TeamResponse = TeamCompact & {
  description?: string
  html_description?: string
  organization?: WorkspaceCompact & { [key: string]: unknown }
  permalink_url?: string
  visibility?: 'secret' | 'request_to_join' | 'public'
  edit_team_name_or_description_access_level?: 'all_team_members' | 'only_team_admins'
  edit_team_visibility_or_trash_team_access_level?: 'all_team_members' | 'only_team_admins'
  member_invite_management_access_level?: 'all_team_members' | 'only_team_admins'
  guest_invite_management_access_level?: 'all_team_members' | 'only_team_admins'
  join_request_management_access_level?: 'all_team_members' | 'only_team_admins'
  team_member_removal_access_level?: 'all_team_members' | 'only_team_admins'
  team_content_management_access_level?: 'no_restriction' | 'only_team_admins'
  endorsed?: boolean
  custom_field_settings?: CustomFieldSettingResponse[]
}
type TeamAddUserRequest = { user?: string }
type TeamRemoveUserRequest = { user?: string }
type TimePeriodBase = TimePeriodCompact & { parent?: TimePeriodCompact | null }
type TimeTrackingCategoryCompact = {
  gid?: string
  resource_type?: string
  name?: string
  color?:
    | 'none'
    | 'red'
    | 'orange'
    | 'yellow-orange'
    | 'yellow'
    | 'yellow-green'
    | 'green'
    | 'blue-green'
    | 'aqua'
    | 'blue'
    | 'indigo'
    | 'purple'
    | 'magenta'
    | 'hot-pink'
    | 'pink'
    | 'cool-gray'
}
type TimeTrackingCategoryResponse = TimeTrackingCategoryCompact & { is_archived?: boolean }
type TimeTrackingCategoryBaseRequest = {
  name?: string
  color?:
    | 'none'
    | 'red'
    | 'orange'
    | 'yellow-orange'
    | 'yellow'
    | 'yellow-green'
    | 'green'
    | 'blue-green'
    | 'aqua'
    | 'blue'
    | 'indigo'
    | 'purple'
    | 'magenta'
    | 'hot-pink'
    | 'pink'
    | 'cool-gray'
}
type TimeTrackingCategoryUpdateRequest = TimeTrackingCategoryBaseRequest & { is_archived?: boolean }
type TimeTrackingEntryCompact = {
  gid?: string
  resource_type?: string
  duration_minutes?: number
  entered_on?: string
  attributable_to?: ProjectCompact & { [key: string]: unknown }
  assignee?: UserCompact & { [key: string]: unknown }
  created_by?: UserCompact & { [key: string]: unknown }
  categories?: TimeTrackingCategoryCompact[]
}
type TimeTrackingCategoryCreateRequest = TimeTrackingCategoryBaseRequest & { workspace: string }
type CreateTimeTrackingEntryRequest = {
  duration_minutes?: number
  entered_on?: string
  attributable_to?: string
  assignee?: string
  billable_status?: 'billable' | 'nonBillable' | 'notApplicable'
  description?: string
  categories?: string[]
}
type TimeTrackingEntryBase = TimeTrackingEntryCompact & {
  task?: TaskCompact
  created_at?: string
  approval_status?: 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED'
  billable_status?: 'billable' | 'nonBillable' | 'notApplicable'
  description?: string
}
type UpdateTimeTrackingEntryRequest = {
  duration_minutes?: number
  entered_on?: string
  attributable_to?: string
  assignee?: string
  billable_status?: 'billable' | 'nonBillable' | 'notApplicable'
  description?: string
  categories?: string[]
}
type TimesheetApprovalStatusCompact = {
  gid?: string
  resource_type?: string
  created_at?: string
  user?: UserCompact
  workspace?: WorkspaceCompact
  start_date?: string
  end_date?: string
  approval_status?: 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED'
}
type TimesheetApprovalStatusResponse = TimesheetApprovalStatusCompact & { [key: string]: unknown }
type UpdateTimesheetApprovalStatusRequest = {
  approval_status: 'submitted' | 'draft' | 'approved' | 'rejected'
  message?: string
}
type CreateTimesheetApprovalStatusRequest = {
  user: string
  workspace: string
  start_date: string
  end_date: string
}
type UserTaskListCompact = {
  gid?: string
  resource_type?: string
  name?: string
  owner?: UserCompact
  workspace?: WorkspaceCompact
}
type UserBaseResponse = UserCompact & {
  email?: string
  photo?: {
    image_21x21?: string
    image_27x27?: string
    image_36x36?: string
    image_60x60?: string
    image_128x128?: string
    image_1024x1024?: string
  } | null
}
type UserResponse = UserBaseResponse & {
  workspaces?: WorkspaceCompact[]
  custom_fields?: CustomFieldCompact[]
}
type UserUpdateRequest = UserCompact & {
  custom_fields?: { [key: string]: string }
  html_custom_fields?: { [key: string]: string }
}
type WebhookCompact = {
  gid?: string
  resource_type?: string
  active?: boolean
  resource?: AsanaNamedResource
  target?: string
}
type WebhookFilter = {
  resource_type?: string
  resource_subtype?: string
  action?: string
  fields?: string[]
}
type WebhookResponse = WebhookCompact & {
  created_at?: string
  last_failure_at?: string
  last_failure_content?: string
  last_success_at?: string
  delivery_retry_count?: number
  next_attempt_after?: string
  failure_deletion_timestamp?: string
  filters?: (WebhookFilter & { [key: string]: unknown })[]
}
type WebhookRequest = {
  resource: string
  target: string
  filters?: (WebhookFilter & { [key: string]: unknown })[]
}
type WebhookUpdateRequest = { filters?: (WebhookFilter & { [key: string]: unknown })[] }
type WorkspaceMembershipCompact = {
  gid?: string
  resource_type?: string
  user?: UserCompact
  workspace?: WorkspaceCompact
}
type WorkspaceMembershipResponse = WorkspaceMembershipCompact & {
  user_task_list?: UserTaskListCompact
  is_active?: boolean
  is_admin?: boolean
  is_guest?: boolean
  is_view_only?: boolean
  vacation_dates?: { start_on?: string; end_on?: string | null } | null
  created_at?: string
}
type WorkspaceResponse = WorkspaceCompact & { email_domains?: string[]; is_organization?: boolean }
type WorkspaceAddUserRequest = { user?: string }
type WorkspaceRemoveUserRequest = { user?: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/access_requests': {
      $get:
        | {
            input: {
              query: { target: string; user?: string; opt_pretty?: unknown; opt_fields?: unknown }
            }
            output: { data?: AccessRequestResponse[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { target: string; user?: string; opt_pretty?: unknown; opt_fields?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { target: string; user?: string; opt_pretty?: unknown; opt_fields?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { target: string; user?: string; opt_pretty?: unknown; opt_fields?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              query: { target: string; user?: string; opt_pretty?: unknown; opt_fields?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { target: string; user?: string; opt_pretty?: unknown; opt_fields?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { target: string; user?: string; opt_pretty?: unknown; opt_fields?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: { data?: AccessRequestCreateRequest } }
            output: { data?: AccessRequestResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { data?: AccessRequestCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { data?: AccessRequestCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { data?: AccessRequestCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { json: { data?: AccessRequestCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { data?: AccessRequestCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { data?: AccessRequestCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access_requests/:access_request_gid/approve': {
      $post:
        | {
            input: { param: { access_request_gid: string } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { access_request_gid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { access_request_gid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { access_request_gid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { access_request_gid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { access_request_gid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access_requests/:access_request_gid/reject': {
      $post:
        | {
            input: { param: { access_request_gid: string } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { access_request_gid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { access_request_gid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { access_request_gid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { access_request_gid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { access_request_gid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/agents': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: AgentCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/agents/:agent_gid': {
      $get:
        | {
            input: { param: { agent_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: AgentResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { agent_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { agent_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { agent_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { agent_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/ai_studio/runs': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: AiStudioRunResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/ai_studio/seats': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                state?: 'active' | 'revoked'
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: AiStudioSeatResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                state?: 'active' | 'revoked'
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                state?: 'active' | 'revoked'
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                state?: 'active' | 'revoked'
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                state?: 'active' | 'revoked'
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                state?: 'active' | 'revoked'
                division_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/allocations/:allocation_gid': {
      $get:
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: AllocationResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AllocationRequest } }
            output: { data?: AllocationResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AllocationRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AllocationRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AllocationRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AllocationRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { allocation_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AllocationRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { allocation_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { allocation_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { allocation_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { allocation_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { allocation_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { allocation_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { allocation_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/allocations': {
      $get:
        | {
            input: {
              query: {
                parent?: string
                assignee?: string
                workspace?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: AllocationResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                parent?: string
                assignee?: string
                workspace?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                parent?: string
                assignee?: string
                workspace?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                parent?: string
                assignee?: string
                workspace?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              query: {
                parent?: string
                assignee?: string
                workspace?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                parent?: string
                assignee?: string
                workspace?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                parent?: string
                assignee?: string
                workspace?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: AllocationRequest & { [key: string]: unknown } }
            }
            output: { data?: AllocationResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: AllocationRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: AllocationRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: AllocationRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: AllocationRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: AllocationRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: AllocationRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/attachments/:attachment_gid': {
      $get:
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: AttachmentResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { attachment_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 504
          }
      $delete:
        | {
            input: { param: { attachment_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { attachment_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { attachment_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { attachment_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { attachment_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { attachment_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/attachments': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: AttachmentCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              form: AttachmentRequest
            }
            output: { data?: AttachmentResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              form: AttachmentRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              form: AttachmentRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              form: AttachmentRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              form: AttachmentRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              form: AttachmentRequest
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/audit_log_events': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                event_type?: string
                actor_type?:
                  | 'user'
                  | 'asana'
                  | 'asana_support'
                  | 'anonymous'
                  | 'external_administrator'
                actor_gid?: string
                resource_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: AuditLogEvent[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                event_type?: string
                actor_type?:
                  | 'user'
                  | 'asana'
                  | 'asana_support'
                  | 'anonymous'
                  | 'external_administrator'
                actor_gid?: string
                resource_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                event_type?: string
                actor_type?:
                  | 'user'
                  | 'asana'
                  | 'asana_support'
                  | 'anonymous'
                  | 'external_administrator'
                actor_gid?: string
                resource_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                event_type?: string
                actor_type?:
                  | 'user'
                  | 'asana'
                  | 'asana_support'
                  | 'anonymous'
                  | 'external_administrator'
                actor_gid?: string
                resource_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                event_type?: string
                actor_type?:
                  | 'user'
                  | 'asana'
                  | 'asana_support'
                  | 'anonymous'
                  | 'external_administrator'
                actor_gid?: string
                resource_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                start_at?: string
                end_at?: string
                event_type?: string
                actor_type?:
                  | 'user'
                  | 'asana'
                  | 'asana_support'
                  | 'anonymous'
                  | 'external_administrator'
                actor_gid?: string
                resource_gid?: string
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/batch': {
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: BatchRequest }
            }
            output: { data?: BatchResponse[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: BatchRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: BatchRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: BatchRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: BatchRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: BatchRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/budgets': {
      $get:
        | {
            input: { query: { parent: string; opt_pretty?: unknown } }
            output: { data?: BudgetResponse[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { parent: string; opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { parent: string; opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { parent: string; opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { parent: string; opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { parent: string; opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { parent: string; opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_pretty?: unknown } } & { json: { data?: BudgetRequest } }
            output: { data?: BudgetResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_pretty?: unknown } } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_pretty?: unknown } } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_pretty?: unknown } } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { opt_pretty?: unknown } } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_pretty?: unknown } } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_pretty?: unknown } } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/budgets/:budget_gid': {
      $get:
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: BudgetResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: BudgetRequest } }
            output: { data?: BudgetResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { budget_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: BudgetRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { budget_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { budget_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { budget_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { budget_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { budget_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { budget_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { budget_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/coding_agent_sessions': {
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandCodingAgentSessionCreateRequest }
            }
            output: { data?: CommandCodingAgentSessionResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandCodingAgentSessionCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandCodingAgentSessionCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandCodingAgentSessionCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandCodingAgentSessionCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandCodingAgentSessionCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/coding_agent_sessions/:session_gid': {
      $get:
        | {
            input: { param: { session_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: CommandCodingAgentSessionResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { session_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { session_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { session_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { session_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { session_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/coding_agents': {
      $get:
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: CommandCodingAgentCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/labels': {
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandLabelCreateRequest }
            }
            output: { data?: CommandLabelCompact }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandLabelCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandLabelCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandLabelCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandLabelCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandLabelCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/labels/:label_gid': {
      $delete:
        | {
            input: { param: { label_gid: string } } & {
              query: { teamspace: string; opt_pretty?: unknown }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { label_gid: string } } & {
              query: { teamspace: string; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { label_gid: string } } & {
              query: { teamspace: string; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { label_gid: string } } & {
              query: { teamspace: string; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { label_gid: string } } & {
              query: { teamspace: string; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { label_gid: string } } & {
              query: { teamspace: string; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/releases': {
      $get:
        | {
            input: {
              query: {
                workspace: string
                teamspace?: string
                name?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: CommandReleaseCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                workspace: string
                teamspace?: string
                name?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                workspace: string
                teamspace?: string
                name?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                workspace: string
                teamspace?: string
                name?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                workspace: string
                teamspace?: string
                name?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                workspace: string
                teamspace?: string
                name?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandReleaseCreateRequest }
            }
            output: { data?: CommandReleaseResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandReleaseCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandReleaseCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandReleaseCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandReleaseCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandReleaseCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/releases/:release_gid': {
      $get:
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: CommandReleaseResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseUpdateRequest } }
            output: { data?: CommandReleaseResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { release_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { release_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { release_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { release_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { release_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { release_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/releases/:release_gid/tickets': {
      $get:
        | {
            input: { param: { release_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: CommandTicketCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { release_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { release_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { release_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { release_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { release_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/releases/:release_gid/tickets/add': {
      $post:
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: { data?: CommandReleaseResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/releases/:release_gid/tickets/remove': {
      $post:
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: { data?: CommandReleaseResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTicketsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/releases/:release_gid/teamspaces/add': {
      $post:
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: { data?: CommandReleaseResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/releases/:release_gid/teamspaces/remove': {
      $post:
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: { data?: CommandReleaseResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { release_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandReleaseTeamspacesRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/teamspaces': {
      $get:
        | {
            input: {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                is_archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: CommandTeamspaceCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                is_archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                is_archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                is_archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                is_archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                is_archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTeamspaceCreateRequest }
            }
            output: { data?: CommandTeamspaceResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTeamspaceCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTeamspaceCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTeamspaceCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTeamspaceCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTeamspaceCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/teamspaces/:teamspace_gid': {
      $get:
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: CommandTeamspaceResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTeamspaceUpdateRequest } }
            output: { data?: CommandTeamspaceResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTeamspaceUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTeamspaceUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTeamspaceUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTeamspaceUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTeamspaceUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { teamspace_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamspace_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamspace_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamspace_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamspace_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamspace_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/teamspaces/:teamspace_gid/tickets': {
      $get:
        | {
            input: { param: { teamspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                type?: 'feature' | 'bug' | 'chore'
                work_stage?: string
                labels?: string
                assignee?: string
                releases?: string
                is_completed?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: CommandTicketCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                type?: 'feature' | 'bug' | 'chore'
                work_stage?: string
                labels?: string
                assignee?: string
                releases?: string
                is_completed?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                type?: 'feature' | 'bug' | 'chore'
                work_stage?: string
                labels?: string
                assignee?: string
                releases?: string
                is_completed?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                type?: 'feature' | 'bug' | 'chore'
                work_stage?: string
                labels?: string
                assignee?: string
                releases?: string
                is_completed?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                type?: 'feature' | 'bug' | 'chore'
                work_stage?: string
                labels?: string
                assignee?: string
                releases?: string
                is_completed?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                modified_since?: string
                type?: 'feature' | 'bug' | 'chore'
                work_stage?: string
                labels?: string
                assignee?: string
                releases?: string
                is_completed?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/tickets': {
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTicketCreateRequest }
            }
            output: { data?: CommandTicketResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTicketCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTicketCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTicketCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTicketCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CommandTicketCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/tickets/:ticket_gid': {
      $get:
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: CommandTicketResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketUpdateRequest } }
            output: { data?: CommandTicketResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { ticket_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ticket_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ticket_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ticket_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { ticket_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/tickets/:ticket_gid/labels/add': {
      $post:
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: { data?: CommandTicketResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/tickets/:ticket_gid/labels/remove': {
      $post:
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: { data?: CommandTicketResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTicketLabelsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/todos/:todo_gid': {
      $get:
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: CommandTodoResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoUpdateRequest } }
            output: { data?: CommandTodoResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { todo_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { todo_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { todo_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { todo_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { todo_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { todo_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { todo_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/command/tickets/:ticket_gid/todos': {
      $post:
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoCreateRequest } }
            output: { data?: CommandTodoResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { ticket_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CommandTodoCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/custom_field_settings': {
      $get:
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: CustomFieldSettingResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/custom_field_settings': {
      $get:
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: CustomFieldSettingResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/custom_field_settings': {
      $get:
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: CustomFieldSettingResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_gid/custom_field_settings': {
      $get:
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: CustomFieldSettingResponse[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/custom_fields': {
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CustomFieldCreateRequest }
            }
            output: { data?: CustomFieldResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CustomFieldCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CustomFieldCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CustomFieldCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CustomFieldCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CustomFieldCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/custom_fields/:custom_field_gid': {
      $get:
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: CustomFieldResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CustomFieldRequest } }
            output: { data?: CustomFieldResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CustomFieldRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CustomFieldRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CustomFieldRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CustomFieldRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CustomFieldRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { custom_field_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_field_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { custom_field_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { custom_field_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { custom_field_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { custom_field_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/custom_fields': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: CustomFieldResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/custom_fields/:custom_field_gid/enum_options': {
      $post:
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionRequest } }
            output: { data?: EnumOption }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/custom_fields/:custom_field_gid/enum_options/insert': {
      $post:
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionInsertRequest } }
            output: { data?: EnumOption }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionInsertRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionInsertRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionInsertRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionInsertRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { custom_field_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOptionInsertRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/enum_options/:enum_option_gid': {
      $put:
        | {
            input: { param: { enum_option_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOption } }
            output: { data?: EnumOption }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { enum_option_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOption } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { enum_option_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOption } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { enum_option_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOption } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { enum_option_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOption } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { enum_option_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: EnumOption } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/custom_types': {
      $get:
        | {
            input: {
              query: {
                opt_fields?: unknown
                project?: string
                workspace?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: CustomTypeResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                project?: string
                workspace?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                project?: string
                workspace?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                project?: string
                workspace?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                project?: string
                workspace?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                project?: string
                workspace?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/custom_types/:custom_type_gid': {
      $get:
        | {
            input: { param: { custom_type_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: CustomTypeResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { custom_type_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { custom_type_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { custom_type_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { custom_type_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { custom_type_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/events': {
      $get:
        | {
            input: {
              query: { opt_fields?: unknown; resource: string; sync?: string; opt_pretty?: unknown }
            }
            output: { data?: EventResponse[]; sync?: string; has_more?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { opt_fields?: unknown; resource: string; sync?: string; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { opt_fields?: unknown; resource: string; sync?: string; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { opt_fields?: unknown; resource: string; sync?: string; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { opt_fields?: unknown; resource: string; sync?: string; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { opt_fields?: unknown; resource: string; sync?: string; opt_pretty?: unknown }
            }
            output: { errors?: { message?: string }[]; sync?: string }
            outputFormat: 'json'
            status: 412
          }
        | {
            input: {
              query: { opt_fields?: unknown; resource: string; sync?: string; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/exports/graph': {
      $post:
        | {
            input: { json: { data?: GraphExportRequest } }
            output: { data?: GraphExportResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { data?: GraphExportRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { data?: GraphExportRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { data?: GraphExportRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { data?: GraphExportRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { data?: GraphExportRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/exports/resource': {
      $post:
        | {
            input: { json: { data?: ResourceExportRequest } }
            output: { data?: ResourceExportResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: { data?: ResourceExportRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { data?: ResourceExportRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { data?: ResourceExportRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { data?: ResourceExportRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { data?: ResourceExportRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goal_relationships/:goal_relationship_gid': {
      $get:
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: GoalRelationshipResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalRelationshipRequest } }
            output: { data?: GoalRelationshipResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalRelationshipRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalRelationshipRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalRelationshipRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalRelationshipRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_relationship_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalRelationshipRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goal_relationships': {
      $get:
        | {
            input: {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                supported_goal: string
                resource_subtype?: string
                opt_fields?: unknown
              }
            }
            output: { data?: GoalRelationshipCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                supported_goal: string
                resource_subtype?: string
                opt_fields?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                supported_goal: string
                resource_subtype?: string
                opt_fields?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                supported_goal: string
                resource_subtype?: string
                opt_fields?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                supported_goal: string
                resource_subtype?: string
                opt_fields?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                supported_goal: string
                resource_subtype?: string
                opt_fields?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/addSupportingRelationship': {
      $post:
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalAddSupportingRelationshipRequest } }
            output: { data?: GoalRelationshipResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalAddSupportingRelationshipRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalAddSupportingRelationshipRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalAddSupportingRelationshipRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalAddSupportingRelationshipRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalAddSupportingRelationshipRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/removeSupportingRelationship': {
      $post:
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: GoalRemoveSupportingRelationshipRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: GoalRemoveSupportingRelationshipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: GoalRemoveSupportingRelationshipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: GoalRemoveSupportingRelationshipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: GoalRemoveSupportingRelationshipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: GoalRemoveSupportingRelationshipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid': {
      $get:
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: GoalResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalUpdateRequest } }
            output: { data?: GoalResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals': {
      $get:
        | {
            input: {
              query: {
                portfolio?: string
                project?: string
                task?: string
                is_workspace_level?: string
                team?: string
                workspace?: string
                time_periods?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: GoalCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                portfolio?: string
                project?: string
                task?: string
                is_workspace_level?: string
                team?: string
                workspace?: string
                time_periods?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                portfolio?: string
                project?: string
                task?: string
                is_workspace_level?: string
                team?: string
                workspace?: string
                time_periods?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                portfolio?: string
                project?: string
                task?: string
                is_workspace_level?: string
                team?: string
                workspace?: string
                time_periods?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              query: {
                portfolio?: string
                project?: string
                task?: string
                is_workspace_level?: string
                team?: string
                workspace?: string
                time_periods?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                portfolio?: string
                project?: string
                task?: string
                is_workspace_level?: string
                team?: string
                workspace?: string
                time_periods?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                portfolio?: string
                project?: string
                task?: string
                is_workspace_level?: string
                team?: string
                workspace?: string
                time_periods?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: GoalRequest }
            }
            output: { data?: GoalResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: GoalRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: GoalRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: GoalRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: GoalRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: GoalRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: GoalRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/setMetric': {
      $post:
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricBase } }
            output: { data?: GoalResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/setMetricCurrentValue': {
      $post:
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricCurrentValueRequest } }
            output: { data?: GoalResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricCurrentValueRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricCurrentValueRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricCurrentValueRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricCurrentValueRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricCurrentValueRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: GoalMetricCurrentValueRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/addFollowers': {
      $post:
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: { data?: GoalResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/removeFollowers': {
      $post:
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: { data?: GoalResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/parentGoals': {
      $get:
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: GoalCompact[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/addCustomFieldSetting': {
      $post:
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: { data?: CustomFieldSettingResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/removeCustomFieldSetting': {
      $post:
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/jobs/:job_gid': {
      $get:
        | {
            input: { param: { job_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: JobCompact }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { job_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { job_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { job_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { job_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { job_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/memberships': {
      $get:
        | {
            input: {
              query: {
                parent?: string
                member?: string
                resource_subtype?: 'project_membership'
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: MembershipCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                parent?: string
                member?: string
                resource_subtype?: 'project_membership'
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                parent?: string
                member?: string
                resource_subtype?: 'project_membership'
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                parent?: string
                member?: string
                resource_subtype?: 'project_membership'
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                parent?: string
                member?: string
                resource_subtype?: 'project_membership'
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                parent?: string
                member?: string
                resource_subtype?: 'project_membership'
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_pretty?: unknown } } & {
              json: { data?: CreateMembershipRequest }
            }
            output: { data?: MembershipResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_pretty?: unknown } } & {
              json: { data?: CreateMembershipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_pretty?: unknown } } & {
              json: { data?: CreateMembershipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_pretty?: unknown } } & {
              json: { data?: CreateMembershipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_pretty?: unknown } } & {
              json: { data?: CreateMembershipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_pretty?: unknown } } & {
              json: { data?: CreateMembershipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/memberships/:membership_gid': {
      $get:
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: MembershipResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: MembershipRequest }
            }
            output: { data?: MembershipResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: MembershipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: MembershipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: MembershipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: MembershipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: MembershipRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { membership_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_gid/notifications': {
      $get:
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: NotificationResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_gid/notifications/markRead': {
      $post:
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: { data?: MarkNotificationsResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_gid/notifications/markUnread': {
      $post:
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: { data?: MarkNotificationsResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data: MarkNotificationsRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/ooo_entries/:ooo_entry_gid': {
      $get:
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: OooEntryResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: OooEntryBase } }
            output: { data?: OooEntryResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: OooEntryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: OooEntryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: OooEntryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: OooEntryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { ooo_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: OooEntryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { ooo_entry_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ooo_entry_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { ooo_entry_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { ooo_entry_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { ooo_entry_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { ooo_entry_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/ooo_entries': {
      $get:
        | {
            input: {
              query: {
                user: string
                workspace: string
                limit?: unknown
                offset?: string
                start_date?: string
                end_date?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: OooEntryResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                user: string
                workspace: string
                limit?: unknown
                offset?: string
                start_date?: string
                end_date?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                user: string
                workspace: string
                limit?: unknown
                offset?: string
                start_date?: string
                end_date?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                user: string
                workspace: string
                limit?: unknown
                offset?: string
                start_date?: string
                end_date?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                user: string
                workspace: string
                limit?: unknown
                offset?: string
                start_date?: string
                end_date?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                user: string
                workspace: string
                limit?: unknown
                offset?: string
                start_date?: string
                end_date?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OooEntryCreateRequest & { [key: string]: unknown } }
            }
            output: { data?: OooEntryResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OooEntryCreateRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OooEntryCreateRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OooEntryCreateRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OooEntryCreateRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OooEntryCreateRequest & { [key: string]: unknown } }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/organization_exports': {
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OrganizationExportRequest }
            }
            output: { data?: OrganizationExportCompact }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OrganizationExportRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OrganizationExportRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OrganizationExportRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OrganizationExportRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: OrganizationExportRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/organization_exports/:organization_export_gid': {
      $get:
        | {
            input: { param: { organization_export_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: OrganizationExportCompact }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization_export_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization_export_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { organization_export_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization_export_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization_export_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolio_memberships': {
      $get:
        | {
            input: {
              query: {
                opt_fields?: unknown
                portfolio?: string
                workspace?: string
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: DeprecatedPortfolioMembershipCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                portfolio?: string
                workspace?: string
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                portfolio?: string
                workspace?: string
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                portfolio?: string
                workspace?: string
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                portfolio?: string
                workspace?: string
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                portfolio?: string
                workspace?: string
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolio_memberships/:portfolio_membership_gid': {
      $get:
        | {
            input: { param: { portfolio_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: DeprecatedPortfolioMembershipCompact }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/portfolio_memberships': {
      $get:
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: DeprecatedPortfolioMembershipCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                owner?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: PortfolioCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                owner?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                owner?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                owner?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                owner?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                owner?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: PortfolioRequest }
            }
            output: { data?: PortfolioResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: PortfolioRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: PortfolioRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: PortfolioRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: PortfolioRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: PortfolioRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid': {
      $get:
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: PortfolioResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioUpdateRequest } }
            output: { data?: PortfolioResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/items': {
      $get:
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: PortfolioItemCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/addItem': {
      $post:
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioAddItemRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioAddItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioAddItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioAddItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioAddItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioAddItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/removeItem': {
      $post:
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioRemoveItemRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioRemoveItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioRemoveItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioRemoveItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioRemoveItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: PortfolioRemoveItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/addCustomFieldSetting': {
      $post:
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: { data?: CustomFieldSettingResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: AddCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/removeCustomFieldSetting': {
      $post:
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/addMembers': {
      $post:
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: { data?: PortfolioResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/removeMembers': {
      $post:
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: { data?: PortfolioResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/duplicate': {
      $post:
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioDuplicateRequest } }
            output: { data?: JobCompact }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: PortfolioDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/project_briefs/:project_brief_gid': {
      $get:
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: ProjectBriefResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 504
          }
      $put:
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: { data?: ProjectBriefResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_brief_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { project_brief_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_brief_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_brief_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_brief_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_brief_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_brief_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/project_briefs': {
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: { data?: ProjectBriefResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectBriefRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/project_memberships/:project_membership_gid': {
      $get:
        | {
            input: { param: { project_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: ProjectMembershipNormalResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/project_memberships': {
      $get:
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: ProjectMembershipCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                user?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/project_portfolio_settings/:project_portfolio_setting_gid': {
      $get:
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: ProjectPortfolioSettingResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectPortfolioSettingUpdateRequest } }
            output: { data?: ProjectPortfolioSettingResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectPortfolioSettingUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectPortfolioSettingUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectPortfolioSettingUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectPortfolioSettingUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_portfolio_setting_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectPortfolioSettingUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/project_portfolio_settings': {
      $get:
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: ProjectPortfolioSettingCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/portfolios/:portfolio_gid/project_portfolio_settings': {
      $get:
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: ProjectPortfolioSettingCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { portfolio_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/project_statuses/:project_status_gid': {
      $get:
        | {
            input: { param: { project_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: ProjectStatusResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { project_status_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_status_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_status_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_status_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_status_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_status_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/project_statuses': {
      $get:
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
              }
            }
            output: { data?: ProjectStatusCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                opt_fields?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectStatusRequest } }
            output: { data?: ProjectStatusResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/project_templates/:project_template_gid': {
      $get:
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: ProjectTemplateResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { project_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { project_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/project_templates': {
      $get:
        | {
            input: {
              query: {
                workspace?: string
                team?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: ProjectTemplateCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                workspace?: string
                team?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                workspace?: string
                team?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                workspace?: string
                team?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                workspace?: string
                team?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                workspace?: string
                team?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_gid/project_templates': {
      $get:
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: ProjectTemplateCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/project_templates/:project_template_gid/instantiateProject': {
      $post:
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectTemplateInstantiateProjectRequest } }
            output: { data?: JobCompact }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectTemplateInstantiateProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectTemplateInstantiateProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectTemplateInstantiateProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectTemplateInstantiateProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectTemplateInstantiateProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                team?: string
                archived?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: ProjectCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                team?: string
                archived?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                team?: string
                archived?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                team?: string
                archived?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                team?: string
                archived?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                team?: string
                archived?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: ProjectRequest }
            }
            output: { data?: ProjectResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: ProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: ProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: ProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: ProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: ProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid': {
      $get:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: ProjectResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectUpdateRequest } }
            output: { data?: ProjectResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/duplicate': {
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectDuplicateRequest } }
            output: { data?: JobCompact }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/projects': {
      $get:
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                include_inherited_projects?: string
              }
            }
            output: { data?: ProjectCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                include_inherited_projects?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                include_inherited_projects?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                include_inherited_projects?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                include_inherited_projects?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                include_inherited_projects?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_gid/projects': {
      $get:
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: ProjectCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: { data?: ProjectResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/projects': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: ProjectCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: { data?: ProjectResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/projects/search': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                sort_by?: 'due_date' | 'created_at' | 'completed_at' | 'modified_at' | 'relevance'
                sort_ascending?: string
                completed?: string
                'teams.any'?: string
                'owner.any'?: string
                'members.any'?: string
                'members.not'?: string
                'portfolios.any'?: string
                completed_on?: unknown
                'completed_on.before'?: string
                'completed_on.after'?: string
                'completed_at.before'?: string
                'completed_at.after'?: string
                created_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                'created_at.before'?: string
                'created_at.after'?: string
                due_on?: unknown
                'due_on.before'?: string
                'due_on.after'?: string
                'due_at.before'?: string
                'due_at.after'?: string
                start_on?: unknown
                'start_on.before'?: string
                'start_on.after'?: string
              }
            }
            output: { data?: ProjectCompact[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                sort_by?: 'due_date' | 'created_at' | 'completed_at' | 'modified_at' | 'relevance'
                sort_ascending?: string
                completed?: string
                'teams.any'?: string
                'owner.any'?: string
                'members.any'?: string
                'members.not'?: string
                'portfolios.any'?: string
                completed_on?: unknown
                'completed_on.before'?: string
                'completed_on.after'?: string
                'completed_at.before'?: string
                'completed_at.after'?: string
                created_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                'created_at.before'?: string
                'created_at.after'?: string
                due_on?: unknown
                'due_on.before'?: string
                'due_on.after'?: string
                'due_at.before'?: string
                'due_at.after'?: string
                start_on?: unknown
                'start_on.before'?: string
                'start_on.after'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                sort_by?: 'due_date' | 'created_at' | 'completed_at' | 'modified_at' | 'relevance'
                sort_ascending?: string
                completed?: string
                'teams.any'?: string
                'owner.any'?: string
                'members.any'?: string
                'members.not'?: string
                'portfolios.any'?: string
                completed_on?: unknown
                'completed_on.before'?: string
                'completed_on.after'?: string
                'completed_at.before'?: string
                'completed_at.after'?: string
                created_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                'created_at.before'?: string
                'created_at.after'?: string
                due_on?: unknown
                'due_on.before'?: string
                'due_on.after'?: string
                'due_at.before'?: string
                'due_at.after'?: string
                start_on?: unknown
                'start_on.before'?: string
                'start_on.after'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                sort_by?: 'due_date' | 'created_at' | 'completed_at' | 'modified_at' | 'relevance'
                sort_ascending?: string
                completed?: string
                'teams.any'?: string
                'owner.any'?: string
                'members.any'?: string
                'members.not'?: string
                'portfolios.any'?: string
                completed_on?: unknown
                'completed_on.before'?: string
                'completed_on.after'?: string
                'completed_at.before'?: string
                'completed_at.after'?: string
                created_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                'created_at.before'?: string
                'created_at.after'?: string
                due_on?: unknown
                'due_on.before'?: string
                'due_on.after'?: string
                'due_at.before'?: string
                'due_at.after'?: string
                start_on?: unknown
                'start_on.before'?: string
                'start_on.after'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                sort_by?: 'due_date' | 'created_at' | 'completed_at' | 'modified_at' | 'relevance'
                sort_ascending?: string
                completed?: string
                'teams.any'?: string
                'owner.any'?: string
                'members.any'?: string
                'members.not'?: string
                'portfolios.any'?: string
                completed_on?: unknown
                'completed_on.before'?: string
                'completed_on.after'?: string
                'completed_at.before'?: string
                'completed_at.after'?: string
                created_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                'created_at.before'?: string
                'created_at.after'?: string
                due_on?: unknown
                'due_on.before'?: string
                'due_on.after'?: string
                'due_at.before'?: string
                'due_at.after'?: string
                start_on?: unknown
                'start_on.before'?: string
                'start_on.after'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                sort_by?: 'due_date' | 'created_at' | 'completed_at' | 'modified_at' | 'relevance'
                sort_ascending?: string
                completed?: string
                'teams.any'?: string
                'owner.any'?: string
                'members.any'?: string
                'members.not'?: string
                'portfolios.any'?: string
                completed_on?: unknown
                'completed_on.before'?: string
                'completed_on.after'?: string
                'completed_at.before'?: string
                'completed_at.after'?: string
                created_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                'created_at.before'?: string
                'created_at.after'?: string
                due_on?: unknown
                'due_on.before'?: string
                'due_on.after'?: string
                'due_at.before'?: string
                'due_at.after'?: string
                start_on?: unknown
                'start_on.before'?: string
                'start_on.after'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                sort_by?: 'due_date' | 'created_at' | 'completed_at' | 'modified_at' | 'relevance'
                sort_ascending?: string
                completed?: string
                'teams.any'?: string
                'owner.any'?: string
                'members.any'?: string
                'members.not'?: string
                'portfolios.any'?: string
                completed_on?: unknown
                'completed_on.before'?: string
                'completed_on.after'?: string
                'completed_at.before'?: string
                'completed_at.after'?: string
                created_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                'created_at.before'?: string
                'created_at.after'?: string
                due_on?: unknown
                'due_on.before'?: string
                'due_on.after'?: string
                'due_at.before'?: string
                'due_at.after'?: string
                start_on?: unknown
                'start_on.before'?: string
                'start_on.after'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/addCustomFieldSetting': {
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: { data?: CustomFieldSettingResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/removeCustomFieldSetting': {
      $post:
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/task_counts': {
      $get:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TaskCountResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/addMembers': {
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: { data?: ProjectResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/removeMembers': {
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: { data?: ProjectResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveMembersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/addFollowers': {
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddFollowersRequest } }
            output: { data?: ProjectResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/removeFollowers': {
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveFollowersRequest } }
            output: { data?: ProjectResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RemoveFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/saveAsTemplate': {
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectSaveAsTemplateRequest } }
            output: { data?: JobCompact }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectSaveAsTemplateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectSaveAsTemplateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectSaveAsTemplateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectSaveAsTemplateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: ProjectSaveAsTemplateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/rollup': {
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: JobCompact }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/rates': {
      $get:
        | {
            input: {
              query: {
                parent?: string
                resource?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: RateOrPlaceholderCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                parent?: string
                resource?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                parent?: string
                resource?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                parent?: string
                resource?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              query: {
                parent?: string
                resource?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                parent?: string
                resource?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                parent?: string
                resource?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RateRequest }
            }
            output: { data?: RateResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/rates/:rate_gid': {
      $get:
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: RateResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RateUpdateRequest } }
            output: { data?: RateResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RateUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RateUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RateUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RateUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RateUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { rate_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RateUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { rate_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { rate_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { rate_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { rate_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { rate_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { rate_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { rate_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/reactions': {
      $get:
        | {
            input: {
              query: {
                target: string
                emoji_base: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: ReactionCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                target: string
                emoji_base: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                target: string
                emoji_base: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                target: string
                emoji_base: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                target: string
                emoji_base: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                target: string
                emoji_base: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tables/:table_gid/records': {
      $get:
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                modified_since?: string
                sort_by?: 'created_at'
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: RecordItemCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                modified_since?: string
                sort_by?: 'created_at'
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                modified_since?: string
                sort_by?: 'created_at'
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                modified_since?: string
                sort_by?: 'created_at'
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                modified_since?: string
                sort_by?: 'created_at'
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                modified_since?: string
                sort_by?: 'created_at'
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                modified_since?: string
                sort_by?: 'created_at'
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/records/search': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'tables.any'?: string
                'tables.not'?: string
                'tables.all'?: string
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                sort_by?: 'created_at' | 'modified_at'
                sort_ascending?: string
              }
            }
            output: { data?: RecordItemCompact[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'tables.any'?: string
                'tables.not'?: string
                'tables.all'?: string
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                sort_by?: 'created_at' | 'modified_at'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'tables.any'?: string
                'tables.not'?: string
                'tables.all'?: string
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                sort_by?: 'created_at' | 'modified_at'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'tables.any'?: string
                'tables.not'?: string
                'tables.all'?: string
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                sort_by?: 'created_at' | 'modified_at'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'tables.any'?: string
                'tables.not'?: string
                'tables.all'?: string
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                sort_by?: 'created_at' | 'modified_at'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'tables.any'?: string
                'tables.not'?: string
                'tables.all'?: string
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                sort_by?: 'created_at' | 'modified_at'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'tables.any'?: string
                'tables.not'?: string
                'tables.all'?: string
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                sort_by?: 'created_at' | 'modified_at'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/records': {
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RecordItemRequest }
            }
            output: { data?: RecordItemResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RecordItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RecordItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RecordItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RecordItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RecordItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RecordItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RecordItemRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/records/:record_gid': {
      $get:
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: RecordItemResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RecordItemUpdateRequest } }
            output: { data?: RecordItemResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RecordItemUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RecordItemUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RecordItemUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RecordItemUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RecordItemUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RecordItemUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { record_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { record_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { record_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { record_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { record_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { record_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { record_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/roles': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: RbacRoleCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                archived?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RbacRoleRequest }
            }
            output: { data?: RbacRoleResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RbacRoleRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RbacRoleRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RbacRoleRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RbacRoleRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: RbacRoleRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/roles/:role_gid': {
      $get:
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: RbacRoleResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RbacRoleUpdateRequest } }
            output: { data?: RbacRoleResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RbacRoleUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RbacRoleUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RbacRoleUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RbacRoleUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { role_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: RbacRoleUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { role_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { role_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { role_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { role_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { role_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { role_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/rule_triggers/:rule_trigger_gid/run': {
      $post:
        | {
            input: { param: { rule_trigger_gid: string } } & { json: { data?: RuleTriggerRequest } }
            output: { data?: RuleTriggerResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { rule_trigger_gid: string } } & { json: { data?: RuleTriggerRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { rule_trigger_gid: string } } & { json: { data?: RuleTriggerRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { rule_trigger_gid: string } } & { json: { data?: RuleTriggerRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { rule_trigger_gid: string } } & { json: { data?: RuleTriggerRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { rule_trigger_gid: string } } & { json: { data?: RuleTriggerRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { rule_trigger_gid: string } } & { json: { data?: RuleTriggerRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sections/:section_gid': {
      $get:
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: SectionResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: { data?: SectionResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { section_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/sections': {
      $get:
        | {
            input: { param: { project_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: SectionCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: { data?: SectionResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: SectionRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sections/:section_gid/addTask': {
      $post:
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: SectionTaskInsertRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: SectionTaskInsertRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: SectionTaskInsertRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: SectionTaskInsertRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: SectionTaskInsertRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { section_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: SectionTaskInsertRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/sections/insert': {
      $post:
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ProjectSectionInsertRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ProjectSectionInsertRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ProjectSectionInsertRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ProjectSectionInsertRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ProjectSectionInsertRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ProjectSectionInsertRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/status_updates/:status_update_gid': {
      $get:
        | {
            input: { param: { status_update_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: StatusUpdateResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { status_update_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { status_update_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { status_update_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { status_update_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { status_update_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { status_update_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { status_update_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { status_update_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { status_update_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { status_update_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { status_update_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/status_updates': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                created_since?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: StatusUpdateCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                created_since?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                created_since?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                created_since?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                created_since?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                parent: string
                created_since?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: StatusUpdateRequest }
            }
            output: { data?: StatusUpdateResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: StatusUpdateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: StatusUpdateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: StatusUpdateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: StatusUpdateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: StatusUpdateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/stories/:story_gid': {
      $get:
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: StoryResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryUpdateRequest } }
            output: { data?: StoryResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { story_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { story_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { story_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { story_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { story_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { story_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { story_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/stories': {
      $get:
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: StoryCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskStoryCreateRequest } }
            output: { data?: StoryResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskStoryCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskStoryCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskStoryCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskStoryCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskStoryCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/records/:record_gid/stories': {
      $get:
        | {
            input: { param: { record_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: StoryCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { record_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { record_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { record_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { record_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { record_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: { data?: StoryResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { record_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/goals/:goal_gid/stories': {
      $get:
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: StoryCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                created_after?: string
                resource_subtype?: 'comment_added'
                sort_ascending?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: { data?: StoryResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { goal_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: StoryBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/tables': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TableCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tables': {
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TableRequest }
            }
            output: { data?: TableResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TableRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TableRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TableRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TableRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TableRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TableRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tables/:table_gid': {
      $get:
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TableResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TableUpdateRequest } }
            output: { data?: TableResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TableUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TableUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TableUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TableUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TableUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TableUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tables/:table_gid/addCustomFieldSetting': {
      $post:
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: { data?: CustomFieldTableSettingResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { table_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: AddCustomFieldSettingRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tables/:table_gid/removeCustomFieldSetting': {
      $post:
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { table_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: RemoveCustomFieldSettingRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tables/:table_gid/getCustomFieldSettings': {
      $get:
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: CustomFieldTableSettingResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tables/:table_gid/custom_field_settings': {
      $get:
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: CustomFieldTableSettingResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { table_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tags': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TagCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TagCreateRequest }
            }
            output: { data?: TagResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TagCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TagCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TagCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TagCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TagCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tags/:tag_gid': {
      $get:
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TagResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagBase } }
            output: { data?: TagResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagBase } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { tag_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tag_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tag_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tag_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tag_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/tags': {
      $get:
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TagCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/tags': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TagCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagCreateTagForWorkspaceRequest } }
            output: { data?: TagResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagCreateTagForWorkspaceRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagCreateTagForWorkspaceRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagCreateTagForWorkspaceRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagCreateTagForWorkspaceRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TagCreateTagForWorkspaceRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/task_templates': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                project?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TaskTemplateCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                project?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                project?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                project?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                project?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                project?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/task_templates/:task_template_gid': {
      $get:
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TaskTemplateResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { task_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { task_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_template_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/task_templates/:task_template_gid/instantiateTask': {
      $post:
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskTemplateInstantiateTaskRequest } }
            output: { data?: JobCompact }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskTemplateInstantiateTaskRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskTemplateInstantiateTaskRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskTemplateInstantiateTaskRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskTemplateInstantiateTaskRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_template_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskTemplateInstantiateTaskRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                assignee?: string
                project?: string
                section?: string
                workspace?: string
                completed_since?: string
                modified_since?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TaskCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                assignee?: string
                project?: string
                section?: string
                workspace?: string
                completed_since?: string
                modified_since?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                assignee?: string
                project?: string
                section?: string
                workspace?: string
                completed_since?: string
                modified_since?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                assignee?: string
                project?: string
                section?: string
                workspace?: string
                completed_since?: string
                modified_since?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                assignee?: string
                project?: string
                section?: string
                workspace?: string
                completed_since?: string
                modified_since?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                assignee?: string
                project?: string
                section?: string
                workspace?: string
                completed_since?: string
                modified_since?: string
                custom_type?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TaskCreateRequest }
            }
            output: { data?: TaskResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TaskCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TaskCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TaskCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TaskCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TaskCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid': {
      $get:
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TaskResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskUpdateRequest } }
            output: { data?: TaskResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/duplicate': {
      $post:
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskDuplicateRequest } }
            output: { data?: JobCompact }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskDuplicateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/projects/:project_gid/tasks': {
      $get:
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TaskCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { project_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sections/:section_gid/tasks': {
      $get:
        | {
            input: { param: { section_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                completed_since?: string
              }
            }
            output: { data?: TaskCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { section_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                completed_since?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { section_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                completed_since?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { section_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                completed_since?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { section_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                completed_since?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { section_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                completed_since?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tags/:tag_gid/tasks': {
      $get:
        | {
            input: { param: { tag_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TaskCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tag_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/user_task_lists/:user_task_list_gid/tasks': {
      $get:
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TaskCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: {
                opt_fields?: unknown
                completed_since?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/subtasks': {
      $get:
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TaskCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskCreateRequest } }
            output: { data?: TaskResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskCreateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/setParent': {
      $post:
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskSetParentRequest } }
            output: { data?: TaskResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskSetParentRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskSetParentRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskSetParentRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskSetParentRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskSetParentRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/dependencies': {
      $get:
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TaskCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/addDependencies': {
      $post:
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest & DependencyTypeRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/removeDependencies': {
      $post:
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependenciesRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/dependents': {
      $get:
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TaskCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/addDependents': {
      $post:
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest & DependencyTypeRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest & DependencyTypeRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/removeDependents': {
      $post:
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: ModifyDependentsRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/addProject': {
      $post:
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddProjectRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/removeProject': {
      $post:
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveProjectRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveProjectRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/addTag': {
      $post:
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddTagRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddTagRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddTagRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddTagRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddTagRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskAddTagRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/removeTag': {
      $post:
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveTagRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveTagRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveTagRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveTagRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveTagRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TaskRemoveTagRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/addFollowers': {
      $post:
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: { data?: TaskResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskAddFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/removeFollowers': {
      $post:
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskRemoveFollowersRequest } }
            output: { data?: TaskResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskRemoveFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskRemoveFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskRemoveFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskRemoveFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TaskRemoveFollowersRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/rollup': {
      $post:
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: JobCompact }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/tasks/custom_id/:custom_id': {
      $get:
        | {
            input: { param: { workspace_gid: string; custom_id: string } }
            output: { data?: TaskResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string; custom_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string; custom_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string; custom_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string; custom_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string; custom_id: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/tasks/search': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                resource_subtype?: 'default_task' | 'milestone' | 'approval' | 'custom'
                'assignee.any'?: string
                'assignee.not'?: string
                'portfolios.any'?: string
                'projects.any'?: string
                'projects.not'?: string
                'projects.all'?: string
                'sections.any'?: string
                'sections.not'?: string
                'sections.all'?: string
                'tags.any'?: string
                'tags.not'?: string
                'tags.all'?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'created_by.any'?: string
                'created_by.not'?: string
                'assigned_by.any'?: string
                'assigned_by.not'?: string
                'liked_by.not'?: string
                'commented_on_by.not'?: string
                'due_on.before'?: string
                'due_on.after'?: string
                due_on?: unknown
                'due_at.before'?: string
                'due_at.after'?: string
                'start_on.before'?: string
                'start_on.after'?: string
                start_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                'completed_on.before'?: string
                'completed_on.after'?: string
                completed_on?: unknown
                'completed_at.before'?: string
                'completed_at.after'?: string
                'modified_on.before'?: string
                'modified_on.after'?: string
                modified_on?: unknown
                'modified_at.before'?: string
                'modified_at.after'?: string
                is_blocking?: string
                is_blocked?: string
                has_attachment?: string
                completed?: string
                is_subtask?: string
                sort_by?:
                  | 'due_date'
                  | 'created_at'
                  | 'completed_at'
                  | 'likes'
                  | 'modified_at'
                  | 'relevance'
                sort_ascending?: string
              }
            }
            output: { data?: TaskCompact[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                resource_subtype?: 'default_task' | 'milestone' | 'approval' | 'custom'
                'assignee.any'?: string
                'assignee.not'?: string
                'portfolios.any'?: string
                'projects.any'?: string
                'projects.not'?: string
                'projects.all'?: string
                'sections.any'?: string
                'sections.not'?: string
                'sections.all'?: string
                'tags.any'?: string
                'tags.not'?: string
                'tags.all'?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'created_by.any'?: string
                'created_by.not'?: string
                'assigned_by.any'?: string
                'assigned_by.not'?: string
                'liked_by.not'?: string
                'commented_on_by.not'?: string
                'due_on.before'?: string
                'due_on.after'?: string
                due_on?: unknown
                'due_at.before'?: string
                'due_at.after'?: string
                'start_on.before'?: string
                'start_on.after'?: string
                start_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                'completed_on.before'?: string
                'completed_on.after'?: string
                completed_on?: unknown
                'completed_at.before'?: string
                'completed_at.after'?: string
                'modified_on.before'?: string
                'modified_on.after'?: string
                modified_on?: unknown
                'modified_at.before'?: string
                'modified_at.after'?: string
                is_blocking?: string
                is_blocked?: string
                has_attachment?: string
                completed?: string
                is_subtask?: string
                sort_by?:
                  | 'due_date'
                  | 'created_at'
                  | 'completed_at'
                  | 'likes'
                  | 'modified_at'
                  | 'relevance'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                resource_subtype?: 'default_task' | 'milestone' | 'approval' | 'custom'
                'assignee.any'?: string
                'assignee.not'?: string
                'portfolios.any'?: string
                'projects.any'?: string
                'projects.not'?: string
                'projects.all'?: string
                'sections.any'?: string
                'sections.not'?: string
                'sections.all'?: string
                'tags.any'?: string
                'tags.not'?: string
                'tags.all'?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'created_by.any'?: string
                'created_by.not'?: string
                'assigned_by.any'?: string
                'assigned_by.not'?: string
                'liked_by.not'?: string
                'commented_on_by.not'?: string
                'due_on.before'?: string
                'due_on.after'?: string
                due_on?: unknown
                'due_at.before'?: string
                'due_at.after'?: string
                'start_on.before'?: string
                'start_on.after'?: string
                start_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                'completed_on.before'?: string
                'completed_on.after'?: string
                completed_on?: unknown
                'completed_at.before'?: string
                'completed_at.after'?: string
                'modified_on.before'?: string
                'modified_on.after'?: string
                modified_on?: unknown
                'modified_at.before'?: string
                'modified_at.after'?: string
                is_blocking?: string
                is_blocked?: string
                has_attachment?: string
                completed?: string
                is_subtask?: string
                sort_by?:
                  | 'due_date'
                  | 'created_at'
                  | 'completed_at'
                  | 'likes'
                  | 'modified_at'
                  | 'relevance'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                resource_subtype?: 'default_task' | 'milestone' | 'approval' | 'custom'
                'assignee.any'?: string
                'assignee.not'?: string
                'portfolios.any'?: string
                'projects.any'?: string
                'projects.not'?: string
                'projects.all'?: string
                'sections.any'?: string
                'sections.not'?: string
                'sections.all'?: string
                'tags.any'?: string
                'tags.not'?: string
                'tags.all'?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'created_by.any'?: string
                'created_by.not'?: string
                'assigned_by.any'?: string
                'assigned_by.not'?: string
                'liked_by.not'?: string
                'commented_on_by.not'?: string
                'due_on.before'?: string
                'due_on.after'?: string
                due_on?: unknown
                'due_at.before'?: string
                'due_at.after'?: string
                'start_on.before'?: string
                'start_on.after'?: string
                start_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                'completed_on.before'?: string
                'completed_on.after'?: string
                completed_on?: unknown
                'completed_at.before'?: string
                'completed_at.after'?: string
                'modified_on.before'?: string
                'modified_on.after'?: string
                modified_on?: unknown
                'modified_at.before'?: string
                'modified_at.after'?: string
                is_blocking?: string
                is_blocked?: string
                has_attachment?: string
                completed?: string
                is_subtask?: string
                sort_by?:
                  | 'due_date'
                  | 'created_at'
                  | 'completed_at'
                  | 'likes'
                  | 'modified_at'
                  | 'relevance'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                resource_subtype?: 'default_task' | 'milestone' | 'approval' | 'custom'
                'assignee.any'?: string
                'assignee.not'?: string
                'portfolios.any'?: string
                'projects.any'?: string
                'projects.not'?: string
                'projects.all'?: string
                'sections.any'?: string
                'sections.not'?: string
                'sections.all'?: string
                'tags.any'?: string
                'tags.not'?: string
                'tags.all'?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'created_by.any'?: string
                'created_by.not'?: string
                'assigned_by.any'?: string
                'assigned_by.not'?: string
                'liked_by.not'?: string
                'commented_on_by.not'?: string
                'due_on.before'?: string
                'due_on.after'?: string
                due_on?: unknown
                'due_at.before'?: string
                'due_at.after'?: string
                'start_on.before'?: string
                'start_on.after'?: string
                start_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                'completed_on.before'?: string
                'completed_on.after'?: string
                completed_on?: unknown
                'completed_at.before'?: string
                'completed_at.after'?: string
                'modified_on.before'?: string
                'modified_on.after'?: string
                modified_on?: unknown
                'modified_at.before'?: string
                'modified_at.after'?: string
                is_blocking?: string
                is_blocked?: string
                has_attachment?: string
                completed?: string
                is_subtask?: string
                sort_by?:
                  | 'due_date'
                  | 'created_at'
                  | 'completed_at'
                  | 'likes'
                  | 'modified_at'
                  | 'relevance'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                text?: string
                resource_subtype?: 'default_task' | 'milestone' | 'approval' | 'custom'
                'assignee.any'?: string
                'assignee.not'?: string
                'portfolios.any'?: string
                'projects.any'?: string
                'projects.not'?: string
                'projects.all'?: string
                'sections.any'?: string
                'sections.not'?: string
                'sections.all'?: string
                'tags.any'?: string
                'tags.not'?: string
                'tags.all'?: string
                'teams.any'?: string
                'followers.any'?: string
                'followers.not'?: string
                'created_by.any'?: string
                'created_by.not'?: string
                'assigned_by.any'?: string
                'assigned_by.not'?: string
                'liked_by.not'?: string
                'commented_on_by.not'?: string
                'due_on.before'?: string
                'due_on.after'?: string
                due_on?: unknown
                'due_at.before'?: string
                'due_at.after'?: string
                'start_on.before'?: string
                'start_on.after'?: string
                start_on?: unknown
                'created_on.before'?: string
                'created_on.after'?: string
                created_on?: unknown
                'created_at.before'?: string
                'created_at.after'?: string
                'completed_on.before'?: string
                'completed_on.after'?: string
                completed_on?: unknown
                'completed_at.before'?: string
                'completed_at.after'?: string
                'modified_on.before'?: string
                'modified_on.after'?: string
                modified_on?: unknown
                'modified_at.before'?: string
                'modified_at.after'?: string
                is_blocking?: string
                is_blocked?: string
                has_attachment?: string
                completed?: string
                is_subtask?: string
                sort_by?:
                  | 'due_date'
                  | 'created_at'
                  | 'completed_at'
                  | 'likes'
                  | 'modified_at'
                  | 'relevance'
                sort_ascending?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/team_memberships/:team_membership_gid': {
      $get:
        | {
            input: { param: { team_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TeamMembershipCompact }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/team_memberships': {
      $get:
        | {
            input: {
              query: {
                team?: string
                user?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TeamMembershipCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                team?: string
                user?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                team?: string
                user?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                team?: string
                user?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                team?: string
                user?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                team?: string
                user?: string
                workspace?: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_gid/team_memberships': {
      $get:
        | {
            input: { param: { team_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TeamMembershipCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_gid/team_memberships': {
      $get:
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TeamMembershipCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams': {
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TeamRequest }
            }
            output: { data?: TeamResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TeamRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TeamRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TeamRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TeamRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TeamRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_gid': {
      $get:
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TeamResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamRequest } }
            output: { data?: TeamResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/teams': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TeamCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_gid/teams': {
      $get:
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                organization: string
              }
            }
            output: { data?: TeamCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                organization: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                organization: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                organization: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                organization: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                organization: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_gid/addUser': {
      $post:
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamAddUserRequest } }
            output: { data?: TeamMembershipCompact }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamAddUserRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamAddUserRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamAddUserRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamAddUserRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TeamAddUserRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_gid/removeUser': {
      $post:
        | {
            input: { param: { team_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TeamRemoveUserRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TeamRemoveUserRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TeamRemoveUserRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TeamRemoveUserRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TeamRemoveUserRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: TeamRemoveUserRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/time_periods/:time_period_gid': {
      $get:
        | {
            input: { param: { time_period_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TimePeriodBase }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { time_period_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { time_period_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { time_period_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { time_period_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { time_period_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/time_periods': {
      $get:
        | {
            input: {
              query: {
                start_on?: string
                end_on?: string
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: TimePeriodCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start_on?: string
                end_on?: string
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                start_on?: string
                end_on?: string
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                start_on?: string
                end_on?: string
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                start_on?: string
                end_on?: string
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                start_on?: string
                end_on?: string
                workspace: string
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/time_tracking_categories/:time_tracking_category_gid': {
      $get:
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TimeTrackingCategoryResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TimeTrackingCategoryUpdateRequest } }
            output: { data?: TimeTrackingCategoryResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TimeTrackingCategoryUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TimeTrackingCategoryUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TimeTrackingCategoryUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TimeTrackingCategoryUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: TimeTrackingCategoryUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/time_tracking_categories/:time_tracking_category_gid/time_tracking_entries': {
      $get:
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: {
                start_date?: string
                end_date?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TimeTrackingEntryCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: {
                start_date?: string
                end_date?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: {
                start_date?: string
                end_date?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: {
                start_date?: string
                end_date?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: {
                start_date?: string
                end_date?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { time_tracking_category_gid: string } } & {
              query: {
                start_date?: string
                end_date?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/time_tracking_categories': {
      $get:
        | {
            input: {
              query: {
                workspace: string
                is_archived?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TimeTrackingCategoryCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                workspace: string
                is_archived?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                workspace: string
                is_archived?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                workspace: string
                is_archived?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                workspace: string
                is_archived?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                workspace: string
                is_archived?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TimeTrackingCategoryCreateRequest }
            }
            output: { data?: TimeTrackingCategoryResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TimeTrackingCategoryCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TimeTrackingCategoryCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TimeTrackingCategoryCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TimeTrackingCategoryCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: TimeTrackingCategoryCreateRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tasks/:task_gid/time_tracking_entries': {
      $get:
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TimeTrackingEntryCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: {
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CreateTimeTrackingEntryRequest } }
            output: { data?: TimeTrackingEntryBase }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CreateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CreateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CreateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CreateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CreateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { task_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: CreateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/time_tracking_entries/:time_tracking_entry_gid': {
      $get:
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TimeTrackingEntryBase }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimeTrackingEntryRequest } }
            output: { data?: TimeTrackingEntryBase }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimeTrackingEntryRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { time_tracking_entry_gid: string } } & {
              query: { opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/time_tracking_entries': {
      $get:
        | {
            input: {
              query: {
                task?: string
                attributable_to?: string
                portfolio?: string
                user?: string
                assignee?: string
                workspace?: string
                entered_on_start_date?: string
                entered_on_end_date?: string
                timesheet_approval_status?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TimeTrackingEntryCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                task?: string
                attributable_to?: string
                portfolio?: string
                user?: string
                assignee?: string
                workspace?: string
                entered_on_start_date?: string
                entered_on_end_date?: string
                timesheet_approval_status?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                task?: string
                attributable_to?: string
                portfolio?: string
                user?: string
                assignee?: string
                workspace?: string
                entered_on_start_date?: string
                entered_on_end_date?: string
                timesheet_approval_status?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                task?: string
                attributable_to?: string
                portfolio?: string
                user?: string
                assignee?: string
                workspace?: string
                entered_on_start_date?: string
                entered_on_end_date?: string
                timesheet_approval_status?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              query: {
                task?: string
                attributable_to?: string
                portfolio?: string
                user?: string
                assignee?: string
                workspace?: string
                entered_on_start_date?: string
                entered_on_end_date?: string
                timesheet_approval_status?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                task?: string
                attributable_to?: string
                portfolio?: string
                user?: string
                assignee?: string
                workspace?: string
                entered_on_start_date?: string
                entered_on_end_date?: string
                timesheet_approval_status?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                task?: string
                attributable_to?: string
                portfolio?: string
                user?: string
                assignee?: string
                workspace?: string
                entered_on_start_date?: string
                entered_on_end_date?: string
                timesheet_approval_status?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/timesheet_approval_statuses/:timesheet_approval_status_gid': {
      $get:
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: TimesheetApprovalStatusResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimesheetApprovalStatusRequest } }
            output: { data?: TimesheetApprovalStatusResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimesheetApprovalStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimesheetApprovalStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimesheetApprovalStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimesheetApprovalStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimesheetApprovalStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { timesheet_approval_status_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UpdateTimesheetApprovalStatusRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/timesheet_approval_statuses': {
      $get:
        | {
            input: {
              query: {
                workspace: string
                user?: string
                from_date?: string
                to_date?: string
                approval_statuses?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: TimesheetApprovalStatusCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                workspace: string
                user?: string
                from_date?: string
                to_date?: string
                approval_statuses?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                workspace: string
                user?: string
                from_date?: string
                to_date?: string
                approval_statuses?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                workspace: string
                user?: string
                from_date?: string
                to_date?: string
                approval_statuses?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                workspace: string
                user?: string
                from_date?: string
                to_date?: string
                approval_statuses?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                workspace: string
                user?: string
                from_date?: string
                to_date?: string
                approval_statuses?: string
                limit?: unknown
                offset?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CreateTimesheetApprovalStatusRequest }
            }
            output: { data?: TimesheetApprovalStatusResponse }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CreateTimesheetApprovalStatusRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CreateTimesheetApprovalStatusRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CreateTimesheetApprovalStatusRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CreateTimesheetApprovalStatusRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CreateTimesheetApprovalStatusRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: CreateTimesheetApprovalStatusRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/typeahead': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                resource_type:
                  | 'actor'
                  | 'agent'
                  | 'custom_field'
                  | 'goal'
                  | 'project'
                  | 'project_template'
                  | 'portfolio'
                  | 'tag'
                  | 'task'
                  | 'team'
                  | 'user'
                type?: 'custom_field' | 'portfolio' | 'project' | 'tag' | 'task' | 'user'
                query?: string
                count?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: AsanaNamedResource[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                resource_type:
                  | 'actor'
                  | 'agent'
                  | 'custom_field'
                  | 'goal'
                  | 'project'
                  | 'project_template'
                  | 'portfolio'
                  | 'tag'
                  | 'task'
                  | 'team'
                  | 'user'
                type?: 'custom_field' | 'portfolio' | 'project' | 'tag' | 'task' | 'user'
                query?: string
                count?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                resource_type:
                  | 'actor'
                  | 'agent'
                  | 'custom_field'
                  | 'goal'
                  | 'project'
                  | 'project_template'
                  | 'portfolio'
                  | 'tag'
                  | 'task'
                  | 'team'
                  | 'user'
                type?: 'custom_field' | 'portfolio' | 'project' | 'tag' | 'task' | 'user'
                query?: string
                count?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                resource_type:
                  | 'actor'
                  | 'agent'
                  | 'custom_field'
                  | 'goal'
                  | 'project'
                  | 'project_template'
                  | 'portfolio'
                  | 'tag'
                  | 'task'
                  | 'team'
                  | 'user'
                type?: 'custom_field' | 'portfolio' | 'project' | 'tag' | 'task' | 'user'
                query?: string
                count?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                resource_type:
                  | 'actor'
                  | 'agent'
                  | 'custom_field'
                  | 'goal'
                  | 'project'
                  | 'project_template'
                  | 'portfolio'
                  | 'tag'
                  | 'task'
                  | 'team'
                  | 'user'
                type?: 'custom_field' | 'portfolio' | 'project' | 'tag' | 'task' | 'user'
                query?: string
                count?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: {
                opt_fields?: unknown
                resource_type:
                  | 'actor'
                  | 'agent'
                  | 'custom_field'
                  | 'goal'
                  | 'project'
                  | 'project_template'
                  | 'portfolio'
                  | 'tag'
                  | 'task'
                  | 'team'
                  | 'user'
                type?: 'custom_field' | 'portfolio' | 'project' | 'tag' | 'task' | 'user'
                query?: string
                count?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/user_task_lists/:user_task_list_gid': {
      $get:
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: UserTaskListCompact }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_task_list_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_gid/user_task_list': {
      $get:
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace: string }
            }
            output: { data?: UserTaskListCompact }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users': {
      $get:
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace?: string
                team?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: UserCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace?: string
                team?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace?: string
                team?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace?: string
                team?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace?: string
                team?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                workspace?: string
                team?: string
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_gid': {
      $get:
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            }
            output: { data?: UserResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            } & { json: { data?: UserUpdateRequest } }
            output: { data?: UserResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            } & { json: { data?: UserUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            } & { json: { data?: UserUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            } & { json: { data?: UserUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            } & { json: { data?: UserUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; workspace?: string }
            } & { json: { data?: UserUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_gid/favorites': {
      $get:
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                resource_type:
                  | 'portfolio'
                  | 'project'
                  | 'tag'
                  | 'task'
                  | 'user'
                  | 'project_template'
                workspace: string
              }
            }
            output: { data?: AsanaNamedResource[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                resource_type:
                  | 'portfolio'
                  | 'project'
                  | 'tag'
                  | 'task'
                  | 'user'
                  | 'project_template'
                workspace: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                resource_type:
                  | 'portfolio'
                  | 'project'
                  | 'tag'
                  | 'task'
                  | 'user'
                  | 'project_template'
                workspace: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                resource_type:
                  | 'portfolio'
                  | 'project'
                  | 'tag'
                  | 'task'
                  | 'user'
                  | 'project_template'
                workspace: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                resource_type:
                  | 'portfolio'
                  | 'project'
                  | 'tag'
                  | 'task'
                  | 'user'
                  | 'project_template'
                workspace: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
                resource_type:
                  | 'portfolio'
                  | 'project'
                  | 'tag'
                  | 'task'
                  | 'user'
                  | 'project_template'
                workspace: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_gid/users': {
      $get:
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: { data?: UserCompact[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/users': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: { data?: UserCompact[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown; offset?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/users/:user_gid': {
      $get:
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: UserResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UserUpdateRequest } }
            output: { data?: UserResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UserUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UserUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UserUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UserUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string; user_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: UserUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/webhooks': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                resource?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: { data?: WebhookResponse[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                resource?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                resource?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                resource?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                resource?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: string
                workspace: string
                resource?: string
                opt_fields?: unknown
                opt_pretty?: unknown
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: WebhookRequest }
            }
            output: { data?: WebhookResponse; 'X-Hook-Secret'?: string }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: WebhookRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: WebhookRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: WebhookRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: WebhookRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { opt_fields?: unknown; opt_pretty?: unknown } } & {
              json: { data?: WebhookRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/webhooks/:webhook_gid': {
      $get:
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: WebhookResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WebhookUpdateRequest } }
            output: { data?: WebhookResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WebhookUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WebhookUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WebhookUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WebhookUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhook_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WebhookUpdateRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { webhook_gid: string } } & { query: { opt_pretty?: unknown } }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhook_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { webhook_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { webhook_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { webhook_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhook_gid: string } } & { query: { opt_pretty?: unknown } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspace_memberships/:workspace_membership_gid': {
      $get:
        | {
            input: { param: { workspace_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: WorkspaceMembershipResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_membership_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_gid/workspace_memberships': {
      $get:
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: WorkspaceMembershipCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_gid: string } } & {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/workspace_memberships': {
      $get: {
        input: { param: { workspace_gid: string } } & {
          query: {
            opt_fields?: unknown
            user?: string
            opt_pretty?: unknown
            limit?: unknown
            offset?: string
          }
        }
        output: { data?: WorkspaceMembershipCompact[]; next_page?: NextPage }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/workspaces': {
      $get:
        | {
            input: {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: { data?: WorkspaceCompact[]; next_page?: NextPage }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                opt_fields?: unknown
                opt_pretty?: unknown
                limit?: unknown
                offset?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: { data?: WorkspaceResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceCompact } }
            output: { data?: WorkspaceResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceCompact } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceCompact } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceCompact } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceCompact } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceCompact } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/addUser': {
      $post:
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceAddUserRequest } }
            output: { data?: UserBaseResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceAddUserRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceAddUserRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceAddUserRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceAddUserRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_fields?: unknown; opt_pretty?: unknown }
            } & { json: { data?: WorkspaceAddUserRequest } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/removeUser': {
      $post:
        | {
            input: { param: { workspace_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: WorkspaceRemoveUserRequest }
            }
            output: { data?: EmptyResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: WorkspaceRemoveUserRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: WorkspaceRemoveUserRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: WorkspaceRemoveUserRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: WorkspaceRemoveUserRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & { query: { opt_pretty?: unknown } } & {
              json: { data?: WorkspaceRemoveUserRequest }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/workspaces/:workspace_gid/events': {
      $get:
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_pretty?: unknown; sync?: string }
            }
            output: { data?: EventResponse[]; sync?: string; has_more?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_pretty?: unknown; sync?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_pretty?: unknown; sync?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_pretty?: unknown; sync?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_pretty?: unknown; sync?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace_gid: string } } & {
              query: { opt_pretty?: unknown; sync?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
