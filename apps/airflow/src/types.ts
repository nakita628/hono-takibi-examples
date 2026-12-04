type JsonValue = any
type DagScheduleAssetReference = {
  dag_id: string
  created_at: string
  updated_at: string
  team_name?: string | null
}
type TaskOutletAssetReference = {
  dag_id: string
  task_id: string
  created_at: string
  updated_at: string
  team_name?: string | null
}
type TaskInletAssetReference = {
  dag_id: string
  task_id: string
  created_at: string
  updated_at: string
}
type AssetAliasResponse = { id: number; name: string; group: string }
type TriggerStatus = 'pending' | 'running' | 'failing' | 'orphaned'
type AssetWatcherResponse = {
  name: string
  trigger_id: number
  created_date: string
  status: TriggerStatus
}
type LastAssetEventResponse = { id?: number | null; timestamp?: string | null }
type AssetResponse = {
  id: number
  name: string
  uri: string
  group: string
  extra?: { [key: string]: JsonValue } | null
  created_at: string
  updated_at: string
  scheduled_dags: DagScheduleAssetReference[]
  producing_tasks: TaskOutletAssetReference[]
  consuming_tasks: TaskInletAssetReference[]
  aliases: AssetAliasResponse[]
  watchers: AssetWatcherResponse[]
  last_asset_event?: LastAssetEventResponse | null
}
type AssetCollectionResponse = { assets: AssetResponse[]; total_entries: number }
type HTTPExceptionResponse = { detail: string | { [key: string]: unknown } }
type ValidationError = {
  loc: (string | number)[]
  msg: string
  type: string
  input?: any
  ctx?: { [key: string]: unknown }
}
type HTTPValidationError = { detail?: ValidationError[] }
type AssetAliasCollectionResponse = { asset_aliases: AssetAliasResponse[]; total_entries: number }
type DagRunAssetReference = {
  run_id: string
  dag_id: string
  logical_date: string | null
  start_date: string | null
  end_date: string | null
  state: string
  data_interval_start: string | null
  data_interval_end: string | null
  partition_key: string | null
  triggering: boolean
}
type AssetEventResponse = {
  id: number
  asset_id: number
  uri?: string | null
  name?: string | null
  group?: string | null
  extra?: { [key: string]: JsonValue } | null
  source_task_id?: string | null
  source_dag_id?: string | null
  source_run_id?: string | null
  source_map_index: number
  source_task_instance_id?: string | null
  source_region_id?: string | null
  source_region_index?: number | null
  created_dagruns: DagRunAssetReference[]
  timestamp: string
  partition_key?: string | null
}
type AssetEventCollectionResponse = { asset_events: AssetEventResponse[]; total_entries: number }
type AssetEventAccessControl = { consumer_teams?: string[] | null; allow_global?: boolean }
type CreateAssetEventsBody = {
  asset_id: number
  partition_key?: string | null
  extra?: { [key: string]: unknown }
  access_control?: AssetEventAccessControl | null
}
type MaterializeAssetBody = {
  dag_run_id?: string | null
  data_interval_start?: string | null
  data_interval_end?: string | null
  logical_date?: string | null
  run_after?: string | null
  conf?: { [key: string]: unknown } | null
  note?: string | null
  partition_key?: string | null
  bundle_version?: string | null
  drain_dag?: boolean
}
type DagRunType =
  | 'backfill'
  | 'scheduled'
  | 'manual'
  | 'operator_triggered'
  | 'asset_triggered'
  | 'asset_materialization'
type DagRunState = 'queued' | 'running' | 'success' | 'failed'
type DagRunTriggeredByType =
  | 'cli'
  | 'operator'
  | 'rest_api'
  | 'ui'
  | 'test'
  | 'timetable'
  | 'asset'
  | 'backfill'
