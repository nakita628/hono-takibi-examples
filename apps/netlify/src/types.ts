type FunctionSchedule = { name?: string; cron?: string }
type Deploy = {
  id?: string
  site_id?: string
  user_id?: string
  build_id?: string
  state?: string
  name?: string
  url?: string
  ssl_url?: string
  admin_url?: string
  deploy_url?: string
  deploy_ssl_url?: string
  screenshot_url?: string
  review_id?: number
  draft?: boolean
  required?: string[]
  required_functions?: string[]
  required_edge_functions?: string[]
  required_server?: string[]
  error_message?: string
  branch?: string
  commit_ref?: string
  commit_url?: string
  skipped?: boolean
  created_at?: string
  updated_at?: string
  published_at?: string
  title?: string
  context?: string
  locked?: boolean
  review_url?: string
  framework?: string
  skew_protection_token?: string
  function_schedules?: FunctionSchedule[]
  functions_region?: string
  functions_region_overrides?: { name?: string; region?: string }[]
}
type RepoInfo = {
  id?: number
  provider?: string
  deploy_key_id?: string
  repo_path?: string
  repo_branch?: string
  dir?: string
  functions_dir?: string
  cmd?: string
  allowed_branches?: string[]
  public_repo?: boolean
  private_logs?: boolean
  repo_url?: string
  env?: { [key: string]: string }
  installation_id?: number
  stop_builds?: boolean
}
type Site = {
  id?: string
  state?: string
  plan?: string
  name?: string
  custom_domain?: string
  domain_aliases?: string[]
  branch_deploy_custom_domain?: string
  deploy_preview_custom_domain?: string
  password?: string
  notification_email?: string
  url?: string
  ssl_url?: string
  admin_url?: string
  screenshot_url?: string
  created_at?: string
  updated_at?: string
  user_id?: string
  session_id?: string
  ssl?: boolean
  force_ssl?: boolean
  managed_dns?: boolean
  deploy_url?: string
  published_deploy?: Deploy
  account_id?: string
  account_name?: string
  account_slug?: string
  git_provider?: string
  deploy_hook?: string
  capabilities?: { [key: string]: { [key: string]: unknown } }
  processing_settings?: { html?: { pretty_urls?: boolean } }
  build_settings?: RepoInfo
  id_domain?: string
  default_hooks_data?: { access_token?: string }
  build_image?: string
  prerender?: string
  functions_region?: string
  prevent_non_git_prod_deploys?: boolean
}
type Error = { code?: bigint; message: string }
type SiteSetup = Site & { repo?: RepoInfo }
type SniCertificate = {
  state?: string
  domains?: string[]
  created_at?: string
  updated_at?: string
  expires_at?: string
}
type EnvVarValue = {
  id?: string
  value?: string
  context?:
    | 'all'
    | 'dev'
    | 'dev-server'
    | 'branch-deploy'
    | 'deploy-preview'
    | 'production'
    | 'branch'
  context_parameter?: string
}
type EnvVarUser = { id?: string; full_name?: string; email?: string; avatar_url?: string }
type EnvVar = {
  key?: string
  scopes?: ('builds' | 'functions' | 'runtime' | 'post-processing')[]
  values?: EnvVarValue[]
  is_secret?: boolean
  updated_at?: string
  updated_by?: EnvVarUser
}
type SiteFunction = {
  branch?: string
  created_at?: string
  functions?: { [key: string]: unknown }[]
  id?: string
  log_type?: string
  provider?: string
}
type Form = {
  id?: string
  site_id?: string
  name?: string
  paths?: string[]
  submission_count?: number
  fields?: { [key: string]: unknown }[]
  created_at?: string
}
type Submission = {
  id?: string
  number?: number
  email?: string
  name?: string
  first_name?: string
  last_name?: string
  company?: string
  summary?: string
  body?: string
  data?: { [key: string]: unknown }
  created_at?: string
  site_url?: string
}
type File2 = { id?: string; path?: string; sha?: string; mime_type?: string; size?: bigint }
type Asset = {
  id?: string
  site_id?: string
  creator_id?: string
  name?: string
  state?: string
  content_type?: string
  url?: string
  key?: string
  visibility?: string
  size?: bigint
  created_at?: string
  updated_at?: string
}
type AssetForm = { url?: string; fields?: { [key: string]: string } }
type AssetSignature = { form?: AssetForm; asset?: Asset }
type AssetPublicSignature = { url?: string }
type Purge = { site_id?: string; site_slug?: string; cache_tags?: string[] }
type Snippet = {
  id?: number
  site_id?: string
  title?: string
  general?: string
  general_position?: string
  goal?: string
  goal_position?: string
}
type Metadata = { [key: string]: unknown }
type BuildHook = {
  id?: string
  title?: string
  branch?: string
  url?: string
  site_id?: string
  created_at?: string
}
type BuildHookSetup = { title?: string; branch?: string }
type FunctionRoute = {
  pattern?: string
  literal?: string
  expression?: string
  methods?: ('GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS')[]
  prefer_static?: boolean
}
type ExcludedFunctionRoute = { pattern?: string; literal?: string; expression?: string }
type TrafficRulesRateLimitConfig = {
  algorithm?: 'sliding_window'
  window_size?: number
  window_limit?: number
}
type TrafficRulesAggregateConfig = { keys?: { type?: 'ip' | 'domain' }[] }
type TrafficRulesConfig = {
  action?: {
    type?: string
    config?: {
      to?: string
      rate_limit_config?: TrafficRulesRateLimitConfig
      aggregate?: TrafficRulesAggregateConfig
    }
  }
}
type FunctionConfig = {
  display_name?: string
  generator?: string
  build_data?: { [key: string]: unknown }
  memory?: number
  routes?: FunctionRoute[]
  excluded_routes?: ExcludedFunctionRoute[]
  priority?: number
  region?: string
  traffic_rules?: TrafficRulesConfig
  vcpu?: number
  event_subscriptions?: string[]
}
type DeployEnvironmentVariable = {
  key: string
  value: string
  is_secret: boolean
  scopes: ('builds' | 'functions' | 'runtime' | 'post-processing')[]
}
type DeployFiles = {
  files?: { [key: string]: unknown }
  zip?: File
  draft?: boolean
  async?: boolean
  functions?: { [key: string]: unknown }
  edge_functions?: { [key: string]: unknown }
  server?: {
    sha: string
    region?: string
    instance_size?: 'small' | 'medium' | 'large'
    routes?: FunctionRoute[]
    excluded_routes?: ExcludedFunctionRoute[]
    runtime_version?: string
    scale?: { min?: bigint | null; max?: bigint | null }
    sticky_sessions?: boolean
  }
  function_schedules?: FunctionSchedule[]
  functions_config?: { [key: string]: FunctionConfig }
  branch?: string
  framework?: string
  framework_version?: string
  environment?: DeployEnvironmentVariable[]
}
type Build = {
  id?: string
  deploy_id?: string
  sha?: string
  done?: boolean
  error?: string
  created_at?: string
}
type DeployedBranch = {
  id?: string
  deploy_id?: string
  name?: string
  slug?: string
  url?: string
  ssl_url?: string
}
type BuildStatus = {
  active?: number
  pending_concurrency?: number
  enqueued?: number
  build_count?: number
  minutes?: {
    current?: number
    current_average_sec?: number
    previous?: number
    period_start_date?: string
    period_end_date?: string
    last_updated_at?: string
    included_minutes?: string
    included_minutes_with_packs?: string
  }
}
type DnsRecord = {
  id?: string
  hostname?: string
  type?: string
  value?: string
  ttl?: bigint
  priority?: bigint
  dns_zone_id?: string
  site_id?: string
  flag?: number
  tag?: string
  managed?: boolean
}
type DnsZone = {
  id?: string
  name?: string
  errors?: string[]
  supported_record_types?: string[]
  user_id?: string
  created_at?: string
  updated_at?: string
  records?: DnsRecord[]
  dns_servers?: string[]
  account_id?: string
  site_id?: string
  account_slug?: string
  account_name?: string
  domain?: string
  ipv6_enabled?: boolean
  dedicated?: boolean
}
type Function = { id?: string; name?: string; sha?: string; region?: string }
type Hook = {
  id?: string
  site_id?: string
  type?: string
  event?: string
  data?: { [key: string]: unknown }
  created_at?: string
  updated_at?: string
  disabled?: boolean
}
type HookType = { name?: string; events?: string[]; fields?: { [key: string]: unknown }[] }
type Ticket = { id?: string; client_id?: string; authorized?: boolean; created_at?: string }
type AccessToken = {
  id?: string
  access_token?: string
  user_id?: string
  user_email?: string
  created_at?: string
}
type DeployKey = { id?: string; public_key?: string; created_at?: string }
type Member = { id?: string; full_name?: string; email?: string; avatar?: string; role?: string }
type AccountAddMemberSetup = {
  role?: 'Owner' | 'Developer' | 'Billing Admin' | 'Reviewer'
  email?: string
}
type AccountUpdateMemberSetup = {
  role?: 'Owner' | 'Developer' | 'Billing Admin' | 'Reviewer'
  site_access?: 'all' | 'none' | 'selected'
  site_ids?: string[]
}
type PaymentMethod = {
  id?: string
  method_name?: string
  type?: string
  state?: string
  data?: { card_type?: string; last4?: string; email?: string }
  created_at?: string
  updated_at?: string
}
type AccountType = {
  id?: string
  name?: string
  description?: string
  capabilities?: { [key: string]: unknown }
  monthly_dollar_price?: number
  yearly_dollar_price?: number
  monthly_seats_addon_dollar_price?: number
  yearly_seats_addon_dollar_price?: number
}
type AccountUsageCapability = { included?: number; used?: number }
type AccountMembership = {
  id?: string
  name?: string
  slug?: string
  type?: string
  capabilities?: { sites?: AccountUsageCapability; collaborators?: AccountUsageCapability }
  billing_name?: string
  billing_email?: string
  billing_details?: string
  billing_period?: string
  payment_method_id?: string
  type_name?: string
  type_id?: string
  owner_ids?: string[]
  roles_allowed?: string[]
  created_at?: string
  updated_at?: string
}
type AccountSetup = {
  name: string
  type_id: string
  payment_method_id?: string
  period?: 'monthly' | 'yearly'
  extra_seats_block?: number
}
type AccountUpdateSetup = {
  name?: string
  slug?: string
  type_id?: string
  extra_seats_block?: number
  billing_name?: string
  billing_email?: string
  billing_details?: string
}
type AuditLog = {
  id?: string
  account_id?: string
  payload?: {
    actor_id?: string
    actor_name?: string
    actor_email?: string
    action?: string
    timestamp?: string
    log_type?: string
  }
}
type AgentRunnerUser = { id?: string; full_name?: string; email?: string; avatar_url?: string }
type AgentRunner = {
  id?: string
  site_id?: string
  parent_agent_runner_id?: string
  state?: string
  created_at?: string
  updated_at?: string
  done_at?: string
  title?: string
  branch?: string
  result_branch?: string
  pr_url?: string
  pr_branch?: string
  pr_state?: string
  pr_number?: number
  pr_is_being_created?: boolean
  pr_error?: string
  current_task?: string
  result_diff?: string
  sha?: string
  merge_commit_sha?: string
  merge_commit_error?: string
  merge_commit_is_being_created?: boolean
  base_deploy_id?: string
  attached_file_keys?: string[]
  active_session_created_at?: string
  has_result_diff?: boolean
  latest_session_deploy_id?: string
  latest_session_deploy_url?: string
  preview_state?: string
  user?: AgentRunnerUser
}
type AgentRunnerSetup = {
  prompt: string
  branch?: string
  deploy_id?: string
  agent?: string
  model?: string
  effort?: 'low' | 'medium' | 'high'
  mode?: 'normal' | 'ask'
}
type AgentRunnerError = Error & { error_code?: string }
type AgentRunnerSessionConfig = { agent?: string; model?: string }
type AgentRunnerSessionUsage = {
  total_input_tokens?: number
  total_output_tokens?: number
  total_cached_input_tokens?: number
  total_cached_output_tokens?: number
  total_tokens?: number
  total_credits_cost?: number
}
type AgentRunnerSessionInteraction = {
  type?: string
  status?: string
  payload?: any
  response?: any[]
}
type AgentRunnerSessionStep = { title?: string; message?: string }
type AgentRunnerSession = {
  id?: string
  agent_runner_id?: string
  dev_server_id?: string
  state?: string
  created_at?: string
  updated_at?: string
  done_at?: string
  paused_at?: string
  title?: string
  prompt?: string
  agent_config?: AgentRunnerSessionConfig
  result?: string
  result_diff?: string
  commit_sha?: string
  deploy_id?: string
  deploy_url?: string
  duration?: number
  usage?: AgentRunnerSessionUsage
  interactions?: { [key: string]: AgentRunnerSessionInteraction }
  steps?: AgentRunnerSessionStep[]
  user?: AgentRunnerUser
  attached_file_keys?: string[]
  result_zip_file_name?: string
  is_published?: boolean
}
type AgentRunnerSessionSetup = {
  prompt?: string
  agent?: string
  model?: string
  mode?: 'normal' | 'ask'
}
type AgentRunnerSessionAnswer = {
  refId: string
  response?: any[]
  skipped?: boolean
  instruction?: string
}
type ServiceInstance = {
  id?: string
  url?: string
  config?: { [key: string]: unknown }
  external_attributes?: { [key: string]: unknown }
  service_slug?: string
  service_path?: string
  service_name?: string
  env?: { [key: string]: unknown }
  snippets?: { [key: string]: unknown }[]
  auth_url?: string
  created_at?: string
  updated_at?: string
}
type IdentityUser = {
  id?: string
  email?: string
  aud?: string
  role?: string
  confirmed_at?: string
  invited_at?: string
  confirmation_sent_at?: string
  recovery_sent_at?: string
  email_change_sent_at?: string
  last_sign_in_at?: string
  app_metadata?: { provider?: string; roles?: string[] }
  user_metadata?: { [key: string]: unknown }
  created_at?: string
  updated_at?: string
}
type Service = {
  id?: string
  name?: string
  slug?: string
  service_path?: string
  long_description?: string
  description?: string
  events?: { [key: string]: unknown }[]
  tags?: string[]
  icon?: string
  manifest_url?: string
  environments?: string[]
  created_at?: string
  updated_at?: string
}
type User = {
  id?: string
  uid?: string
  full_name?: string
  avatar_url?: string
  email?: string
  affiliate_id?: string
  site_count?: bigint
  created_at?: string
  last_login?: string
  login_providers?: string[]
  onboarding_progress?: { slides?: string }
}
type SplitTestSetup = { branch_tests?: { [key: string]: unknown } }
type SplitTest = {
  id?: string
  site_id?: string
  name?: string
  path?: string
  branches?: { [key: string]: unknown }[]
  active?: boolean
  created_at?: string
  updated_at?: string
  unpublished_at?: string
}
type SplitTests = SplitTest[]
type DnsZoneSetup = { account_slug?: string; site_id?: string; name?: string }
type DnsZones = DnsZone[]
type DnsRecords = DnsRecord[]
type DnsRecordCreate = {
  type?: string
  hostname?: string
  value?: string
  ttl?: bigint
  priority?: bigint
  weight?: bigint
  port?: bigint
  flag?: bigint
  tag?: string
}
type DevServer = {
  id?: string
  site_id?: string
  branch?: string
  url?: string
  state?: string
  created_at?: string
  updated_at?: string
  starting_at?: string
  error_at?: string
  live_at?: string
  done_at?: string
  title?: string
}
type DevServerHook = {
  id?: string
  title?: string
  branch?: string
  url?: string
  site_id?: string
  created_at?: string
  type?: 'new_dev_server' | 'content_refresh'
}
type DevServerHookSetup = {
  title?: string
  branch?: string
  type?: 'new_dev_server' | 'content_refresh'
}
type ProviderDefinition = { token_env_var?: string; url_env_var?: string; models?: string[] }
type AiGatewayToken = { token?: string; url?: string; expires_at?: bigint }
type CreateDatabaseRequest = { region?: string }
type DatabaseResponse = { connection_string?: string }
type CreateDatabaseBranchRequest = {
  parent_branch_id?: string
  branch_id: string
  metadata?: { [key: string]: unknown }
}
type DatabaseBranchResponse = { connection_string?: string; metadata?: { [key: string]: unknown } }
type DatabaseBranchCompute = {
  current_state?: 'active' | 'idle'
  autoscaling_limit_min_cu?: number
  autoscaling_limit_max_cu?: number
  suspend_timeout_seconds?: bigint
  last_active?: string
}
type DatabaseBranchDetail = {
  branch_id?: string
  name?: string
  connection_string?: string
  state?: 'init' | 'creating' | 'resetting' | 'ready' | 'archived'
  logical_size_bytes?: bigint
  created_at?: string
  updated_at?: string
  last_active_at?: string
  compute?: DatabaseBranchCompute
  metadata?: { [key: string]: unknown }
}
type DatabaseBranchesResponse = { branches?: DatabaseBranchDetail[] }
type ResetDatabaseBranchRequest = { source_branch_id?: string }
type ResetDatabaseBranchResponse = {
  reset?: boolean
  connection_string?: string
  metadata?: { [key: string]: unknown }
}
type DatabaseComputeSettingsRequest = {
  min_cu?: number | null
  max_cu?: number | null
  sleep_timeout_seconds?: bigint | null
}
type DatabaseComputeSettings = { min_cu?: number; max_cu?: number; sleep_timeout_seconds?: bigint }
type DatabaseMigration = { version?: bigint; name?: string; path?: string; applied?: boolean }
type ListDatabaseMigrationsResponse = { migrations?: DatabaseMigration[] }
type DatabaseMigrationDetail = { version?: bigint; name?: string; path?: string; content?: string }
type RunDatabaseMigrationsRequest = { dry_run?: boolean }
type DatabaseSnapshotMetadata = { deploy?: { [key: string]: unknown }; source?: string }
type CreateDatabaseSnapshotRequest = {
  branch_id?: string
  name?: string
  metadata?: DatabaseSnapshotMetadata
}
type DatabaseSnapshot = {
  id?: string
  source_branch_id?: string
  manual?: boolean
  created_at?: string
  expires_at?: string
  timestamp?: string
  metadata?: DatabaseSnapshotMetadata
}
type DatabaseSnapshotsResponse = { snapshots?: DatabaseSnapshot[] }
type RestoreDatabaseSnapshotRequest = { branch_id?: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/sites': {
      $get:
        | {
            input: {
              query: {
                name?: string
                filter?: 'all' | 'owner' | 'guest'
                page?: unknown
                per_page?: unknown
              }
            }
            output: Site[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name?: string
                filter?: 'all' | 'owner' | 'guest'
                page?: unknown
                per_page?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { configure_dns?: string } } & { json: SiteSetup }
            output: Site
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { configure_dns?: string } } & { json: SiteSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id': {
      $get:
        | { input: { param: { site_id: string } }; output: Site; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { site_id: string } } & { json: SiteSetup }
            output: Site
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & { json: SiteSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { site_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/ssl': {
      $post:
        | {
            input: { param: { site_id: string } } & {
              query: { certificate?: string; key?: string; ca_certificates?: string }
            }
            output: SniCertificate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & {
              query: { certificate?: string; key?: string; ca_certificates?: string }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { site_id: string } } & {
              query: { certificate?: string; key?: string; ca_certificates?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { site_id: string } }
            output: SniCertificate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/ssl/certificates': {
      $get:
        | {
            input: { param: { site_id: string } } & { query: { domain: string } }
            output: SniCertificate[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & { query: { domain: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { site_id: string } } & { query: { domain: string } }
            output: {}
            outputFormat: string
            status: 422
          }
    }
  } & {
    '/accounts/:account_id/env': {
      $get:
        | {
            input: { param: { account_id: string } } & {
              query: {
                context_name?:
                  | 'all'
                  | 'dev'
                  | 'dev-server'
                  | 'branch-deploy'
                  | 'deploy-preview'
                  | 'production'
                scope?: 'builds' | 'functions' | 'runtime' | 'post-processing'
                site_id?: string
              }
            }
            output: EnvVar[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              query: {
                context_name?:
                  | 'all'
                  | 'dev'
                  | 'dev-server'
                  | 'branch-deploy'
                  | 'deploy-preview'
                  | 'production'
                scope?: 'builds' | 'functions' | 'runtime' | 'post-processing'
                site_id?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { account_id: string } } & { query: { site_id?: string } } & {
              json: {
                key?: string
                scopes?: ('builds' | 'functions' | 'runtime' | 'post-processing')[]
                values?: EnvVarValue[]
                is_secret?: boolean
              }[]
            }
            output: EnvVar[]
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { account_id: string } } & { query: { site_id?: string } } & {
              json: {
                key?: string
                scopes?: ('builds' | 'functions' | 'runtime' | 'post-processing')[]
                values?: EnvVarValue[]
                is_secret?: boolean
              }[]
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/api/v1/sites/:site_id/env': {
      $get:
        | {
            input: { param: { site_id: string } } & {
              query: {
                context_name?:
                  | 'all'
                  | 'dev'
                  | 'dev-server'
                  | 'branch-deploy'
                  | 'deploy-preview'
                  | 'production'
                scope?: 'builds' | 'functions' | 'runtime' | 'post_processing'
              }
            }
            output: EnvVar[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & {
              query: {
                context_name?:
                  | 'all'
                  | 'dev'
                  | 'dev-server'
                  | 'branch-deploy'
                  | 'deploy-preview'
                  | 'production'
                scope?: 'builds' | 'functions' | 'runtime' | 'post_processing'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/accounts/:account_id/env/:key': {
      $get:
        | {
            input: { param: { account_id: string; key: string } } & { query: { site_id?: string } }
            output: EnvVar
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; key: string } } & { query: { site_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { account_id: string; key: string } } & {
              query: { site_id?: string }
            } & {
              json: {
                key?: string
                scopes?: ('builds' | 'functions' | 'runtime' | 'post-processing')[]
                values?: EnvVarValue[]
                is_secret?: boolean
              }
            }
            output: EnvVar
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string; key: string } } & {
              query: { site_id?: string }
            } & {
              json: {
                key?: string
                scopes?: ('builds' | 'functions' | 'runtime' | 'post-processing')[]
                values?: EnvVarValue[]
                is_secret?: boolean
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { account_id: string; key: string } } & {
              query: { site_id?: string }
            } & {
              json: {
                context?:
                  | 'all'
                  | 'dev'
                  | 'dev-server'
                  | 'branch-deploy'
                  | 'deploy-preview'
                  | 'production'
                  | 'branch'
                context_parameter?: string
                value?: string
              }
            }
            output: EnvVar
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { account_id: string; key: string } } & {
              query: { site_id?: string }
            } & {
              json: {
                context?:
                  | 'all'
                  | 'dev'
                  | 'dev-server'
                  | 'branch-deploy'
                  | 'deploy-preview'
                  | 'production'
                  | 'branch'
                context_parameter?: string
                value?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { account_id: string; key: string } } & { query: { site_id?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account_id: string; key: string } } & { query: { site_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/accounts/:account_id/env/:key/value/:id': {
      $delete:
        | {
            input: { param: { account_id: string; id: string; key: string } } & {
              query: { site_id?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account_id: string; id: string; key: string } } & {
              query: { site_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/functions': {
      $get:
        | {
            input: { param: { site_id: string } } & { query: { filter?: string } }
            output: SiteFunction[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & { query: { filter?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/forms': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: Form[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/forms/:form_id': {
      $delete:
        | {
            input: { param: { site_id: string; form_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; form_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/submissions': {
      $get:
        | {
            input: { param: { site_id: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: Submission[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/files': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: File2[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/assets': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: Asset[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { site_id: string } } & {
              query: { name: string; size: unknown; content_type: string; visibility?: string }
            }
            output: AssetSignature
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string } } & {
              query: { name: string; size: unknown; content_type: string; visibility?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/assets/:asset_id': {
      $get:
        | {
            input: { param: { site_id: string; asset_id: string } }
            output: Asset
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; asset_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { site_id: string; asset_id: string } } & { query: { state: string } }
            output: Asset
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; asset_id: string } } & { query: { state: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { site_id: string; asset_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; asset_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/assets/:asset_id/public_signature': {
      $get:
        | {
            input: { param: { site_id: string; asset_id: string } }
            output: AssetPublicSignature
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; asset_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/files/:file_path': {
      $get:
        | {
            input: { param: { site_id: string; file_path: string } }
            output: File2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; file_path: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/purge': {
      $post:
        | { input: { json: Purge }; output: {}; outputFormat: string; status: 202 }
        | { input: { json: Purge }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: Purge }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/sites/:site_id/snippets': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: Snippet[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { site_id: string } } & { json: Snippet }
            output: Snippet
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string } } & { json: Snippet }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/snippets/:snippet_id': {
      $get:
        | {
            input: { param: { site_id: string; snippet_id: string } }
            output: Snippet
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; snippet_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { site_id: string; snippet_id: string } } & { json: Snippet }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; snippet_id: string } } & { json: Snippet }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { site_id: string; snippet_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; snippet_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/metadata': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: Metadata
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { site_id: string } } & { json: Metadata }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string } } & { json: Metadata }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/build_hooks': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: BuildHook[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { site_id: string } } & { json: BuildHookSetup }
            output: BuildHook
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string } } & { json: BuildHookSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/build_hooks/:id': {
      $get:
        | {
            input: { param: { site_id: string; id: string } }
            output: BuildHook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { site_id: string; id: string } } & { json: BuildHookSetup }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; id: string } } & { json: BuildHookSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { site_id: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/deploys': {
      $get:
        | {
            input: { param: { site_id: string } } & {
              query: {
                page?: unknown
                per_page?: unknown
                'deploy-previews'?: string
                production?: string
                state?:
                  | 'new'
                  | 'pending_review'
                  | 'accepted'
                  | 'rejected'
                  | 'enqueued'
                  | 'building'
                  | 'uploading'
                  | 'uploaded'
                  | 'preparing'
                  | 'prepared'
                  | 'processing'
                  | 'processed'
                  | 'ready'
                  | 'error'
                  | 'retrying'
                branch?: string
                'latest-published'?: string
              }
            }
            output: Deploy[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & {
              query: {
                page?: unknown
                per_page?: unknown
                'deploy-previews'?: string
                production?: string
                state?:
                  | 'new'
                  | 'pending_review'
                  | 'accepted'
                  | 'rejected'
                  | 'enqueued'
                  | 'building'
                  | 'uploading'
                  | 'uploaded'
                  | 'preparing'
                  | 'prepared'
                  | 'processing'
                  | 'processed'
                  | 'ready'
                  | 'error'
                  | 'retrying'
                branch?: string
                'latest-published'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { site_id: string } } & {
              query: {
                title?: string
                'deploy-previews'?: string
                production?: string
                state?:
                  | 'new'
                  | 'pending_review'
                  | 'accepted'
                  | 'rejected'
                  | 'enqueued'
                  | 'building'
                  | 'uploading'
                  | 'uploaded'
                  | 'preparing'
                  | 'prepared'
                  | 'processing'
                  | 'processed'
                  | 'ready'
                  | 'error'
                  | 'retrying'
                branch?: string
                'latest-published'?: string
              }
            } & { json: DeployFiles }
            output: Deploy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & {
              query: {
                title?: string
                'deploy-previews'?: string
                production?: string
                state?:
                  | 'new'
                  | 'pending_review'
                  | 'accepted'
                  | 'rejected'
                  | 'enqueued'
                  | 'building'
                  | 'uploading'
                  | 'uploaded'
                  | 'preparing'
                  | 'prepared'
                  | 'processing'
                  | 'processed'
                  | 'ready'
                  | 'error'
                  | 'retrying'
                branch?: string
                'latest-published'?: string
              }
            } & { json: DeployFiles }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/deploys/:deploy_id': {
      $get:
        | {
            input: { param: { site_id: string; deploy_id: string } }
            output: Deploy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; deploy_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { site_id: string; deploy_id: string } } & {
              query: { commit_ref?: string }
            } & { json: DeployFiles }
            output: Deploy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; deploy_id: string } } & {
              query: { commit_ref?: string }
            } & { json: DeployFiles }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { deploy_id: string; site_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { deploy_id: string; site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/deploys/:deploy_id/cancel': {
      $post:
        | {
            input: { param: { deploy_id: string } }
            output: Deploy
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { deploy_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/deploys/:deploy_id/restore': {
      $post:
        | {
            input: { param: { site_id: string; deploy_id: string } }
            output: Deploy
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string; deploy_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/builds': {
      $get:
        | {
            input: { param: { site_id: string } } & {
              query: { sha?: string; page?: unknown; per_page?: unknown }
            }
            output: Build[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & {
              query: { sha?: string; page?: unknown; per_page?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { site_id: string } } & {
              query: {
                branch?: string
                clear_cache?: string
                commit_sha?: string
                draft?: string
                image?: string
                review_id?: unknown
                template_id?: string
                title?: string
              }
            } & { form: { zip?: File } }
            output: Build
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & {
              query: {
                branch?: string
                clear_cache?: string
                commit_sha?: string
                draft?: string
                image?: string
                review_id?: unknown
                template_id?: string
                title?: string
              }
            } & { form: { zip?: File } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { site_id: string } } & {
              query: {
                branch?: string
                clear_cache?: string
                commit_sha?: string
                draft?: string
                image?: string
                review_id?: unknown
                template_id?: string
                title?: string
              }
            } & { form: { zip?: File } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { site_id: string } } & {
              query: {
                branch?: string
                clear_cache?: string
                commit_sha?: string
                draft?: string
                image?: string
                review_id?: unknown
                template_id?: string
                title?: string
              }
            } & { form: { zip?: File } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { site_id: string } } & {
              query: {
                branch?: string
                clear_cache?: string
                commit_sha?: string
                draft?: string
                image?: string
                review_id?: unknown
                template_id?: string
                title?: string
              }
            } & { form: { zip?: File } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/deployed-branches': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: DeployedBranch[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/unlink_repo': {
      $put:
        | { input: { param: { site_id: string } }; output: Site; outputFormat: 'json'; status: 200 }
        | { input: { param: { site_id: string } }; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/sites/:site_id/enable': {
      $put:
        | { input: { param: { site_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/disable': {
      $put:
        | {
            input: { param: { site_id: string } } & { query: { reason: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string } } & { query: { reason: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/builds/:build_id': {
      $get:
        | {
            input: { param: { build_id: string } }
            output: Build
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { build_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/builds/:build_id/log': {
      $post:
        | { input: { param: { build_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { build_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/builds/:build_id/start': {
      $post:
        | {
            input: { param: { build_id: string } } & {
              query: { buildbot_version?: string; build_version?: string; task_id?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { build_id: string } } & {
              query: { buildbot_version?: string; build_version?: string; task_id?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/:account_id/builds/status': {
      $get:
        | {
            input: { param: { account_id: string } }
            output: BuildStatus[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/dns': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: DnsZone[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { site_id: string } }
            output: DnsZone[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/rollback': {
      $put:
        | { input: { param: { site_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/deploys/:deploy_id': {
      $get:
        | {
            input: { param: { deploy_id: string } }
            output: Deploy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deploy_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { deploy_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { deploy_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/deploys/:deploy_id/lock': {
      $post:
        | {
            input: { param: { deploy_id: string } }
            output: Deploy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deploy_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/deploys/:deploy_id/unlock': {
      $post:
        | {
            input: { param: { deploy_id: string } }
            output: Deploy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deploy_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/deploys/:deploy_id/files/:path': {
      $put:
        | {
            input: { param: { deploy_id: string; path: string } } & { query: { size?: unknown } }
            output: File2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deploy_id: string; path: string } } & { query: { size?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/deploys/:deploy_id/functions/:name': {
      $put:
        | {
            input: { param: { deploy_id: string; name: string } } & {
              query: {
                runtime?: string
                invocation_mode?: string
                timeout?: unknown
                size?: unknown
              }
            } & { header: { 'X-Nf-Retry-Count'?: unknown } }
            output: Function
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deploy_id: string; name: string } } & {
              query: {
                runtime?: string
                invocation_mode?: string
                timeout?: unknown
                size?: unknown
              }
            } & { header: { 'X-Nf-Retry-Count'?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/deploys/:deploy_id/server/:code_sha': {
      $put:
        | {
            input: { param: { deploy_id: string; code_sha: string } } & {
              query: { size?: unknown }
            } & { header: { 'X-Nf-Retry-Count'?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { deploy_id: string; code_sha: string } } & {
              query: { size?: unknown }
            } & { header: { 'X-Nf-Retry-Count'?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/deploys/:deploy_id/edge_functions/:code_sha': {
      $put:
        | {
            input: { param: { deploy_id: string; code_sha: string } } & {
              header: { 'X-Nf-Retry-Count'?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { deploy_id: string; code_sha: string } } & {
              header: { 'X-Nf-Retry-Count'?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/forms/:form_id/submissions': {
      $get:
        | {
            input: { param: { form_id: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: Submission[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { form_id: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hooks': {
      $get:
        | {
            input: { query: { site_id: string; form_id?: string; event?: string } }
            output: Hook[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { site_id: string; form_id?: string; event?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { site_id: string } } & { json: Hook }
            output: Hook
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { site_id: string } } & { json: Hook }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hooks/:hook_id': {
      $get:
        | { input: { param: { hook_id: string } }; output: Hook; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { hook_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { hook_id: string } } & { json: Hook }
            output: Hook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hook_id: string } } & { json: Hook }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete: {
        input: { param: { hook_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/hooks/:hook_id/enable': {
      $post:
        | { input: { param: { hook_id: string } }; output: Hook; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { hook_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/hooks/types': {
      $get:
        | {
            input: { query: { site_id?: string } }
            output: HookType[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { site_id?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/oauth/tickets': {
      $post:
        | {
            input: { query: { client_id: string } } & { json: { message?: string } }
            output: Ticket
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { client_id: string } } & { json: { message?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { client_id: string } } & { json: { message?: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { client_id: string } } & { json: { message?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/oauth/tickets/:ticket_id': {
      $get:
        | {
            input: { param: { ticket_id: string } }
            output: Ticket
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { ticket_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/oauth/tickets/:ticket_id/exchange': {
      $post:
        | {
            input: { param: { ticket_id: string } }
            output: AccessToken
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { ticket_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/deploy_keys': {
      $get:
        | { input: {}; output: DeployKey[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | { input: {}; output: DeployKey; outputFormat: 'json'; status: 201 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/deploy_keys/:key_id': {
      $get:
        | {
            input: { param: { key_id: string } }
            output: DeployKey
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { key_id: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $delete:
        | { input: { param: { key_id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { key_id: string } }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/:account_slug/sites': {
      $post:
        | {
            input: { param: { account_slug: string } } & { query: { configure_dns?: string } } & {
              json: SiteSetup
            }
            output: Site
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { account_slug: string } } & { query: { configure_dns?: string } } & {
              json: SiteSetup
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { account_slug: string } } & {
              query: { name?: string; page?: unknown; per_page?: unknown }
            }
            output: Site[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_slug: string } } & {
              query: { name?: string; page?: unknown; per_page?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/:account_slug/members': {
      $get:
        | {
            input: { param: { account_slug: string } }
            output: Member[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { account_slug: string } } & { json: AccountAddMemberSetup }
            output: Member[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_slug: string } } & { json: AccountAddMemberSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/:account_slug/members/:member_id': {
      $get:
        | {
            input: { param: { account_slug: string; member_id: string } }
            output: Member
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_slug: string; member_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { account_slug: string; member_id: string } } & {
              json: AccountUpdateMemberSetup
            }
            output: Member
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_slug: string; member_id: string } } & {
              json: AccountUpdateMemberSetup
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { account_slug: string; member_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account_slug: string; member_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/billing/payment_methods': {
      $get:
        | { input: {}; output: PaymentMethod[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/accounts/types': {
      $get:
        | { input: {}; output: AccountType[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/accounts': {
      $get:
        | { input: {}; output: AccountMembership[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: AccountSetup }
            output: AccountMembership
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: AccountSetup }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/accounts/:account_id': {
      $get:
        | {
            input: { param: { account_id: string } }
            output: AccountMembership
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { account_id: string } } & { json: AccountUpdateSetup }
            output: AccountMembership
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & { json: AccountUpdateSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { account_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/accounts/:account_id/audit': {
      $get:
        | {
            input: { param: { account_id: string } } & {
              query: { query?: string; log_type?: string; page?: unknown; per_page?: unknown }
            }
            output: AuditLog[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } } & {
              query: { query?: string; log_type?: string; page?: unknown; per_page?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/agent_runners': {
      $get:
        | {
            input: {
              query: {
                site_id: string
                account_id: string
                page?: unknown
                per_page?: unknown
                state?: string
                title?: string
                branch?: string
                result_branch?: string
                user_id?: string
                from?: unknown
                to?: unknown
              }
            }
            output: AgentRunner[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                site_id: string
                account_id: string
                page?: unknown
                per_page?: unknown
                state?: string
                title?: string
                branch?: string
                result_branch?: string
                user_id?: string
                from?: unknown
                to?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              query: {
                site_id: string
                deploy_id?: string
                branch?: string
                prompt?: string
                agent?: string
                model?: string
                parent_agent_runner_id?: string
                dev_server_image?: string
                file_keys?: unknown
              }
            }
            output: AgentRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                site_id: string
                deploy_id?: string
                branch?: string
                prompt?: string
                agent?: string
                model?: string
                parent_agent_runner_id?: string
                dev_server_image?: string
                file_keys?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              query: {
                site_id: string
                deploy_id?: string
                branch?: string
                prompt?: string
                agent?: string
                model?: string
                parent_agent_runner_id?: string
                dev_server_image?: string
                file_keys?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: {
              query: {
                site_id: string
                deploy_id?: string
                branch?: string
                prompt?: string
                agent?: string
                model?: string
                parent_agent_runner_id?: string
                dev_server_image?: string
                file_keys?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/agent_runners': {
      $post:
        | {
            input: { param: { site_id: string } } & { json: AgentRunnerSetup }
            output: AgentRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & { json: AgentRunnerSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { site_id: string } } & { json: AgentRunnerSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { site_id: string } } & { json: AgentRunnerSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { site_id: string } } & { json: AgentRunnerSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { site_id: string } } & { json: AgentRunnerSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { site_id: string } } & { json: AgentRunnerSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/agent_runners/:agent_runner_id': {
      $get:
        | {
            input: { param: { agent_runner_id: string } }
            output: AgentRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_runner_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { agent_runner_id: string } }
            output: AgentRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_runner_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { agent_runner_id: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { agent_runner_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/agent_runners/:agent_runner_id/stop': {
      $post:
        | {
            input: { param: { agent_runner_id: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { agent_runner_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/agent_runners/:agent_runner_id/diff': {
      $get:
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { page?: unknown; per_page?: unknown; strip_binary?: string }
            }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { page?: unknown; per_page?: unknown; strip_binary?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { page?: unknown; per_page?: unknown; strip_binary?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/agent_runners/:agent_runner_id/archive': {
      $post:
        | {
            input: { param: { agent_runner_id: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { agent_runner_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { agent_runner_id: string } }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { agent_runner_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/agent_runners/:agent_runner_id/sessions': {
      $get:
        | {
            input: { param: { agent_runner_id: string } } & {
              query: {
                page?: unknown
                per_page?: unknown
                state?: string
                from?: unknown
                to?: unknown
                order_by?: 'asc' | 'desc'
              }
            }
            output: AgentRunnerSession[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_runner_id: string } } & {
              query: {
                page?: unknown
                per_page?: unknown
                state?: string
                from?: unknown
                to?: unknown
                order_by?: 'asc' | 'desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { prompt?: string; agent?: string; model?: string; file_keys?: unknown }
            } & { json: AgentRunnerSessionSetup }
            output: AgentRunnerSession
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { prompt?: string; agent?: string; model?: string; file_keys?: unknown }
            } & { json: AgentRunnerSessionSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { prompt?: string; agent?: string; model?: string; file_keys?: unknown }
            } & { json: AgentRunnerSessionSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { prompt?: string; agent?: string; model?: string; file_keys?: unknown }
            } & { json: AgentRunnerSessionSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { prompt?: string; agent?: string; model?: string; file_keys?: unknown }
            } & { json: AgentRunnerSessionSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { prompt?: string; agent?: string; model?: string; file_keys?: unknown }
            } & { json: AgentRunnerSessionSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { prompt?: string; agent?: string; model?: string; file_keys?: unknown }
            } & { json: AgentRunnerSessionSetup }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { agent_runner_id: string } } & {
              query: { prompt?: string; agent?: string; model?: string; file_keys?: unknown }
            } & { json: AgentRunnerSessionSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id': {
      $get:
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } }
            output: AgentRunnerSession
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } } & {
              query: { is_published?: string }
            }
            output: AgentRunnerSession
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } } & {
              query: { is_published?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/stop': {
      $post:
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/answers': {
      $post:
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } } & {
              json: AgentRunnerSessionAnswer
            }
            output: AgentRunnerSession
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } } & {
              json: AgentRunnerSessionAnswer
            }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } } & {
              json: AgentRunnerSessionAnswer
            }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } } & {
              json: AgentRunnerSessionAnswer
            }
            output: AgentRunnerError
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { agent_runner_id: string; agent_runner_session_id: string } } & {
              json: AgentRunnerSessionAnswer
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/submissions/:submission_id': {
      $get:
        | {
            input: { param: { submission_id: string } } & {
              query: { query?: string; page?: unknown; per_page?: unknown }
            }
            output: Submission[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { submission_id: string } } & {
              query: { query?: string; page?: unknown; per_page?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { submission_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { submission_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/service-instances': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: ServiceInstance[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/services/:addon/instances': {
      $post:
        | {
            input: { param: { site_id: string; addon: string } } & {
              json: { [key: string]: unknown }
            }
            output: ServiceInstance
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string; addon: string } } & {
              json: { [key: string]: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/services/:addon/instances/:instance_id': {
      $get:
        | {
            input: { param: { site_id: string; addon: string; instance_id: string } }
            output: ServiceInstance
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; addon: string; instance_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { site_id: string; addon: string; instance_id: string } } & {
              json: { [key: string]: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; addon: string; instance_id: string } } & {
              json: { [key: string]: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { site_id: string; addon: string; instance_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; addon: string; instance_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/identity/:identity_id/users/:user_id': {
      $get:
        | {
            input: { param: { site_id: string; identity_id: string; user_id: string } }
            output: IdentityUser
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; identity_id: string; user_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/identity/:identity_id/users/lookup': {
      $post:
        | {
            input: { param: { site_id: string; identity_id: string } } & { json: { email: string } }
            output: IdentityUser
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; identity_id: string } } & { json: { email: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/': {
      $get:
        | {
            input: { query: { search?: string } }
            output: Service[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { search?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/:addonName': {
      $get:
        | {
            input: { param: { addonName: string } }
            output: Service
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { addonName: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/services/:addonName/manifest': {
      $get:
        | {
            input: { param: { addonName: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { addonName: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user': {
      $get:
        | { input: {}; output: User; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/sites/:site_id/traffic_splits': {
      $post:
        | {
            input: { param: { site_id: string } } & { json: SplitTestSetup }
            output: SplitTest
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string } } & { json: SplitTestSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { site_id: string } }
            output: SplitTests
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/traffic_splits/:split_test_id': {
      $put:
        | {
            input: { param: { site_id: string; split_test_id: string } } & { json: SplitTestSetup }
            output: SplitTest
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string; split_test_id: string } } & { json: SplitTestSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { site_id: string; split_test_id: string } }
            output: SplitTest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; split_test_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/traffic_splits/:split_test_id/publish': {
      $post:
        | {
            input: { param: { site_id: string; split_test_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; split_test_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/traffic_splits/:split_test_id/unpublish': {
      $post:
        | {
            input: { param: { site_id: string; split_test_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; split_test_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/dns_zones': {
      $post:
        | { input: { json: DnsZoneSetup }; output: DnsZone; outputFormat: 'json'; status: 201 }
        | { input: { json: DnsZoneSetup }; output: Error; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { query: { account_slug?: string } }
            output: DnsZones
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { account_slug?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/dns_zones/:zone_id': {
      $get:
        | {
            input: { param: { zone_id: string } }
            output: DnsZone
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { zone_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { zone_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { zone_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/dns_zones/:zone_id/transfer': {
      $put:
        | {
            input: { param: { zone_id: string } } & {
              query: { account_id: string; transfer_account_id: string; transfer_user_id: string }
            }
            output: DnsZone
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { zone_id: string } } & {
              query: { account_id: string; transfer_account_id: string; transfer_user_id: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/dns_zones/:zone_id/dns_records': {
      $get:
        | {
            input: { param: { zone_id: string } }
            output: DnsRecords
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { zone_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { zone_id: string } } & { json: DnsRecordCreate }
            output: DnsRecord
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { zone_id: string } } & { json: DnsRecordCreate }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/dns_zones/:zone_id/dns_records/:dns_record_id': {
      $get:
        | {
            input: { param: { zone_id: string; dns_record_id: string } }
            output: DnsRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { zone_id: string; dns_record_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { zone_id: string; dns_record_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { zone_id: string; dns_record_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/dev_servers': {
      $get:
        | {
            input: { param: { site_id: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: DevServer[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & {
              query: { page?: unknown; per_page?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { site_id: string } } & { query: { branch?: string } }
            output: DevServer[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & { query: { branch?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { site_id: string } } & { query: { branch?: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { site_id: string } } & { query: { branch?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/dev_servers/:dev_server_id': {
      $get: {
        input: { param: { site_id: string; dev_server_id: string } }
        output: DevServer
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/sites/:site_id/dev_servers/:dev_server_id/state': {
      $post:
        | {
            input: { param: { site_id: string; dev_server_id: string } } & {
              json: {
                state: 'starting' | 'live' | 'error' | 'done'
                task_id?: string
                error?: string
              }
            }
            output: DevServer
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; dev_server_id: string } } & {
              json: {
                state: 'starting' | 'live' | 'error' | 'done'
                task_id?: string
                error?: string
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/sites/:site_id/dev_server_hooks': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: DevServerHook[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { site_id: string } } & { json: DevServerHookSetup }
            output: DevServerHook
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string } } & { json: DevServerHookSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/dev_server_hooks/:id': {
      $get:
        | {
            input: { param: { site_id: string; id: string } }
            output: DevServerHook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { site_id: string; id: string } } & { json: DevServerHookSetup }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; id: string } } & { json: DevServerHookSetup }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { site_id: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/ai-gateway/providers': {
      $get:
        | {
            input: {}
            output: { providers?: { [key: string]: ProviderDefinition } }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/sites/:site_id/ai-gateway/token': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: AiGatewayToken
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { site_id: string } }; output: {}; outputFormat: string; status: 404 }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/accounts/:account_id/ai-gateway/token': {
      $get:
        | {
            input: { param: { account_id: string } }
            output: AiGatewayToken
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { account_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database': {
      $post:
        | {
            input: { param: { site_id: string } } & { json: CreateDatabaseRequest }
            output: DatabaseResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & { json: CreateDatabaseRequest }
            output: DatabaseResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string } } & { json: CreateDatabaseRequest }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { site_id: string } } & {
              query: { role?: 'netlifydb_owner' | 'netlifydb_readonly' }
            }
            output: DatabaseResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & {
              query: { role?: 'netlifydb_owner' | 'netlifydb_readonly' }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { site_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/branch': {
      $post:
        | {
            input: { param: { site_id: string } } & { json: CreateDatabaseBranchRequest }
            output: DatabaseBranchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & { json: CreateDatabaseBranchRequest }
            output: DatabaseBranchResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string } } & { json: CreateDatabaseBranchRequest }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/branches': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: DatabaseBranchesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/branch/:branch_id': {
      $get:
        | {
            input: { param: { site_id: string; branch_id: string } } & {
              query: { role?: 'netlifydb_owner' | 'netlifydb_readonly' }
            }
            output: DatabaseBranchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; branch_id: string } } & {
              query: { role?: 'netlifydb_owner' | 'netlifydb_readonly' }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { site_id: string; branch_id: string } } & {
              query: { role?: 'netlifydb_owner' | 'netlifydb_readonly' }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { site_id: string; branch_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; branch_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/branch/:branch_id/reset': {
      $post:
        | {
            input: { param: { site_id: string; branch_id: string } } & {
              query: { force?: string; role?: 'netlifydb_owner' | 'netlifydb_readonly' }
            } & { json: ResetDatabaseBranchRequest }
            output: ResetDatabaseBranchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; branch_id: string } } & {
              query: { force?: string; role?: 'netlifydb_owner' | 'netlifydb_readonly' }
            } & { json: ResetDatabaseBranchRequest }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { site_id: string; branch_id: string } } & {
              query: { force?: string; role?: 'netlifydb_owner' | 'netlifydb_readonly' }
            } & { json: ResetDatabaseBranchRequest }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { site_id: string; branch_id: string } } & {
              query: { force?: string; role?: 'netlifydb_owner' | 'netlifydb_readonly' }
            } & { json: ResetDatabaseBranchRequest }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/branch/:branch_id/compute/settings': {
      $put:
        | {
            input: { param: { site_id: string; branch_id: string } } & {
              json: DatabaseComputeSettingsRequest
            }
            output: DatabaseComputeSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; branch_id: string } } & {
              json: DatabaseComputeSettingsRequest
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { site_id: string; branch_id: string } } & {
              json: DatabaseComputeSettingsRequest
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/compute/settings': {
      $put:
        | {
            input: { param: { site_id: string } } & { json: DatabaseComputeSettingsRequest }
            output: DatabaseComputeSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & { json: DatabaseComputeSettingsRequest }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { site_id: string } } & { json: DatabaseComputeSettingsRequest }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { site_id: string } }
            output: DatabaseComputeSettings
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { site_id: string } }; output: {}; outputFormat: string; status: 403 }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { site_id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { site_id: string } }; output: {}; outputFormat: string; status: 403 }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/migrations': {
      $get:
        | {
            input: { param: { site_id: string } } & { query: { branch?: string } }
            output: ListDatabaseMigrationsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } } & { query: { branch?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { site_id: string } } & { query: { branch?: string } }
            output: {}
            outputFormat: string
            status: 423
          }
        | {
            input: { param: { site_id: string } } & { query: { branch?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/migrations/:name': {
      $get:
        | {
            input: { param: { site_id: string; name: string } } & { query: { branch?: string } }
            output: DatabaseMigrationDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string; name: string } } & { query: { branch?: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { site_id: string; name: string } } & { query: { branch?: string } }
            output: {}
            outputFormat: string
            status: 423
          }
        | {
            input: { param: { site_id: string; name: string } } & { query: { branch?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/migrations/:deploy_id': {
      $post:
        | {
            input: { param: { site_id: string; deploy_id: string } } & {
              json: RunDatabaseMigrationsRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { site_id: string; deploy_id: string } } & {
              json: RunDatabaseMigrationsRequest
            }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { site_id: string; deploy_id: string } } & {
              json: RunDatabaseMigrationsRequest
            }
            output: {}
            outputFormat: string
            status: 422
          }
        | {
            input: { param: { site_id: string; deploy_id: string } } & {
              json: RunDatabaseMigrationsRequest
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/snapshot': {
      $post:
        | {
            input: { param: { site_id: string } } & { json: CreateDatabaseSnapshotRequest }
            output: DatabaseSnapshot
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { site_id: string } } & { json: CreateDatabaseSnapshotRequest }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/snapshots': {
      $get:
        | {
            input: { param: { site_id: string } }
            output: DatabaseSnapshotsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { site_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/snapshot/:snapshot_id': {
      $delete:
        | {
            input: { param: { site_id: string; snapshot_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { site_id: string; snapshot_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sites/:site_id/database/snapshot/:snapshot_id/restore': {
      $post:
        | {
            input: { param: { site_id: string; snapshot_id: string } } & {
              json: RestoreDatabaseSnapshotRequest
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { site_id: string; snapshot_id: string } } & {
              json: RestoreDatabaseSnapshotRequest
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  },
  '/'
>
export default routes