type DagVersionResponse = {
  id: string
  version_number: number
  dag_id: string
  bundle_name: string | null
  bundle_version: string | null
  created_at: string
  dag_display_name: string
  bundle_url: string | null
}
type DAGRunResponse = {
  dag_run_id: string
  dag_id: string
  logical_date: string | null
  queued_at: string | null
  start_date: string | null
  end_date: string | null
  duration: number | null
  data_interval_start: string | null
  data_interval_end: string | null
  run_after: string
  last_scheduling_decision: string | null
  run_type: DagRunType
  state: DagRunState
  triggered_by: DagRunTriggeredByType | null
  triggering_user_name: string | null
  conf: { [key: string]: unknown } | null
  note: string | null
  dag_versions: DagVersionResponse[]
  bundle_version: string | null
  dag_display_name: string
  partition_key: string | null
  partition_date: string | null
  team_name?: string | null
}
type QueuedEventResponse = {
  dag_id: string
  asset_id: number
  created_at: string
  dag_display_name: string
}
type QueuedEventCollectionResponse = { queued_events: QueuedEventResponse[]; total_entries: number }
type ReprocessBehavior = 'failed' | 'completed' | 'none'
type BackfillResponse = {
  id: number
  dag_id: string
  from_date: string
  to_date: string
  dag_run_conf: { [key: string]: unknown } | null
  is_paused: boolean
  reprocess_behavior: ReprocessBehavior
  max_active_runs: number
  created_at: string
  completed_at: string | null
  updated_at: string
  dag_display_name: string
}
type BackfillCollectionResponse = { backfills: BackfillResponse[]; total_entries: number }
type BackfillPostBody = {
  dag_id: string
  from_date: string
  to_date: string
  run_backwards?: boolean
  dag_run_conf?: { [key: string]: unknown } | null
  reprocess_behavior?: ReprocessBehavior
  max_active_runs?: number
  run_on_latest_version?: boolean | null
  drain_dag?: boolean
}
type BackfillDagRunResponse = {
  id: number
  backfill_id: number
  dag_id: string
  dag_run_id?: string | null
  logical_date: string | null
  partition_key: string | null
  sort_ordinal: number
  exception_reason: string | null
  dag_run_state?: DagRunState | null
}
type BackfillDagRunCollectionResponse = {
  backfill_dag_runs: BackfillDagRunResponse[]
  total_entries: number
}
type DryRunBackfillResponse = {
  logical_date: string | null
  partition_key: string | null
  partition_date: string | null
}
type DryRunBackfillCollectionResponse = {
  backfills: DryRunBackfillResponse[]
  total_entries: number
}
type ConnectionResponse = {
  connection_id: string
  conn_type: string
  description: string | null
  host: string | null
  login: string | null
  schema: string | null
  port: number | null
  password: string | null
  extra: string | null
  team_name: string | null
}
type ConnectionBody = {
  connection_id: string
  conn_type: string
  description?: string | null
  host?: string | null
  login?: string | null
  schema?: string | null
  port?: number | null
  password?: string | null
  extra?: string | null
  team_name?: string | null
}
type AsyncConnectionTestResponse = {
  token: string
  connection_id: string
  state: string
  result_message?: string | null
  created_at: string
}
type ConnectionTestRequestBody = {
  connection_id: string
  conn_type: string
  description?: string | null
  host?: string | null
  login?: string | null
  schema?: string | null
  port?: number | null
  password?: string | null
  extra?: string | null
  team_name?: string | null
  commit_on_success?: boolean
  executor?: string | null
  queue?: string | null
}
type ConnectionTestQueuedResponse = { token: string; connection_id: string; state: string }
type ConnectionCollectionResponse = { connections: ConnectionResponse[]; total_entries: number }
type BulkActionOnExistence = 'fail' | 'skip' | 'overwrite'
type BulkCreateActionConnectionBody = {
  action: 'create'
  entities: ConnectionBody[]
  action_on_existence?: BulkActionOnExistence
}
type BulkActionNotOnExistence = 'fail' | 'skip'
type BulkUpdateActionConnectionBody = {
  action: 'update'
  entities: ConnectionBody[]
  update_mask?: string[] | null
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkDeleteActionConnectionBody = {
  action: 'delete'
  entities: (string | ConnectionBody)[]
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkBodyConnectionBody = {
  actions: (
    | BulkCreateActionConnectionBody
    | BulkUpdateActionConnectionBody
    | BulkDeleteActionConnectionBody
  )[]
}
type BulkActionResponse = { success?: string[]; errors?: { [key: string]: unknown }[] }
type BulkResponse = {
  create?: BulkActionResponse | null
  update?: BulkActionResponse | null
  delete?: BulkActionResponse | null
}
type ConnectionTestBody = {
  connection_id: string
  conn_type?: string | null
  description?: string | null
  host?: string | null
  login?: string | null
  schema?: string | null
  port?: number | null
  password?: string | null
  extra?: string | null
  team_name?: string | null
}
type ConnectionTestResponse = { status: boolean; message: string }
type DagRunMutableStates = 'queued' | 'success' | 'failed'
type DAGRunPatchBody = { state?: DagRunMutableStates | null; note?: string | null }
type BulkDAGRunBody = {
  dag_run_id: string
  dag_id?: string | null
  state?: DagRunMutableStates | null
  note?: string | null
}
type BulkCreateActionBulkDAGRunBody = {
  action: 'create'
  entities: BulkDAGRunBody[]
  action_on_existence?: BulkActionOnExistence
}
type BulkUpdateActionBulkDAGRunBody = {
  action: 'update'
  entities: BulkDAGRunBody[]
  update_mask?: string[] | null
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkDeleteActionBulkDAGRunBody = {
  action: 'delete'
  entities: (string | BulkDAGRunBody)[]
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkBodyBulkDAGRunBody = {
  actions: (
    | BulkCreateActionBulkDAGRunBody
    | BulkUpdateActionBulkDAGRunBody
    | BulkDeleteActionBulkDAGRunBody
  )[]
}
type DAGRunCollectionResponse = {
  dag_runs: DAGRunResponse[]
  total_entries?: number | null
  total_entries_limit?: number | null
  next_cursor?: string | null
  previous_cursor?: string | null
}
type TriggerDAGRunPostBody = {
  dag_run_id?: string | null
  data_interval_start?: string | null
  data_interval_end?: string | null
  logical_date: string | null
  run_after?: string | null
  conf?: { [key: string]: unknown } | null
  note?: string | null
  partition_key?: string | null
  bundle_version?: string | null
  drain_dag?: boolean
}
type DAGRunClearBody = {
  dry_run?: boolean
  only_failed?: boolean
  only_new?: boolean
  run_on_latest_version?: boolean | null
  keep_task_state?: boolean
  note?: string | null
}
type LoopIterationResponse = { loop_id: string; iteration: number }
type TaskInstanceState =
  | 'removed'
  | 'scheduled'
  | 'queued'
  | 'running'
  | 'success'
  | 'restarting'
  | 'failed'
  | 'up_for_retry'
  | 'up_for_reschedule'
  | 'upstream_failed'
  | 'skipped'
  | 'deferred'
  | 'awaiting_input'
type TriggerResponse = {
  id: number
  classpath: string
  kwargs: string
  created_date: string
  queue: string | null
  triggerer_id: number | null
}
type JobResponse = {
  id: number
  dag_id: string | null
  state: string | null
  job_type: string | null
  start_date: string | null
  end_date: string | null
  latest_heartbeat: string | null
  executor_class: string | null
  hostname: string | null
  unixname: string | null
  team_names?: string[]
  bundle_names?: string[] | null
  dag_display_name?: string | null
}
type TaskInstanceResponse = {
  id: string
  task_id: string
  dag_id: string
  dag_run_id: string
  map_index: number
  region_id?: string
  region_index?: number
  in_loop: boolean
  loop_iteration?: LoopIterationResponse | null
  logical_date: string | null
  run_after: string
  start_date: string | null
  end_date: string | null
  duration: number | null
  state: TaskInstanceState | null
  try_number: number
  max_tries: number
  task_display_name: string
  dag_display_name: string
  hostname: string | null
  unixname: string | null
  pool: string
  pool_slots: number
  queue: string | null
  priority_weight: number | null
  operator: string | null
  operator_name: string | null
  queued_when: string | null
  scheduled_when: string | null
  pid: number | null
  executor: string | null
  executor_config: string
  note: string | null
  rendered_map_index: string | null
  rendered_fields?: { [key: string]: unknown }
  trigger: TriggerResponse | null
  triggerer_job: JobResponse | null
  dag_version: DagVersionResponse | null
  team_name?: string | null
  state_reason?: string | null
  retry_at?: string | null
}
type NewTaskResponse = { task_id: string; task_display_name: string }
type ClearTaskInstanceCollectionResponse = {
  task_instances: (TaskInstanceResponse | NewTaskResponse)[]
  total_entries: number
}
type DAGRunsBatchBody = {
  order_by?: string | null
  page_offset?: number
  page_limit?: number
  dag_ids?: string[] | null
  states?: (DagRunState | null)[] | null
  run_after_gte?: string | null
  run_after_gt?: string | null
  run_after_lte?: string | null
  run_after_lt?: string | null
  logical_date_gte?: string | null
  logical_date_gt?: string | null
  logical_date_lte?: string | null
  logical_date_lt?: string | null
  start_date_gte?: string | null
  start_date_gt?: string | null
  start_date_lte?: string | null
  start_date_lt?: string | null
  end_date_gte?: string | null
  end_date_gt?: string | null
  end_date_lte?: string | null
  end_date_lt?: string | null
  duration_gte?: number | null
  duration_gt?: number | null
  duration_lte?: number | null
  duration_lt?: number | null
  conf_contains?: string | null
}
type BulkDAGRunClearBody = {
  partition_key?: string | null
  partition_date_start?: string | null
  partition_date_end?: string | null
  dry_run?: boolean
  only_failed?: boolean
  only_new?: boolean
  run_on_latest_version?: boolean | null
  keep_task_state?: boolean
  note?: string | null
  dag_runs?: BulkDAGRunBody[]
}
type ClearPartitionsBody = {
  partition_key?: string | null
  partition_date_start?: string | null
  partition_date_end?: string | null
  run_id?: string | null
  clear_task_instances?: boolean
  dry_run?: boolean
}
type ClearPartitionsResponse = {
  dag_runs_cleared: number
  task_instances_cleared: number
  dry_run: boolean
}
type DAGSourceResponse = {
  content: string | null
  dag_id: string
  version_number: number | null
  dag_display_name: string
  language?: string | null
}
type DagBundleResponse = {
  name: string
  active: boolean | null
  version: string | null
  last_refreshed: string | null
  bundle_url: string | null
  team_name: string | null
  import_error_count: number
}
type DagBundleCollectionResponse = { dag_bundles: DagBundleResponse[]; total_entries: number }
type DagBundleDetailResponse = {
  name: string
  active: boolean | null
  version: string | null
  last_refreshed: string | null
  bundle_url: string | null
  team_name: string | null
  import_error_count: number
  dag_count: number
}
type DagBundleFileResponse = {
  relative_fileloc: string
  dag_count: number
  last_parsed_time: string | null
  last_parse_duration: number | null
  import_error_count: number
  can_read_import_error: boolean
}
type DagBundleFileCollectionResponse = {
  dag_bundle_files: DagBundleFileResponse[]
  total_entries: number
}
type DagStatsStateResponse = { state: DagRunState; count: number }
type DagStatsResponse = { dag_id: string; dag_display_name: string; stats: DagStatsStateResponse[] }
type DagStatsCollectionResponse = { dags: DagStatsResponse[]; total_entries: number }
type ConfigOption = { key: string; value: string | unknown[] }
type ConfigSection = { name: string; options: ConfigOption[] }
type Config = { sections: ConfigSection[] }
type DagWarningType =
  | 'asset conflict'
  | 'asset partition pending'
  | 'duplicate dag id'
  | 'non-existent pool'
  | 'runtime varying value'
  | 'task group cycle'
type DAGWarningResponse = {
  dag_id: string
  warning_type: DagWarningType | string
  message: string
  timestamp: string
  dag_display_name: string
}
type DAGWarningCollectionResponse = { dag_warnings: DAGWarningResponse[]; total_entries: number }
type DagSchedulingState = 'active' | 'draining' | 'paused'
type DagTagResponse = { name: string; dag_id: string; dag_display_name: string }
type DAGResponse = {
  dag_id: string
  dag_display_name: string
  is_paused: boolean
  scheduling_state?: DagSchedulingState
  is_stale: boolean
  last_parsed_time: string | null
  last_parse_duration: number | null
  last_expired: string | null
  bundle_name: string | null
  bundle_version: string | null
  relative_fileloc: string | null
  fileloc: string | null
  description: string | null
  timetable_summary: string | null
  timetable_description: string | null
  timetable_partitioned: boolean
  timetable_periodic: boolean
  tags: DagTagResponse[]
  max_active_tasks: number
  max_active_runs: number | null
  max_consecutive_failed_dag_runs: number
  has_task_concurrency_limits: boolean
  has_import_errors: boolean
  next_dagrun_logical_date: string | null
  next_dagrun_data_interval_start: string | null
  next_dagrun_data_interval_end: string | null
  next_dagrun_run_after: string | null
  allowed_run_types: DagRunType[] | null
  owners: string[]
  is_backfillable: boolean
  file_token: string
}
type DAGCollectionResponse = { dags: DAGResponse[]; total_entries: number }
type DAGPatchBody = { is_paused?: boolean | null; scheduling_state?: DagSchedulingState | null }
type AssetExpressionAssetInfo = {
  uri: string | null
  name: string | null
  group: string
  id?: number | null
  hidden?: boolean
}
type AssetExpressionAsset = { asset: AssetExpressionAssetInfo }
type AssetExpressionAliasInfo = { name: string; group: string }
type AssetExpressionAlias = { alias: AssetExpressionAliasInfo }
type AssetExpressionRef = { asset_ref: { [key: string]: string } }
type AssetExpressionAll = {
  all: (
    | AssetExpressionAsset
    | AssetExpressionAlias
    | AssetExpressionRef
    | AssetExpressionAny
    | AssetExpressionAll
  )[]
}
type AssetExpressionAny = {
  any: (
    | AssetExpressionAsset
    | AssetExpressionAlias
    | AssetExpressionRef
    | AssetExpressionAny
    | AssetExpressionAll
  )[]
}
type DAGDetailsResponse = {
  dag_id: string
  dag_display_name: string
  is_paused: boolean
  scheduling_state?: DagSchedulingState
  is_stale: boolean
  last_parsed_time: string | null
  last_parse_duration: number | null
  last_expired: string | null
  bundle_name: string | null
  bundle_version: string | null
  relative_fileloc: string | null
  fileloc: string | null
  description: string | null
  timetable_summary: string | null
  timetable_description: string | null
  timetable_partitioned: boolean
  timetable_periodic: boolean
  tags: DagTagResponse[]
  max_active_tasks: number
  max_active_runs: number | null
  max_consecutive_failed_dag_runs: number
  has_task_concurrency_limits: boolean
  has_import_errors: boolean
  next_dagrun_logical_date: string | null
  next_dagrun_data_interval_start: string | null
  next_dagrun_data_interval_end: string | null
  next_dagrun_run_after: string | null
  allowed_run_types: DagRunType[] | null
  owners: string[]
  catchup: boolean
  dag_run_timeout: string | null
  asset_expression:
    | (
        | AssetExpressionAsset
        | AssetExpressionAlias
        | AssetExpressionRef
        | AssetExpressionAny
        | AssetExpressionAll
      )
    | null
  doc_md: string | null
  start_date: string | null
  end_date: string | null
  is_paused_upon_creation: boolean | null
  params: { [key: string]: unknown } | null
  render_template_as_native_obj: boolean
  template_search_path: string[] | null
  timezone: string | null
  last_parsed: string | null
  default_args: { [key: string]: unknown } | null
  rerun_with_latest_version?: boolean | null
  owner_links?: { [key: string]: string } | null
  is_favorite?: boolean
  active_runs_count?: number
  team_name?: string | null
  latest_dag_version: DagVersionResponse | null
  is_backfillable: boolean
  file_token: string
  concurrency: number
}
type BulkDAGBody = {
  is_paused?: boolean | null
  scheduling_state?: DagSchedulingState | null
  dag_id: string
}
type BulkCreateActionBulkDAGBody = {
  action: 'create'
  entities: BulkDAGBody[]
  action_on_existence?: BulkActionOnExistence
}
type BulkUpdateActionBulkDAGBody = {
  action: 'update'
  entities: BulkDAGBody[]
  update_mask?: string[] | null
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkDeleteActionBulkDAGBody = {
  action: 'delete'
  entities: (string | BulkDAGBody)[]
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkBodyBulkDAGBody = {
  actions: (
    | BulkCreateActionBulkDAGBody
    | BulkUpdateActionBulkDAGBody
    | BulkDeleteActionBulkDAGBody
  )[]
}
type EventLogResponse = {
  event_log_id: number
  when: string
  task_instance_id?: string | null
  dag_id: string | null
  task_id: string | null
  run_id: string | null
  map_index: number | null
  try_number: number | null
  event: string
  logical_date: string | null
  owner: string | null
  owner_display_name: string | null
  extra: string | null
  dag_display_name?: string | null
  task_display_name?: string | null
  team_name?: string | null
}
type EventLogCollectionResponse = {
  event_logs: EventLogResponse[]
  total_entries: number
  total_entries_limit?: number | null
  next_cursor?: string | null
  previous_cursor?: string | null
}
type ExtraLinkCollectionResponse = {
  extra_links: { [key: string]: string | null }
  total_entries: number
}
type ImportErrorResponse = {
  import_error_id: number
  timestamp: string
  filename: string
  source_reference: string | null
  bundle_name: string | null
  stack_trace: string
  file_token: string
}
type ImportErrorCollectionResponse = { import_errors: ImportErrorResponse[]; total_entries: number }
type JobCollectionResponse = { jobs: JobResponse[]; total_entries: number }
type FastAPIAppResponse = { app: string; url_prefix: string; name: string }
type FastAPIRootMiddlewareResponse = { middleware: string; name: string }
type PluginAppliesToResponse = { [key: string]: string[] }
type ExternalViewResponse = {
  name: string
  icon?: string | null
  icon_dark_mode?: string | null
  url_route?: string | null
  category?: string | null
  nav_top_level?: boolean | null
  applies_to?: PluginAppliesToResponse | null
  show_icon_with_label?: boolean | null
  href: string
  destination?: 'nav' | 'dag' | 'dag_run' | 'task' | 'task_instance' | 'asset' | 'base'
}
type ReactAppResponse = {
  name: string
  icon?: string | null
  icon_dark_mode?: string | null
  url_route?: string | null
  category?: string | null
  nav_top_level?: boolean | null
  applies_to?: PluginAppliesToResponse | null
  show_icon_with_label?: boolean | null
  bundle_url: string
  destination?:
    | 'nav'
    | 'dag'
    | 'dag_run'
    | 'task'
    | 'task_instance'
    | 'asset'
    | 'base'
    | 'dashboard'
    | 'dag_overview'
    | 'task_overview'
}
type PluginLinkActionResponse = {
  name: string
  destination: 'dag' | 'dag_run' | 'task_instance'
  icon?: string | null
  icon_dark_mode?: string | null
  applies_to?: PluginAppliesToResponse | null
  action_type: 'link'
  href: string
}
type PluginReactActionResponse = {
  name: string
  destination: 'dag' | 'dag_run' | 'task_instance'
  icon?: string | null
  icon_dark_mode?: string | null
  applies_to?: PluginAppliesToResponse | null
  action_type: 'react'
  bundle_url: string
}
type AppBuilderViewResponse = {
  name?: string | null
  category?: string | null
  view?: string | null
  label?: string | null
}
type AppBuilderMenuItemResponse = { name: string; href: string; category?: string | null }
type PluginResponse = {
  name: string
  team_name?: string | null
  macros: string[]
  flask_blueprints: string[]
  fastapi_apps: FastAPIAppResponse[]
  fastapi_root_middlewares: FastAPIRootMiddlewareResponse[]
  external_views: ExternalViewResponse[]
  react_apps: ReactAppResponse[]
  ui_actions?: (PluginLinkActionResponse | PluginReactActionResponse)[]
  appbuilder_views: AppBuilderViewResponse[]
  appbuilder_menu_items: AppBuilderMenuItemResponse[]
  global_operator_extra_links: string[]
  operator_extra_links: string[]
  source: string
  listeners: string[]
  timetables: string[]
}
type PluginCollectionResponse = { plugins: PluginResponse[]; total_entries: number }
type PluginImportErrorResponse = { source: string; error: string }
type PluginImportErrorCollectionResponse = {
  import_errors: PluginImportErrorResponse[]
  total_entries: number
}
type PoolResponse = {
  name: string
  slots: number
  description?: string | null
  include_deferred: boolean
  occupied_slots: number
  running_slots: number
  queued_slots: number
  scheduled_slots: number
  open_slots: number
  deferred_slots: number
  team_name: string | null
}
type PoolPatchBody = {
  pool?: string | null
  slots?: number | null
  description?: string | null
  include_deferred?: boolean | null
  team_name?: string | null
}
type PoolCollectionResponse = { pools: PoolResponse[]; total_entries: number }
type PoolBody = {
  name: string
  slots: number
  description?: string | null
  include_deferred?: boolean
  team_name?: string | null
}
type BulkCreateActionPoolBody = {
  action: 'create'
  entities: PoolBody[]
  action_on_existence?: BulkActionOnExistence
}
type BulkUpdateActionPoolBody = {
  action: 'update'
  entities: PoolBody[]
  update_mask?: string[] | null
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkDeleteActionPoolBody = {
  action: 'delete'
  entities: (string | PoolBody)[]
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkBodyPoolBody = {
  actions: (BulkCreateActionPoolBody | BulkUpdateActionPoolBody | BulkDeleteActionPoolBody)[]
}
type ProviderResponse = {
  package_name: string
  description: string
  version: string
  documentation_url: string | null
}
type ProviderCollectionResponse = { providers: ProviderResponse[]; total_entries: number }
type ProviderIntegrationInfo = {
  integration_name: string
  external_doc_url?: string | null
  how_to_guide?: string[] | null
  logo?: string | null
  tags?: string[] | null
}
type ProviderIntegrationModulesInfo = { integration_name: string; python_modules: string[] }
type ProviderAssetUriInfo = {
  schemes: string[]
  handler?: string | null
  factory?: string | null
  to_openlineage_converter?: string | null
}
type ProviderDialectInfo = { dialect_type?: string | null; dialect_class_name?: string | null }
type ProviderObjectStorageProviderInfo = {
  storage_type?: string | null
  provider_class_name?: string | null
}
type ProviderTransferInfo = {
  source_integration_name: string
  target_integration_name: string
  python_module: string
  how_to_guide?: string | null
}
type ProviderConnectionUiFieldBehaviourInfo = {
  hidden_fields?: string[] | null
  relabeling?: { [key: string]: string } | null
  placeholders?: { [key: string]: string } | null
}
type ProviderConnectionFieldInfo = {
  label: string
  description?: string | null
  schema: { [key: string]: unknown }
}
type ProviderConnectionTypeInfo = {
  connection_type: string
  hook_class_name: string
  hook_name?: string | null
  ui_field_behaviour?: ProviderConnectionUiFieldBehaviourInfo | null
  conn_fields?: { [key: string]: ProviderConnectionFieldInfo } | null
  external_services?: string[] | null
}
type ProviderRemoteLoggingInfo = { classpath: string; scheme: string }
type ProviderConfigOptionInfo = {
  description?: string | null
  version_added?: string | null
  type?: string | null
  example?: string | number | number | null
  default?: string | number | number | null
  sensitive?: boolean | null
  is_template?: boolean | null
  see_also?: string | null
}
type ProviderConfigSectionInfo = {
  description?: string | null
  options?: { [key: string]: ProviderConfigOptionInfo }
}
type ProviderTaskDecoratorInfo = { name?: string | null; class_name?: string | null }
type ProviderPluginInfo = { name?: string | null; plugin_class?: string | null }
type ProviderInfoResponse = {
  package_name?: string | null
  name?: string | null
  description?: string | null
  documentation_url?: string | null
  filesystems?: string[] | null
  integrations?: ProviderIntegrationInfo[] | null
  operators?: ProviderIntegrationModulesInfo[] | null
  sensors?: ProviderIntegrationModulesInfo[] | null
  hooks?: ProviderIntegrationModulesInfo[] | null
  triggers?: ProviderIntegrationModulesInfo[] | null
  bundles?: ProviderIntegrationModulesInfo[] | null
  asset_uris?: ProviderAssetUriInfo[] | null
  dialects?: ProviderDialectInfo[] | null
  object_storage_providers?: ProviderObjectStorageProviderInfo[] | null
  transfers?: ProviderTransferInfo[] | null
  connection_types?: ProviderConnectionTypeInfo[] | null
  extra_links?: string[] | null
  secrets_backends?: string[] | null
  email_backends?: string[] | null
  logging?: string[] | null
  remote_logging?: ProviderRemoteLoggingInfo[] | null
  auth_backends?: string[] | null
  auth_managers?: string[] | null
  notifications?: string[] | null
  executors?: string[] | null
  db_managers?: string[] | null
  cli?: string[] | null
  config?: { [key: string]: ProviderConfigSectionInfo } | null
  task_decorators?: ProviderTaskDecoratorInfo[] | null
  plugins?: ProviderPluginInfo[] | null
  queues?: string[] | null
}
type ProviderDetailsResponse = {
  package_name: string
  description: string
  version: string
  documentation_url: string | null
  provider_info: ProviderInfoResponse
}
type AssetStateStoreWriterKind = 'task' | 'watcher' | 'api'
type AssetStateStoreLastUpdatedBy = {
  kind: AssetStateStoreWriterKind
  dag_id?: string | null
  run_id?: string | null
  task_id?: string | null
  map_index?: number | null
  task_instance_id?: string | null
  region_id?: string
  region_index?: number
  try_number?: number | null
}
type AssetStateStoreResponse = {
  key: string
  value: JsonValue
  updated_at: string
  last_updated_by?: AssetStateStoreLastUpdatedBy | null
}
type AssetStateStoreCollectionResponse = {
  asset_state_store: AssetStateStoreResponse[]
  total_entries: number
}
type AssetStateStoreBody = { value: JsonValue }
type TaskStateStoreResponse = {
  key: string
  value: JsonValue
  updated_at: string
  expires_at: string | null
}
type TaskStateStoreCollectionResponse = {
  task_state_store: TaskStateStoreResponse[]
  total_entries: number
}
type TaskStateStoreBody = { value: JsonValue; expires_at?: string | 'default' | null }
type TaskStateStorePatchBody = { value: JsonValue }
type XComResponseNative = {
  key: string
  timestamp: string
  logical_date: string | null
  map_index: number
  region_id?: string
  region_index?: number
  task_id: string
  dag_id: string
  run_id: string
  dag_display_name: string
  task_display_name: string
  run_after: string
  team_name?: string | null
  value: any
}
type XComResponseString = {
  key: string
  timestamp: string
  logical_date: string | null
  map_index: number
  region_id?: string
  region_index?: number
  task_id: string
  dag_id: string
  run_id: string
  dag_display_name: string
  task_display_name: string
  run_after: string
  team_name?: string | null
  value: string | null
}
type XComUpdateBody = {
  value: any
  map_index?: number
  region_id?: string | null
  region_index?: number | null
}
type XComResponse = {
  key: string
  timestamp: string
  logical_date: string | null
  map_index: number
  region_id?: string
  region_index?: number
  task_id: string
  dag_id: string
  run_id: string
  dag_display_name: string
  task_display_name: string
  run_after: string
  team_name?: string | null
}
type XComCollectionResponse = { xcom_entries: XComResponse[]; total_entries: number }
type XComCreateBody = {
  key: string
  value: any
  map_index?: number
  region_id?: string | null
  region_index?: number | null
}
type PatchTaskInstanceBody = {
  new_state?: TaskInstanceState | null
  region_id?: string | null
  region_index?: number | null
  note?: string | null
  include_upstream?: boolean
  include_downstream?: boolean
  include_future?: boolean
  include_past?: boolean
}
type TaskInstanceCollectionResponse = {
  task_instances: TaskInstanceResponse[]
  total_entries?: number | null
  total_entries_limit?: number | null
  next_cursor?: string | null
  previous_cursor?: string | null
}
type TaskDependencyResponse = { name: string; reason: string }
type TaskDependencyCollectionResponse = { dependencies: TaskDependencyResponse[] }
type TaskInstanceHistoryResponse = {
  id: string
  task_id: string
  dag_id: string
  dag_run_id: string
  map_index: number
  region_id?: string
  region_index?: number
  loop_iteration?: LoopIterationResponse | null
  start_date: string | null
  end_date: string | null
  duration: number | null
  state: TaskInstanceState | null
  try_number: number
  max_tries: number
  task_display_name: string
  dag_display_name: string
  hostname: string | null
  unixname: string | null
  pool: string
  pool_slots: number
  queue: string | null
  priority_weight: number | null
  operator: string | null
  operator_name: string | null
  queued_when: string | null
  scheduled_when: string | null
  pid: number | null
  executor: string | null
  executor_config: string
  dag_version: DagVersionResponse | null
  note?: string | null
  state_reason?: string | null
  retry_at?: string | null
}
type TaskInstanceHistoryCollectionResponse = {
  task_instances: TaskInstanceHistoryResponse[]
  total_entries: number
}
type BulkTaskInstanceBody = {
  new_state?: TaskInstanceState | null
  region_id?: string | null
  region_index?: number | null
  note?: string | null
  include_upstream?: boolean
  include_downstream?: boolean
  include_future?: boolean
  include_past?: boolean
  task_id: string
  map_index?: number | null
  dag_id?: string | null
  dag_run_id?: string | null
}
type BulkCreateActionBulkTaskInstanceBody = {
  action: 'create'
  entities: BulkTaskInstanceBody[]
  action_on_existence?: BulkActionOnExistence
}
type BulkUpdateActionBulkTaskInstanceBody = {
  action: 'update'
  entities: BulkTaskInstanceBody[]
  update_mask?: string[] | null
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkDeleteActionBulkTaskInstanceBody = {
  action: 'delete'
  entities: (string | BulkTaskInstanceBody)[]
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkBodyBulkTaskInstanceBody = {
  actions: (
    | BulkCreateActionBulkTaskInstanceBody
    | BulkUpdateActionBulkTaskInstanceBody
    | BulkDeleteActionBulkTaskInstanceBody
  )[]
}
type TaskInstancesBatchBody = {
  dag_ids?: string[] | null
  dag_run_ids?: string[] | null
  task_ids?: string[] | null
  state?: (TaskInstanceState | null)[] | null
  run_after_gte?: string | null
  run_after_gt?: string | null
  run_after_lte?: string | null
  run_after_lt?: string | null
  logical_date_gte?: string | null
  logical_date_gt?: string | null
  logical_date_lte?: string | null
  logical_date_lt?: string | null
  start_date_gte?: string | null
  start_date_gt?: string | null
  start_date_lte?: string | null
  start_date_lt?: string | null
  end_date_gte?: string | null
  end_date_gt?: string | null
  end_date_lte?: string | null
  end_date_lt?: string | null
  duration_gte?: number | null
  duration_gt?: number | null
  duration_lte?: number | null
  duration_lt?: number | null
  pool?: string[] | null
  queue?: string[] | null
  executor?: string[] | null
  page_offset?: number
  page_limit?: number
  order_by?: string | null
}
type ClearTaskInstancesBody = {
  dry_run?: boolean
  start_date?: string | null
  end_date?: string | null
  only_failed?: boolean
  only_running?: boolean
  reset_dag_runs?: boolean
  task_ids?: (string | unknown[])[] | null
  task_group_id?: string | null
  task_instance_ids?: string[] | null
  whole_expansion_ids?: string[]
  include_later_loop_iterations?: boolean
  dag_run_id?: string | null
  include_upstream?: boolean
  include_downstream?: boolean
  include_dependent_dags?: boolean | null
  include_future?: boolean
  include_past?: boolean
  run_on_latest_version?: boolean | null
  prevent_running_task?: boolean
  keep_task_state?: boolean
  note?: string | null
}
type TimeDelta = { __type?: string; days: number; seconds: number; microseconds: number }
type TaskResponse = {
  task_id: string | null
  task_display_name: string | null
  owner: string | null
  start_date: string | null
  end_date: string | null
  trigger_rule: string | null
  depends_on_past: boolean
  wait_for_downstream: boolean
  retries: number | null
  queue: string | null
  pool: string | null
  pool_slots: number | null
  execution_timeout: TimeDelta | null
  retry_delay: TimeDelta | null
  retry_exponential_backoff: number
  priority_weight: number | null
  weight_rule: string | null
  ui_color: string | null
  ui_fgcolor: string | null
  template_fields: string[] | null
  downstream_task_ids: string[] | null
  doc_md: string | null
  operator_name: string | null
  params: { [key: string]: unknown } | null
  class_ref: { [key: string]: unknown } | null
  is_mapped: boolean | null
  extra_links: string[]
}
type TaskCollectionResponse = { tasks: TaskResponse[]; total_entries: number }
type TriggerKind = 'task' | 'callback' | 'asset_watcher'
type TriggerTaskInstanceReferenceResponse = {
  dag_id: string
  dag_run_id: string
  task_id: string
  map_index: number
  try_number: number
  state: TaskInstanceState | null
}
type CallbackState = 'scheduled' | 'pending' | 'queued' | 'running' | 'success' | 'failed'
type TriggerCallbackReferenceResponse = {
  id: string
  dag_id: string | null
  dag_run_id: string | null
  state: CallbackState | null
}
type TriggerAssetWatcherReferenceResponse = {
  asset_id: number
  asset_name: string
  asset_uri: string
  watcher_name: string
  scheduled_dag_ids: string[]
}
type TriggerDetailResponse = {
  id: number
  kind: TriggerKind
  classpath: string
  created_date: string
  queue: string | null
  team_name: string | null
  status: TriggerStatus
  triggerer_hostname: string | null
  consecutive_failures: number
  first_failed_at: string | null
  last_failed_at: string | null
  last_error: string | null
  last_event_at: string | null
  dag_id: string | null
  task_instance: TriggerTaskInstanceReferenceResponse | null
  callback: TriggerCallbackReferenceResponse | null
  asset_watchers: TriggerAssetWatcherReferenceResponse[]
}
type TriggerCollectionResponse = { triggers: TriggerDetailResponse[]; total_entries: number }
type StructuredLogMessage = { timestamp?: string; event: string }
type TaskInstancesLogResponse = {
  content: StructuredLogMessage[] | string[]
  continuation_token: string | null
}
type VariableResponse = {
  key: string
  value?: string | null
  description: string | null
  is_encrypted: boolean
  team_name: string | null
}
type VariableBody = {
  key: string
  value: JsonValue
  description?: string | null
  team_name?: string | null
}
type VariableCollectionResponse = { variables: VariableResponse[]; total_entries: number }
type BulkCreateActionVariableBody = {
  action: 'create'
  entities: VariableBody[]
  action_on_existence?: BulkActionOnExistence
}
type BulkUpdateActionVariableBody = {
  action: 'update'
  entities: VariableBody[]
  update_mask?: string[] | null
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkDeleteActionVariableBody = {
  action: 'delete'
  entities: (string | VariableBody)[]
  action_on_non_existence?: BulkActionNotOnExistence
}
type BulkBodyVariableBody = {
  actions: (
    | BulkCreateActionVariableBody
    | BulkUpdateActionVariableBody
    | BulkDeleteActionVariableBody
  )[]
}
type ExternalLogUrlResponse = { url: string }
type DAGTagCollectionResponse = { tags: string[]; total_entries: number }
type DagVersionDiffSerializerVersions = { base: number | null; target: number | null }
type DagVersionDiffMode = 'observed_state' | 'unavailable'
type DagVersionDiffValuesStatus = 'available' | 'unavailable'
type DagVersionDiffOperation = 'added' | 'removed' | 'changed'
type DagVersionDiffCategory =
  | 'asset'
  | 'authorization'
  | 'callback'
  | 'deadline'
  | 'dependency'
  | 'metadata'
  | 'param'
  | 'provenance'
  | 'schedule'
  | 'task'
  | 'unknown'
type DagVersionDiffImpact = 'authorization' | 'execution' | 'metadata' | 'provenance' | 'unknown'
type DagVersionDiffChangeResponse = {
  path: string
  operation: DagVersionDiffOperation
  category: DagVersionDiffCategory
  impact: DagVersionDiffImpact
  occurrence_count: number
  before_digest?: string | null
  after_digest?: string | null
  before_value?: any
  after_value?: any
}
type DagVersionDiffResponse = {
  diff_schema_version: number
  base_version_number: number
  target_version_number: number
  serializer_versions: DagVersionDiffSerializerVersions
  mode: DagVersionDiffMode
  unavailable_reason?: string | null
  values_status: DagVersionDiffValuesStatus
  truncated: boolean
  total_changes: number
  changes: DagVersionDiffChangeResponse[]
}
type DAGVersionCollectionResponse = { dag_versions: DagVersionResponse[]; total_entries: number }
type UpdateHITLDetailPayload = {
  chosen_options: string[]
  params_input?: { [key: string]: unknown }
  request_created_at?: string | null
}
type HITLUser = { id: string; name: string }
type HITLDetailResponse = {
  responded_by: HITLUser
  responded_at: string
  chosen_options: string[]
  params_input?: { [key: string]: unknown }
}
type HITLDetail = {
  options: string[]
  subject: string
  body?: string | null
  defaults?: string[] | null
  multiple?: boolean
  params?: { [key: string]: unknown }
  assigned_users?: HITLUser[]
  created_at: string
  responded_by_user?: HITLUser | null
  responded_at?: string | null
  chosen_options?: string[] | null
  params_input?: { [key: string]: unknown }
  response_received?: boolean
  task_instance: TaskInstanceResponse
}
type HITLDetailHistory = {
  options: string[]
  subject: string
  body?: string | null
  defaults?: string[] | null
  multiple?: boolean
  params?: { [key: string]: unknown }
  assigned_users?: HITLUser[]
  created_at: string
  responded_by_user?: HITLUser | null
  responded_at?: string | null
  chosen_options?: string[] | null
  params_input?: { [key: string]: unknown }
  response_received?: boolean
  task_instance: TaskInstanceHistoryResponse
}
type HITLDetailCollection = { hitl_details: HITLDetail[]; total_entries: number }
type HealthStatus = 'healthy' | 'unhealthy'
type BaseInfoResponse = { status: HealthStatus | null }
type DetailedHealthStatus = 'healthy' | 'degraded' | 'down'
type SchedulerInstanceInfoResponse = {
  hostname: string | null
  latest_scheduler_heartbeat: string | null
}
type SchedulerInfoResponse = {
  status: HealthStatus | null
  latest_scheduler_heartbeat: string | null
  detailed_status: DetailedHealthStatus | null
  instances?: SchedulerInstanceInfoResponse[] | null
}
type TriggererInstanceInfoResponse = {
  hostname: string | null
  latest_triggerer_heartbeat: string | null
  team_names: string[]
}
type TriggererInfoResponse = {
  status: HealthStatus | null
  latest_triggerer_heartbeat: string | null
  detailed_status: DetailedHealthStatus | null
  instances?: TriggererInstanceInfoResponse[] | null
}
type DagProcessorInstanceInfoResponse = {
  hostname: string | null
  latest_dag_processor_heartbeat: string | null
  bundle_names: string[] | null
}
type DagProcessorInfoResponse = {
  status: HealthStatus | null
  latest_dag_processor_heartbeat: string | null
  detailed_status: DetailedHealthStatus | null
  instances?: DagProcessorInstanceInfoResponse[] | null
}
type HealthCheckResult = 'healthy' | 'unhealthy' | 'unknown'
type ExecutorInstanceInfoResponse = {
  hostname: string | null
  executor: string | null
  latest_executor_heartbeat: string | null
  team_names: string[]
  health_check_result: HealthCheckResult | null
}
type ExecutorInfoResponse = {
  status: HealthStatus | null
  latest_executor_heartbeat: string | null
  detailed_status: DetailedHealthStatus | null
  instances?: ExecutorInstanceInfoResponse[] | null
}
type HealthInfoResponse = {
  metadatabase: BaseInfoResponse
  scheduler: SchedulerInfoResponse
  triggerer: TriggererInfoResponse
  dag_processor?: DagProcessorInfoResponse | null
  executor?: ExecutorInfoResponse | null
}
type VersionInfo = { version: string; git_version: string | null }
type CliLoginMetadataResponse = {
  grant_types_supported: string[]
  code_challenge_methods_supported: string[]
  authorization_endpoint: string | null
  device_authorization_endpoint: string | null
  token_endpoint: string | null
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api/v2/assets': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                uri?: unknown
                uri_pattern?: unknown
                uri_prefix_pattern?: unknown
                dag_ids?: unknown
                trigger_id?: unknown
                only_active?: string
                order_by?: unknown
              }
            }
            output: AssetCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                uri?: unknown
                uri_pattern?: unknown
                uri_prefix_pattern?: unknown
                dag_ids?: unknown
                trigger_id?: unknown
                only_active?: string
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                uri?: unknown
                uri_pattern?: unknown
                uri_prefix_pattern?: unknown
                dag_ids?: unknown
                trigger_id?: unknown
                only_active?: string
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                uri?: unknown
                uri_pattern?: unknown
                uri_prefix_pattern?: unknown
                dag_ids?: unknown
                trigger_id?: unknown
                only_active?: string
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                uri?: unknown
                uri_pattern?: unknown
                uri_prefix_pattern?: unknown
                dag_ids?: unknown
                trigger_id?: unknown
                only_active?: string
                order_by?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/assets/aliases': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                order_by?: unknown
              }
            }
            output: AssetAliasCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                order_by?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/assets/aliases/:asset_alias_id': {
      $get:
        | {
            input: { param: { asset_alias_id: unknown } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_alias_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { asset_alias_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { asset_alias_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { asset_alias_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/assets/events': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                asset_id?: unknown
                trigger_id?: unknown
                source_dag_id?: unknown
                source_task_id?: unknown
                source_task_instance_id?: unknown
                source_run_id?: unknown
                source_map_index?: unknown
                partition_key?: unknown
                partition_key_regexp_pattern?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                extra?: unknown
                timestamp_gte?: unknown
                timestamp_gt?: unknown
                timestamp_lte?: unknown
                timestamp_lt?: unknown
              }
            }
            output: AssetEventCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                asset_id?: unknown
                trigger_id?: unknown
                source_dag_id?: unknown
                source_task_id?: unknown
                source_task_instance_id?: unknown
                source_run_id?: unknown
                source_map_index?: unknown
                partition_key?: unknown
                partition_key_regexp_pattern?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                extra?: unknown
                timestamp_gte?: unknown
                timestamp_gt?: unknown
                timestamp_lte?: unknown
                timestamp_lt?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                asset_id?: unknown
                trigger_id?: unknown
                source_dag_id?: unknown
                source_task_id?: unknown
                source_task_instance_id?: unknown
                source_run_id?: unknown
                source_map_index?: unknown
                partition_key?: unknown
                partition_key_regexp_pattern?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                extra?: unknown
                timestamp_gte?: unknown
                timestamp_gt?: unknown
                timestamp_lte?: unknown
                timestamp_lt?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                asset_id?: unknown
                trigger_id?: unknown
                source_dag_id?: unknown
                source_task_id?: unknown
                source_task_instance_id?: unknown
                source_run_id?: unknown
                source_map_index?: unknown
                partition_key?: unknown
                partition_key_regexp_pattern?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                extra?: unknown
                timestamp_gte?: unknown
                timestamp_gt?: unknown
                timestamp_lte?: unknown
                timestamp_lt?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                asset_id?: unknown
                trigger_id?: unknown
                source_dag_id?: unknown
                source_task_id?: unknown
                source_task_instance_id?: unknown
                source_run_id?: unknown
                source_map_index?: unknown
                partition_key?: unknown
                partition_key_regexp_pattern?: unknown
                name_pattern?: unknown
                name_prefix_pattern?: unknown
                extra?: unknown
                timestamp_gte?: unknown
                timestamp_gt?: unknown
                timestamp_lte?: unknown
                timestamp_lt?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { json: CreateAssetEventsBody }
            output: AssetEventResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateAssetEventsBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateAssetEventsBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateAssetEventsBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: CreateAssetEventsBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/assets/:asset_id/materialize': {
      $post:
        | {
            input: { param: { asset_id: unknown } } & { json: MaterializeAssetBody }
            output: DAGRunResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_id: unknown } } & { json: MaterializeAssetBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { asset_id: unknown } } & { json: MaterializeAssetBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { asset_id: unknown } } & { json: MaterializeAssetBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { asset_id: unknown } } & { json: MaterializeAssetBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { asset_id: unknown } } & { json: MaterializeAssetBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { asset_id: unknown } } & { json: MaterializeAssetBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/assets/:asset_id/queuedEvents': {
      $get:
        | {
            input: { param: { asset_id: unknown } } & { query: { before?: unknown } }
            output: QueuedEventCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_id: unknown } } & { query: { before?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { asset_id: unknown } } & { query: { before?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { asset_id: unknown } } & { query: { before?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/assets/:asset_id': {
      $get:
        | {
            input: { param: { asset_id: unknown } }
            output: AssetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { asset_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/assets/queuedEvents': {
      $get:
        | {
            input: { param: { dag_id: string } } & { query: { before?: unknown } }
            output: QueuedEventCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & { query: { before?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & { query: { before?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & { query: { before?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { dag_id: string } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { dag_id: string } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/assets/:asset_id/queuedEvents': {
      $get:
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown }
            }
            output: QueuedEventResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; asset_id: unknown } } & {
              query: { before?: unknown; partition_key?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/backfills': {
      $get:
        | {
            input: {
              query: { dag_id: string; limit?: unknown; offset?: unknown; order_by?: unknown }
            }
            output: BackfillCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { dag_id: string; limit?: unknown; offset?: unknown; order_by?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { dag_id: string; limit?: unknown; offset?: unknown; order_by?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { dag_id: string; limit?: unknown; offset?: unknown; order_by?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { json: BackfillPostBody }
            output: BackfillResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/api/v2/backfills/:backfill_id': {
      $get:
        | {
            input: { param: { backfill_id: unknown } }
            output: BackfillResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/backfills/:backfill_id/dag_runs': {
      $get:
        | {
            input: { param: { backfill_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown; order_by?: unknown }
            }
            output: BackfillDagRunCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { backfill_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown; order_by?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { backfill_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown; order_by?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { backfill_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown; order_by?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { backfill_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown; order_by?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/backfills/:backfill_id/pause': {
      $put:
        | {
            input: { param: { backfill_id: unknown } }
            output: BackfillResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/backfills/:backfill_id/unpause': {
      $put:
        | {
            input: { param: { backfill_id: unknown } }
            output: BackfillResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/backfills/:backfill_id/cancel': {
      $put:
        | {
            input: { param: { backfill_id: unknown } }
            output: BackfillResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { backfill_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/backfills/dry_run': {
      $post:
        | {
            input: { json: BackfillPostBody }
            output: DryRunBackfillCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: BackfillPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/api/v2/connections/:connection_id': {
      $delete:
        | {
            input: { param: { connection_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { connection_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { connection_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { connection_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { connection_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { connection_id: string } }
            output: ConnectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connection_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { connection_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { connection_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { connection_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { connection_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: ConnectionBody }
            output: ConnectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connection_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: ConnectionBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { connection_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: ConnectionBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { connection_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: ConnectionBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { connection_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: ConnectionBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { connection_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: ConnectionBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/connections/enqueue-test': {
      $get:
        | {
            input: { header: { 'Airflow-Connection-Test-Token': string } }
            output: AsyncConnectionTestResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Airflow-Connection-Test-Token': string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Airflow-Connection-Test-Token': string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Airflow-Connection-Test-Token': string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'Airflow-Connection-Test-Token': string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { json: ConnectionTestRequestBody }
            output: ConnectionTestQueuedResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: ConnectionTestRequestBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ConnectionTestRequestBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ConnectionTestRequestBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: ConnectionTestRequestBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/connections': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                connection_id_pattern?: unknown
                connection_id_prefix_pattern?: unknown
              }
            }
            output: ConnectionCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                connection_id_pattern?: unknown
                connection_id_prefix_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                connection_id_pattern?: unknown
                connection_id_prefix_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                connection_id_pattern?: unknown
                connection_id_prefix_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                connection_id_pattern?: unknown
                connection_id_prefix_pattern?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { json: ConnectionBody }
            output: ConnectionResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ConnectionBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ConnectionBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ConnectionBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: ConnectionBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { json: BulkBodyConnectionBody }
            output: BulkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkBodyConnectionBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BulkBodyConnectionBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BulkBodyConnectionBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/connections/test': {
      $post:
        | {
            input: { json: ConnectionTestBody }
            output: ConnectionTestResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ConnectionTestBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ConnectionTestBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ConnectionTestBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: ConnectionTestBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/connections/defaults': {
      $post:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: HTTPExceptionResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: HTTPExceptionResponse; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: DAGRunResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: DAGRunPatchBody }
            output: DAGRunResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: DAGRunPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: DAGRunPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: DAGRunPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: DAGRunPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: DAGRunPatchBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns': {
      $patch:
        | {
            input: { param: { dag_id: string } } & { json: BulkBodyBulkDAGRunBody }
            output: BulkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & { json: BulkBodyBulkDAGRunBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & { json: BulkBodyBulkDAGRunBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & { json: BulkBodyBulkDAGRunBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { dag_id: string } } & {
              query: {
                partition_date_gte?: unknown
                partition_date_lte?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                conf_contains?: string
                run_type?: unknown
                state?: unknown
                dag_version?: unknown
                bundle_version?: unknown
                teams?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                order_by?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                triggering_user_name_pattern?: unknown
                triggering_user_name_prefix_pattern?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                partition_key_pattern?: unknown
                partition_key_prefix_pattern?: unknown
                consuming_asset_pattern?: unknown
              }
            }
            output: DAGRunCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                partition_date_gte?: unknown
                partition_date_lte?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                conf_contains?: string
                run_type?: unknown
                state?: unknown
                dag_version?: unknown
                bundle_version?: unknown
                teams?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                order_by?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                triggering_user_name_pattern?: unknown
                triggering_user_name_prefix_pattern?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                partition_key_pattern?: unknown
                partition_key_prefix_pattern?: unknown
                consuming_asset_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                partition_date_gte?: unknown
                partition_date_lte?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                conf_contains?: string
                run_type?: unknown
                state?: unknown
                dag_version?: unknown
                bundle_version?: unknown
                teams?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                order_by?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                triggering_user_name_pattern?: unknown
                triggering_user_name_prefix_pattern?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                partition_key_pattern?: unknown
                partition_key_prefix_pattern?: unknown
                consuming_asset_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                partition_date_gte?: unknown
                partition_date_lte?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                conf_contains?: string
                run_type?: unknown
                state?: unknown
                dag_version?: unknown
                bundle_version?: unknown
                teams?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                order_by?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                triggering_user_name_pattern?: unknown
                triggering_user_name_prefix_pattern?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                partition_key_pattern?: unknown
                partition_key_prefix_pattern?: unknown
                consuming_asset_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                partition_date_gte?: unknown
                partition_date_lte?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                conf_contains?: string
                run_type?: unknown
                state?: unknown
                dag_version?: unknown
                bundle_version?: unknown
                teams?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                order_by?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                triggering_user_name_pattern?: unknown
                triggering_user_name_prefix_pattern?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                partition_key_pattern?: unknown
                partition_key_prefix_pattern?: unknown
                consuming_asset_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                partition_date_gte?: unknown
                partition_date_lte?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                conf_contains?: string
                run_type?: unknown
                state?: unknown
                dag_version?: unknown
                bundle_version?: unknown
                teams?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                order_by?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                triggering_user_name_pattern?: unknown
                triggering_user_name_prefix_pattern?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                partition_key_pattern?: unknown
                partition_key_prefix_pattern?: unknown
                consuming_asset_pattern?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { dag_id: any } } & { json: TriggerDAGRunPostBody }
            output: DAGRunResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: any } } & { json: TriggerDAGRunPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: any } } & { json: TriggerDAGRunPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: any } } & { json: TriggerDAGRunPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: any } } & { json: TriggerDAGRunPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: any } } & { json: TriggerDAGRunPostBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: any } } & { json: TriggerDAGRunPostBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/upstreamAssetEvents': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: AssetEventCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/clear': {
      $post:
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & { json: DAGRunClearBody }
            output: ClearTaskInstanceCollectionResponse | DAGRunResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & { json: DAGRunClearBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & { json: DAGRunClearBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & { json: DAGRunClearBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & { json: DAGRunClearBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/wait': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { interval: unknown; result?: string[] | null }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { interval: unknown; result?: string[] | null }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { interval: unknown; result?: string[] | null }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { interval: unknown; result?: string[] | null }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { interval: unknown; result?: string[] | null }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { interval: unknown; result?: string[] | null }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: { interval: unknown; result?: string[] | null }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/list': {
      $post:
        | {
            input: { param: { dag_id: '~' } } & { json: DAGRunsBatchBody }
            output: DAGRunCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: '~' } } & { json: DAGRunsBatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: '~' } } & { json: DAGRunsBatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: '~' } } & { json: DAGRunsBatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: '~' } } & { json: DAGRunsBatchBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/clearDagRuns': {
      $post:
        | {
            input: { param: { dag_id: string } } & { json: BulkDAGRunClearBody }
            output: ClearTaskInstanceCollectionResponse | DAGRunCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & { json: BulkDAGRunClearBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } } & { json: BulkDAGRunClearBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & { json: BulkDAGRunClearBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & { json: BulkDAGRunClearBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } } & { json: BulkDAGRunClearBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/clearPartitions': {
      $post:
        | {
            input: { param: { dag_id: string } } & { json: ClearPartitionsBody }
            output: ClearPartitionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearPartitionsBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearPartitionsBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearPartitionsBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearPartitionsBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearPartitionsBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dagSources/:dag_id': {
      $get:
        | {
            input: { param: { dag_id: string } } & { query: { version_number?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: DAGSourceResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & { query: { version_number?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & { query: { version_number?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } } & { query: { version_number?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & { query: { version_number?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & { query: { version_number?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } } & { query: { version_number?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 406
          }
        | {
            input: { param: { dag_id: string } } & { query: { version_number?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dagBundles': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown; order_by?: unknown } }
            output: DagBundleCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown; order_by?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown; order_by?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown; order_by?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dagBundles/:bundle_name': {
      $get:
        | {
            input: { param: { bundle_name: string } }
            output: DagBundleDetailResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bundle_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { bundle_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { bundle_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { bundle_name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dagBundles/:bundle_name/files': {
      $get:
        | {
            input: { param: { bundle_name: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: DagBundleFileCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { bundle_name: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { bundle_name: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { bundle_name: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { bundle_name: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dagStats': {
      $get:
        | {
            input: { query: { dag_ids?: unknown } }
            output: DagStatsCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { dag_ids?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { dag_ids?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { dag_ids?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { dag_ids?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { dag_ids?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/config': {
      $get:
        | {
            input: { query: { section?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: Config
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { section?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { query: { section?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { section?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { section?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { section?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 406
          }
        | {
            input: { query: { section?: unknown } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/config/section/:section/option/:option': {
      $get:
        | {
            input: { param: { section: string; option: string } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: Config
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { section: string; option: string } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { section: string; option: string } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { section: string; option: string } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { section: string; option: string } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { section: string; option: string } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 406
          }
        | {
            input: { param: { section: string; option: string } } & {
              header: { accept?: 'application/json' | 'text/plain' | '*/*' }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dagWarnings': {
      $get:
        | {
            input: {
              query: {
                dag_id?: unknown
                warning_type?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: DAGWarningCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                dag_id?: unknown
                warning_type?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                dag_id?: unknown
                warning_type?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                dag_id?: unknown
                warning_type?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags': {
      $get:
        | {
            input: {
              query: {
                is_scheduled?: unknown
                limit?: unknown
                offset?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                owners?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                dag_display_name_pattern?: unknown
                dag_display_name_prefix_pattern?: unknown
                exclude_stale?: string
                paused?: unknown
                has_import_errors?: unknown
                last_dag_run_state?: unknown
                bundle_name?: unknown
                bundle_version?: unknown
                has_asset_schedule?: unknown
                asset_dependency?: unknown
                dag_run_start_date_gte?: unknown
                dag_run_start_date_gt?: unknown
                dag_run_start_date_lte?: unknown
                dag_run_start_date_lt?: unknown
                dag_run_end_date_gte?: unknown
                dag_run_end_date_gt?: unknown
                dag_run_end_date_lte?: unknown
                dag_run_end_date_lt?: unknown
                dag_run_state?: unknown
                order_by?: unknown
                is_favorite?: unknown
                timetable_type?: unknown
              }
            }
            output: DAGCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                is_scheduled?: unknown
                limit?: unknown
                offset?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                owners?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                dag_display_name_pattern?: unknown
                dag_display_name_prefix_pattern?: unknown
                exclude_stale?: string
                paused?: unknown
                has_import_errors?: unknown
                last_dag_run_state?: unknown
                bundle_name?: unknown
                bundle_version?: unknown
                has_asset_schedule?: unknown
                asset_dependency?: unknown
                dag_run_start_date_gte?: unknown
                dag_run_start_date_gt?: unknown
                dag_run_start_date_lte?: unknown
                dag_run_start_date_lt?: unknown
                dag_run_end_date_gte?: unknown
                dag_run_end_date_gt?: unknown
                dag_run_end_date_lte?: unknown
                dag_run_end_date_lt?: unknown
                dag_run_state?: unknown
                order_by?: unknown
                is_favorite?: unknown
                timetable_type?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                is_scheduled?: unknown
                limit?: unknown
                offset?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                owners?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                dag_display_name_pattern?: unknown
                dag_display_name_prefix_pattern?: unknown
                exclude_stale?: string
                paused?: unknown
                has_import_errors?: unknown
                last_dag_run_state?: unknown
                bundle_name?: unknown
                bundle_version?: unknown
                has_asset_schedule?: unknown
                asset_dependency?: unknown
                dag_run_start_date_gte?: unknown
                dag_run_start_date_gt?: unknown
                dag_run_start_date_lte?: unknown
                dag_run_start_date_lt?: unknown
                dag_run_end_date_gte?: unknown
                dag_run_end_date_gt?: unknown
                dag_run_end_date_lte?: unknown
                dag_run_end_date_lt?: unknown
                dag_run_state?: unknown
                order_by?: unknown
                is_favorite?: unknown
                timetable_type?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                is_scheduled?: unknown
                limit?: unknown
                offset?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                owners?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                dag_display_name_pattern?: unknown
                dag_display_name_prefix_pattern?: unknown
                exclude_stale?: string
                paused?: unknown
                has_import_errors?: unknown
                last_dag_run_state?: unknown
                bundle_name?: unknown
                bundle_version?: unknown
                has_asset_schedule?: unknown
                asset_dependency?: unknown
                dag_run_start_date_gte?: unknown
                dag_run_start_date_gt?: unknown
                dag_run_start_date_lte?: unknown
                dag_run_start_date_lt?: unknown
                dag_run_end_date_gte?: unknown
                dag_run_end_date_gt?: unknown
                dag_run_end_date_lte?: unknown
                dag_run_end_date_lt?: unknown
                dag_run_state?: unknown
                order_by?: unknown
                is_favorite?: unknown
                timetable_type?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: {
              query: {
                update_mask?: string[] | null
                limit?: unknown
                offset?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                owners?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                exclude_stale?: string
                paused?: unknown
              }
            } & { json: DAGPatchBody }
            output: DAGCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                update_mask?: string[] | null
                limit?: unknown
                offset?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                owners?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                exclude_stale?: string
                paused?: unknown
              }
            } & { json: DAGPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                update_mask?: string[] | null
                limit?: unknown
                offset?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                owners?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                exclude_stale?: string
                paused?: unknown
              }
            } & { json: DAGPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                update_mask?: string[] | null
                limit?: unknown
                offset?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                owners?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                exclude_stale?: string
                paused?: unknown
              }
            } & { json: DAGPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                update_mask?: string[] | null
                limit?: unknown
                offset?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                owners?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                exclude_stale?: string
                paused?: unknown
              }
            } & { json: DAGPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                update_mask?: string[] | null
                limit?: unknown
                offset?: unknown
                tags?: unknown
                tags_match_mode?: unknown
                owners?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                exclude_stale?: string
                paused?: unknown
              }
            } & { json: DAGPatchBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id': {
      $get:
        | {
            input: { param: { dag_id: string } }
            output: DAGResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { dag_id: string } } & { query: { update_mask?: string[] | null } } & {
              json: DAGPatchBody
            }
            output: DAGResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & { query: { update_mask?: string[] | null } } & {
              json: DAGPatchBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } } & { query: { update_mask?: string[] | null } } & {
              json: DAGPatchBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & { query: { update_mask?: string[] | null } } & {
              json: DAGPatchBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & { query: { update_mask?: string[] | null } } & {
              json: DAGPatchBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } } & { query: { update_mask?: string[] | null } } & {
              json: DAGPatchBody
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | { input: { param: { dag_id: string } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/details': {
      $get:
        | {
            input: { param: { dag_id: string } }
            output: DAGDetailsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/bulk': {
      $patch:
        | {
            input: { json: BulkBodyBulkDAGBody }
            output: BulkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkBodyBulkDAGBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BulkBodyBulkDAGBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BulkBodyBulkDAGBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/favorite': {
      $post:
        | { input: { param: { dag_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/unfavorite': {
      $post:
        | { input: { param: { dag_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/eventLogs/:event_log_id': {
      $get:
        | {
            input: { param: { event_log_id: unknown } }
            output: EventLogResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { event_log_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { event_log_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { event_log_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { event_log_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/eventLogs': {
      $get:
        | {
            input: {
              query: {
                region_id?: unknown
                region_index?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                dag_id?: unknown
                task_id?: unknown
                task_instance_id?: unknown
                run_id?: unknown
                map_index?: unknown
                try_number?: unknown
                owner?: unknown
                event?: unknown
                excluded_events?: string[] | null
                included_events?: string[] | null
                before?: unknown
                after?: unknown
                dag_id_pattern?: unknown
                task_id_pattern?: unknown
                run_id_pattern?: unknown
                owner_pattern?: unknown
                owner_display_name_pattern?: unknown
                event_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                task_id_prefix_pattern?: unknown
                run_id_prefix_pattern?: unknown
                owner_prefix_pattern?: unknown
                owner_display_name_prefix_pattern?: unknown
                event_prefix_pattern?: unknown
                teams?: unknown
              }
            }
            output: EventLogCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                region_id?: unknown
                region_index?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                dag_id?: unknown
                task_id?: unknown
                task_instance_id?: unknown
                run_id?: unknown
                map_index?: unknown
                try_number?: unknown
                owner?: unknown
                event?: unknown
                excluded_events?: string[] | null
                included_events?: string[] | null
                before?: unknown
                after?: unknown
                dag_id_pattern?: unknown
                task_id_pattern?: unknown
                run_id_pattern?: unknown
                owner_pattern?: unknown
                owner_display_name_pattern?: unknown
                event_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                task_id_prefix_pattern?: unknown
                run_id_prefix_pattern?: unknown
                owner_prefix_pattern?: unknown
                owner_display_name_prefix_pattern?: unknown
                event_prefix_pattern?: unknown
                teams?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                region_id?: unknown
                region_index?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                dag_id?: unknown
                task_id?: unknown
                task_instance_id?: unknown
                run_id?: unknown
                map_index?: unknown
                try_number?: unknown
                owner?: unknown
                event?: unknown
                excluded_events?: string[] | null
                included_events?: string[] | null
                before?: unknown
                after?: unknown
                dag_id_pattern?: unknown
                task_id_pattern?: unknown
                run_id_pattern?: unknown
                owner_pattern?: unknown
                owner_display_name_pattern?: unknown
                event_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                task_id_prefix_pattern?: unknown
                run_id_prefix_pattern?: unknown
                owner_prefix_pattern?: unknown
                owner_display_name_prefix_pattern?: unknown
                event_prefix_pattern?: unknown
                teams?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                region_id?: unknown
                region_index?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                dag_id?: unknown
                task_id?: unknown
                task_instance_id?: unknown
                run_id?: unknown
                map_index?: unknown
                try_number?: unknown
                owner?: unknown
                event?: unknown
                excluded_events?: string[] | null
                included_events?: string[] | null
                before?: unknown
                after?: unknown
                dag_id_pattern?: unknown
                task_id_pattern?: unknown
                run_id_pattern?: unknown
                owner_pattern?: unknown
                owner_display_name_pattern?: unknown
                event_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                task_id_prefix_pattern?: unknown
                run_id_prefix_pattern?: unknown
                owner_prefix_pattern?: unknown
                owner_display_name_prefix_pattern?: unknown
                event_prefix_pattern?: unknown
                teams?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                region_id?: unknown
                region_index?: unknown
                cursor?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                dag_id?: unknown
                task_id?: unknown
                task_instance_id?: unknown
                run_id?: unknown
                map_index?: unknown
                try_number?: unknown
                owner?: unknown
                event?: unknown
                excluded_events?: string[] | null
                included_events?: string[] | null
                before?: unknown
                after?: unknown
                dag_id_pattern?: unknown
                task_id_pattern?: unknown
                run_id_pattern?: unknown
                owner_pattern?: unknown
                owner_display_name_pattern?: unknown
                event_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                task_id_prefix_pattern?: unknown
                run_id_prefix_pattern?: unknown
                owner_prefix_pattern?: unknown
                owner_display_name_prefix_pattern?: unknown
                event_prefix_pattern?: unknown
                teams?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/links': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                try_number?: unknown
              }
            }
            output: ExtraLinkCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                try_number?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                try_number?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                try_number?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                try_number?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                try_number?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                try_number?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/importErrors/:import_error_id': {
      $get:
        | {
            input: { param: { import_error_id: unknown } }
            output: ImportErrorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { import_error_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { import_error_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { import_error_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { import_error_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/importErrors': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                filename_pattern?: unknown
                filename_prefix_pattern?: unknown
                filename?: unknown
                bundle_name?: unknown
              }
            }
            output: ImportErrorCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                filename_pattern?: unknown
                filename_prefix_pattern?: unknown
                filename?: unknown
                bundle_name?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                filename_pattern?: unknown
                filename_prefix_pattern?: unknown
                filename?: unknown
                bundle_name?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                filename_pattern?: unknown
                filename_prefix_pattern?: unknown
                filename?: unknown
                bundle_name?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/jobs': {
      $get:
        | {
            input: {
              query: {
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                job_state?: unknown
                dag_id?: unknown
                job_type?: unknown
                hostname?: unknown
                executor_class?: unknown
                teams?: unknown
                is_alive?: unknown
              }
            }
            output: JobCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                job_state?: unknown
                dag_id?: unknown
                job_type?: unknown
                hostname?: unknown
                executor_class?: unknown
                teams?: unknown
                is_alive?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                job_state?: unknown
                dag_id?: unknown
                job_type?: unknown
                hostname?: unknown
                executor_class?: unknown
                teams?: unknown
                is_alive?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                job_state?: unknown
                dag_id?: unknown
                job_type?: unknown
                hostname?: unknown
                executor_class?: unknown
                teams?: unknown
                is_alive?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                job_state?: unknown
                dag_id?: unknown
                job_type?: unknown
                hostname?: unknown
                executor_class?: unknown
                teams?: unknown
                is_alive?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/plugins': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: PluginCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/plugins/importErrors': {
      $get:
        | {
            input: {}
            output: PluginImportErrorCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: HTTPExceptionResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: HTTPExceptionResponse; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/api/v2/pools/:pool_name': {
      $delete:
        | { input: { param: { pool_name: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { pool_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pool_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pool_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pool_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pool_name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { pool_name: string } }
            output: PoolResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pool_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pool_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pool_name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { pool_name: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: PoolPatchBody }
            output: PoolResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pool_name: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: PoolPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pool_name: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: PoolPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pool_name: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: PoolPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pool_name: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: PoolPatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pool_name: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: PoolPatchBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/pools': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
              }
            }
            output: PoolCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | { input: { json: PoolBody }; output: PoolResponse; outputFormat: 'json'; status: 201 }
        | {
            input: { json: PoolBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PoolBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: PoolBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: PoolBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { json: BulkBodyPoolBody }
            output: BulkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkBodyPoolBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BulkBodyPoolBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BulkBodyPoolBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/providers': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: ProviderCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/providers/:provider_name': {
      $get:
        | {
            input: { param: { provider_name: string } }
            output: ProviderDetailsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { provider_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { provider_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { provider_name: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { provider_name: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/assets/:asset_id/state-store': {
      $get:
        | {
            input: { param: { asset_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: AssetStateStoreCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { asset_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { asset_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { asset_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { asset_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | { input: { param: { asset_id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { asset_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/assets/:asset_id/state-store/:key': {
      $get:
        | {
            input: { param: { key: string; asset_id: unknown } }
            output: AssetStateStoreResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key: string; asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { key: string; asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string; asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { key: string; asset_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: { param: { key: string; asset_id: unknown } } & { json: AssetStateStoreBody }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { key: string; asset_id: unknown } } & { json: AssetStateStoreBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { key: string; asset_id: unknown } } & { json: AssetStateStoreBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string; asset_id: unknown } } & { json: AssetStateStoreBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { key: string; asset_id: unknown } } & { json: AssetStateStoreBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { key: string; asset_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { key: string; asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { key: string; asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string; asset_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { key: string; asset_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                include_reserved?: string
              }
            }
            output: TaskStateStoreCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                include_reserved?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                include_reserved?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                include_reserved?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                include_reserved?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                include_reserved?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                include_reserved?: string
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                all_map_indices?: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                all_map_indices?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                all_map_indices?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                all_map_indices?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                all_map_indices?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                all_map_indices?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                all_map_indices?: string
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/state-store/:key': {
      $get:
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: TaskStateStoreResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $put:
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStoreBody
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStoreBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStoreBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStoreBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStoreBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStoreBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStoreBody
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStorePatchBody
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStorePatchBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStorePatchBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStorePatchBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStorePatchBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStorePatchBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } } & {
              json: TaskStateStorePatchBody
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { key: string; dag_id: string; dag_run_id: string; task_id: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries/:xcom_key': {
      $get:
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                deserialize?: string
                stringify?: string
              }
            }
            output: XComResponseNative | XComResponseString
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                deserialize?: string
                stringify?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                deserialize?: string
                stringify?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                deserialize?: string
                stringify?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                deserialize?: string
                stringify?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                deserialize?: string
                stringify?: string
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & {
              query: {
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                deserialize?: string
                stringify?: string
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { json: XComUpdateBody }
            output: XComResponseNative
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { json: XComUpdateBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { json: XComUpdateBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { json: XComUpdateBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { json: XComUpdateBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { json: XComUpdateBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { json: XComUpdateBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; task_id: string; dag_run_id: string; xcom_key: string }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/xcomEntries': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                xcom_key?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                exclude_internal_keys?: string
                limit?: unknown
                offset?: unknown
                xcom_key_pattern?: unknown
                xcom_key_prefix_pattern?: unknown
                dag_display_name_pattern?: unknown
                dag_display_name_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index_filter?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                teams?: unknown
                order_by?: unknown
              }
            }
            output: XComCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                xcom_key?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                exclude_internal_keys?: string
                limit?: unknown
                offset?: unknown
                xcom_key_pattern?: unknown
                xcom_key_prefix_pattern?: unknown
                dag_display_name_pattern?: unknown
                dag_display_name_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index_filter?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                teams?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                xcom_key?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                exclude_internal_keys?: string
                limit?: unknown
                offset?: unknown
                xcom_key_pattern?: unknown
                xcom_key_prefix_pattern?: unknown
                dag_display_name_pattern?: unknown
                dag_display_name_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index_filter?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                teams?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                xcom_key?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                exclude_internal_keys?: string
                limit?: unknown
                offset?: unknown
                xcom_key_pattern?: unknown
                xcom_key_prefix_pattern?: unknown
                dag_display_name_pattern?: unknown
                dag_display_name_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index_filter?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                teams?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                xcom_key?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                exclude_internal_keys?: string
                limit?: unknown
                offset?: unknown
                xcom_key_pattern?: unknown
                xcom_key_prefix_pattern?: unknown
                dag_display_name_pattern?: unknown
                dag_display_name_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index_filter?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                teams?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                xcom_key?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
                exclude_internal_keys?: string
                limit?: unknown
                offset?: unknown
                xcom_key_pattern?: unknown
                xcom_key_prefix_pattern?: unknown
                dag_display_name_pattern?: unknown
                dag_display_name_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index_filter?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                teams?: unknown
                order_by?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { param: { dag_id: string; task_id: string; dag_run_id: string } } & {
              json: XComCreateBody
            }
            output: XComResponseNative
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { dag_id: string; task_id: string; dag_run_id: string } } & {
              json: XComCreateBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; task_id: string; dag_run_id: string } } & {
              json: XComCreateBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; task_id: string; dag_run_id: string } } & {
              json: XComCreateBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; task_id: string; dag_run_id: string } } & {
              json: XComCreateBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; task_id: string; dag_run_id: string } } & {
              json: XComCreateBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; task_id: string; dag_run_id: string } } & {
              json: XComCreateBody
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            }
            output: TaskInstanceResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: TaskInstanceCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $delete:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/listMapped': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: TaskInstanceCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/dependencies': {
      $get:
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: TaskDependencyCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/dependencies': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: TaskDependencyCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/tries': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: TaskInstanceHistoryCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: { map_index?: unknown; region_id?: unknown; region_index?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/tries': {
      $get:
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: TaskInstanceHistoryCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index': {
      $get:
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: TaskInstanceResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: TaskInstanceCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                loop_id?: unknown
                iteration?: unknown
                cursor?: unknown
                task_id?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                task_display_name_pattern?: unknown
                task_display_name_prefix_pattern?: unknown
                task_group_id?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                teams?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: TaskInstanceCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                loop_id?: unknown
                iteration?: unknown
                cursor?: unknown
                task_id?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                task_display_name_pattern?: unknown
                task_display_name_prefix_pattern?: unknown
                task_group_id?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                teams?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                loop_id?: unknown
                iteration?: unknown
                cursor?: unknown
                task_id?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                task_display_name_pattern?: unknown
                task_display_name_prefix_pattern?: unknown
                task_group_id?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                teams?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                loop_id?: unknown
                iteration?: unknown
                cursor?: unknown
                task_id?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                task_display_name_pattern?: unknown
                task_display_name_prefix_pattern?: unknown
                task_group_id?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                teams?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                loop_id?: unknown
                iteration?: unknown
                cursor?: unknown
                task_id?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                task_display_name_pattern?: unknown
                task_display_name_prefix_pattern?: unknown
                task_group_id?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                teams?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                loop_id?: unknown
                iteration?: unknown
                cursor?: unknown
                task_id?: unknown
                run_after_gte?: unknown
                run_after_gt?: unknown
                run_after_lte?: unknown
                run_after_lt?: unknown
                logical_date_gte?: unknown
                logical_date_gt?: unknown
                logical_date_lte?: unknown
                logical_date_lt?: unknown
                start_date_gte?: unknown
                start_date_gt?: unknown
                start_date_lte?: unknown
                start_date_lt?: unknown
                end_date_gte?: unknown
                end_date_gt?: unknown
                end_date_lte?: unknown
                end_date_lt?: unknown
                updated_at_gte?: unknown
                updated_at_gt?: unknown
                updated_at_lte?: unknown
                updated_at_lt?: unknown
                duration_gte?: unknown
                duration_gt?: unknown
                duration_lte?: unknown
                duration_lt?: unknown
                task_display_name_pattern?: unknown
                task_display_name_prefix_pattern?: unknown
                task_group_id?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                run_id_pattern?: unknown
                run_id_prefix_pattern?: unknown
                state?: unknown
                pool?: unknown
                pool_name_pattern?: unknown
                pool_name_prefix_pattern?: unknown
                queue?: unknown
                queue_name_pattern?: unknown
                queue_name_prefix_pattern?: unknown
                executor?: unknown
                version_number?: unknown
                teams?: unknown
                try_number?: unknown
                operator?: unknown
                operator_name_pattern?: unknown
                operator_name_prefix_pattern?: unknown
                map_index?: unknown
                rendered_map_index_pattern?: unknown
                rendered_map_index_prefix_pattern?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              json: BulkBodyBulkTaskInstanceBody
            }
            output: BulkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              json: BulkBodyBulkTaskInstanceBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              json: BulkBodyBulkTaskInstanceBody
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              json: BulkBodyBulkTaskInstanceBody
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/list': {
      $post:
        | {
            input: { param: { dag_id: '~'; dag_run_id: '~' } } & { json: TaskInstancesBatchBody }
            output: TaskInstanceCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: '~'; dag_run_id: '~' } } & { json: TaskInstancesBatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: '~'; dag_run_id: '~' } } & { json: TaskInstancesBatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: '~'; dag_run_id: '~' } } & { json: TaskInstancesBatchBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: '~'; dag_run_id: '~' } } & { json: TaskInstancesBatchBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/tries/:task_try_number': {
      $get:
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
              }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: TaskInstanceHistoryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
              }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
              }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
              }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
              }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
              }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
              }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/tries/:task_try_number': {
      $get:
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
                map_index: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: TaskInstanceHistoryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
                map_index: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
                map_index: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
                map_index: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
                map_index: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
                map_index: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                task_try_number: unknown
                map_index: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/clearTaskInstances': {
      $post:
        | {
            input: { param: { dag_id: string } } & { json: ClearTaskInstancesBody }
            output: TaskInstanceCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearTaskInstancesBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearTaskInstancesBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearTaskInstancesBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearTaskInstancesBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearTaskInstancesBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string } } & { json: ClearTaskInstancesBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskGroupInstances/:group_id': {
      $patch:
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: TaskInstanceCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskGroupInstances/:group_id/dry_run': {
      $patch:
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: TaskInstanceCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; group_id: string } } & {
              query: { region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/dry_run': {
      $patch:
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: TaskInstanceCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & {
              query: { update_mask?: string[] | null; region_id?: unknown; region_index?: unknown }
            } & { json: PatchTaskInstanceBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/dry_run': {
      $patch:
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: TaskInstanceCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string; task_id: string } } & {
              query: {
                map_index?: unknown
                update_mask?: string[] | null
                region_id?: unknown
                region_index?: unknown
              }
            } & { json: PatchTaskInstanceBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/tasks': {
      $get:
        | {
            input: { param: { dag_id: string } } & { query: { order_by?: string } }
            output: TaskCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & { query: { order_by?: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } } & { query: { order_by?: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & { query: { order_by?: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & { query: { order_by?: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } } & { query: { order_by?: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/tasks/:task_id': {
      $get:
        | {
            input: { param: { dag_id: string; task_id: any } } & {
              query: { version_number?: unknown }
            }
            output: TaskResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; task_id: any } } & {
              query: { version_number?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; task_id: any } } & {
              query: { version_number?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; task_id: any } } & {
              query: { version_number?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; task_id: any } } & {
              query: { version_number?: unknown }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; task_id: any } } & {
              query: { version_number?: unknown }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/triggers': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                kind?: unknown
                status?: unknown
                triggerer_hostname?: unknown
                dag_id?: unknown
                asset_id?: unknown
                scheduled_dag_id?: unknown
                teams?: unknown
              }
            }
            output: TriggerCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                kind?: unknown
                status?: unknown
                triggerer_hostname?: unknown
                dag_id?: unknown
                asset_id?: unknown
                scheduled_dag_id?: unknown
                teams?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                kind?: unknown
                status?: unknown
                triggerer_hostname?: unknown
                dag_id?: unknown
                asset_id?: unknown
                scheduled_dag_id?: unknown
                teams?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                kind?: unknown
                status?: unknown
                triggerer_hostname?: unknown
                dag_id?: unknown
                asset_id?: unknown
                scheduled_dag_id?: unknown
                teams?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                kind?: unknown
                status?: unknown
                triggerer_hostname?: unknown
                dag_id?: unknown
                asset_id?: unknown
                scheduled_dag_id?: unknown
                teams?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/triggers/:trigger_id': {
      $get:
        | {
            input: { param: { trigger_id: unknown } }
            output: TriggerDetailResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { trigger_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { trigger_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { trigger_id: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { trigger_id: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/triggers/:trigger_id/logs': {
      $get:
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { tail_lines?: unknown; token?: unknown }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: TaskInstancesLogResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { tail_lines?: unknown; token?: unknown }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { tail_lines?: unknown; token?: unknown }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { tail_lines?: unknown; token?: unknown }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { tail_lines?: unknown; token?: unknown }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { tail_lines?: unknown; token?: unknown }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { tail_lines?: unknown; token?: unknown }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { trigger_id: unknown } } & {
              query: { tail_lines?: unknown; token?: unknown }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/api/v2/variables/:variable_key': {
      $delete:
        | {
            input: { param: { variable_key: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { variable_key: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { variable_key: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { variable_key: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { variable_key: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: { param: { variable_key: string } }
            output: VariableResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { variable_key: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { variable_key: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { variable_key: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { variable_key: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { param: { variable_key: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: VariableBody }
            output: VariableResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { variable_key: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: VariableBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { variable_key: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: VariableBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { variable_key: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: VariableBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { variable_key: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: VariableBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { variable_key: string } } & {
              query: { update_mask?: string[] | null }
            } & { json: VariableBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/variables': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                variable_key_pattern?: unknown
                variable_key_prefix_pattern?: unknown
              }
            }
            output: VariableCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                variable_key_pattern?: unknown
                variable_key_prefix_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                variable_key_pattern?: unknown
                variable_key_prefix_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                variable_key_pattern?: unknown
                variable_key_prefix_pattern?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $post:
        | {
            input: { json: VariableBody }
            output: VariableResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: VariableBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: VariableBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: VariableBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: VariableBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: VariableBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $patch:
        | {
            input: { json: BulkBodyVariableBody }
            output: BulkResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BulkBodyVariableBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: BulkBodyVariableBody }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: BulkBodyVariableBody }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/logs/:try_number': {
      $get:
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & {
              query: {
                full_content?: string
                token?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
              }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: TaskInstancesLogResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & {
              query: {
                full_content?: string
                token?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
              }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & {
              query: {
                full_content?: string
                token?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
              }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & {
              query: {
                full_content?: string
                token?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
              }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & {
              query: {
                full_content?: string
                token?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
              }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & {
              query: {
                full_content?: string
                token?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
              }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & {
              query: {
                full_content?: string
                token?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
              }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & {
              query: {
                full_content?: string
                token?: unknown
                map_index?: unknown
                region_id?: unknown
                region_index?: unknown
              }
            } & { header: { accept?: 'application/json' | 'application/x-ndjson' | '*/*' } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/externalLogUrl/:try_number': {
      $get:
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: ExternalLogUrlResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; try_number: unknown }
            } & { query: { map_index?: unknown; region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/parseDagFile/:file_token': {
      $put:
        | {
            input: { param: { file_token: string } }
            output: any
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { file_token: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { file_token: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { file_token: string } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { file_token: string } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dagTags': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                tag_name_pattern?: unknown
                tag_name_prefix_pattern?: unknown
              }
            }
            output: DAGTagCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                tag_name_pattern?: unknown
                tag_name_prefix_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                tag_name_pattern?: unknown
                tag_name_prefix_pattern?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                tag_name_pattern?: unknown
                tag_name_prefix_pattern?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagVersions/diff': {
      $get:
        | {
            input: { param: { dag_id: string } } & {
              query: {
                base_version_number: unknown
                target_version_number: unknown
                max_changes?: unknown
              }
            }
            output: DagVersionDiffResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                base_version_number: unknown
                target_version_number: unknown
                max_changes?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                base_version_number: unknown
                target_version_number: unknown
                max_changes?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                base_version_number: unknown
                target_version_number: unknown
                max_changes?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                base_version_number: unknown
                target_version_number: unknown
                max_changes?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                base_version_number: unknown
                target_version_number: unknown
                max_changes?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagVersions/:version_number': {
      $get:
        | {
            input: { param: { dag_id: string; version_number: unknown } }
            output: DagVersionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; version_number: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; version_number: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; version_number: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string; version_number: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagVersions': {
      $get:
        | {
            input: { param: { dag_id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                version_number?: unknown
                bundle_name?: string
                bundle_version?: unknown
                order_by?: unknown
              }
            }
            output: DAGVersionCollectionResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                version_number?: unknown
                bundle_name?: string
                bundle_version?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                version_number?: unknown
                bundle_name?: string
                bundle_version?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                version_number?: unknown
                bundle_name?: string
                bundle_version?: unknown
                order_by?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dag_id: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                version_number?: unknown
                bundle_name?: string
                bundle_version?: unknown
                order_by?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails': {
      $patch:
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } } & {
              json: UpdateHITLDetailPayload
            }
            output: HITLDetailResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } } & {
              json: UpdateHITLDetailPayload
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } } & {
              json: UpdateHITLDetailPayload
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } } & {
              json: UpdateHITLDetailPayload
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } } & {
              json: UpdateHITLDetailPayload
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } } & {
              json: UpdateHITLDetailPayload
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } } & {
              json: UpdateHITLDetailPayload
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
      $get:
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HITLDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { dag_id: string; dag_run_id: string; task_id: string; map_index: unknown }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/taskInstances/:task_id/:map_index/hitlDetails/tries/:try_number': {
      $get:
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                map_index: unknown
                try_number: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HITLDetailHistory
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                map_index: unknown
                try_number: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                map_index: unknown
                try_number: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                map_index: unknown
                try_number: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                map_index: unknown
                try_number: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                map_index: unknown
                try_number: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: {
                dag_id: string
                dag_run_id: string
                task_id: string
                map_index: unknown
                try_number: unknown
              }
            } & { query: { region_id?: unknown; region_index?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/dags/:dag_id/dagRuns/:dag_run_id/hitlDetails': {
      $get:
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                task_id?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index?: unknown
                state?: unknown
                teams?: unknown
                response_received?: unknown
                responded_by_user_id?: unknown
                responded_by_user_name?: unknown
                subject_search?: unknown
                body_search?: unknown
                created_at_gte?: unknown
                created_at_gt?: unknown
                created_at_lte?: unknown
                created_at_lt?: unknown
              }
            }
            output: HITLDetailCollection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                task_id?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index?: unknown
                state?: unknown
                teams?: unknown
                response_received?: unknown
                responded_by_user_id?: unknown
                responded_by_user_name?: unknown
                subject_search?: unknown
                body_search?: unknown
                created_at_gte?: unknown
                created_at_gt?: unknown
                created_at_lte?: unknown
                created_at_lt?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                task_id?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index?: unknown
                state?: unknown
                teams?: unknown
                response_received?: unknown
                responded_by_user_id?: unknown
                responded_by_user_name?: unknown
                subject_search?: unknown
                body_search?: unknown
                created_at_gte?: unknown
                created_at_gt?: unknown
                created_at_lte?: unknown
                created_at_lt?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                task_id?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index?: unknown
                state?: unknown
                teams?: unknown
                response_received?: unknown
                responded_by_user_id?: unknown
                responded_by_user_name?: unknown
                subject_search?: unknown
                body_search?: unknown
                created_at_gte?: unknown
                created_at_gt?: unknown
                created_at_lte?: unknown
                created_at_lt?: unknown
              }
            }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dag_id: string; dag_run_id: string } } & {
              query: {
                region_id?: unknown
                region_index?: unknown
                limit?: unknown
                offset?: unknown
                order_by?: unknown
                dag_id_pattern?: unknown
                dag_id_prefix_pattern?: unknown
                task_id?: unknown
                task_id_pattern?: unknown
                task_id_prefix_pattern?: unknown
                map_index?: unknown
                state?: unknown
                teams?: unknown
                response_received?: unknown
                responded_by_user_id?: unknown
                responded_by_user_name?: unknown
                subject_search?: unknown
                body_search?: unknown
                created_at_gte?: unknown
                created_at_gt?: unknown
                created_at_lte?: unknown
                created_at_lt?: unknown
              }
            }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/monitor/health': {
      $get: { input: {}; output: HealthInfoResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/version': {
      $get: { input: {}; output: VersionInfo; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/auth/login': {
      $get:
        | { input: { query: { next?: unknown } }; output: any; outputFormat: 'json'; status: 200 }
        | {
            input: { query: { next?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 307
          }
        | {
            input: { query: { next?: unknown } }
            output: HTTPExceptionResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { next?: unknown } }
            output: HTTPValidationError
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/api/v2/auth/cli/metadata': {
      $get: { input: {}; output: CliLoginMetadataResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/v2/auth/logout': {
      $get:
        | { input: {}; output: any; outputFormat: 'json'; status: 200 }
        | { input: {}; output: HTTPExceptionResponse; outputFormat: 'json'; status: 307 }
    }
  },
  '/'
>
export default routes
