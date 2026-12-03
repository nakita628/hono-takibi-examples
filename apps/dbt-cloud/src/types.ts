type PlanEnum =
  | 'bc_2027'
  | 'cancelled'
  | 'cancelled_2022'
  | 'cancelled_2025'
  | 'developer'
  | 'developer_2022'
  | 'enterprise'
  | 'enterprise_2025'
  | 'enterprise_plus_2025'
  | 'free'
  | 'starter_2025'
  | 'team'
  | 'team_2022'
  | 'team_annual'
  | 'trial'
  | 'trial_2022'
  | 'trial_2025'
  | 'usage_2026'
  | 'usage_managed_2026'
type LockCauseEnum =
  | 'trial_expired'
  | 'cancelled'
  | 'unpaid'
  | 'provisioned_team_annual'
  | 'other'
  | 'migrated'
  | 'workshop'
  | 'frozen'
  | 'fivetran'
type DefaultLicenseTypeEnum = 'developer' | 'read_only' | 'analyst' | 'it'
type Group = {
  account_id: bigint
  name: string
  state: number
  assign_by_default: boolean
  sso_mapping_groups?: string[]
}
type AccountResponse = {
  id: bigint
  name?: string
  plan: PlanEnum
  run_slots: number
  developer_seats: number
  it_seats: number
  explorer_seats: number
  analyst_seats: number
  read_only_seats: number
  locked: boolean
  lock_reason: string
  lock_cause: LockCauseEnum
  unlocked_at: string
  pending_cancel: boolean
  billing_email_address: string
  pod_memory_request_mebibytes: number
  develop_pod_memory_request_mebibytes: number
  run_duration_limit_seconds: number
  queue_limit: number
  enterprise_login_slug: string
  business_critical: boolean
  default_license_type?: DefaultLicenseTypeEnum
  starter_repo_url: string
  git_auth_level: string
  identifier: string
  trial_end_date: string
  static_subdomain: string
  vanity_subdomain: string
  run_locked_until: string
  state?: number
  docs_job_id?: bigint
  freshness_job_id?: bigint
  copilot_locked_until: string
  agent_credit_locked: boolean
  account_migration_events: any[]
  groups: Group[]
  created_at: string
  updated_at: string
}
type CustomPagination = { count: number; total_count: number }
type Extra = { filters: { [key: string]: any }; order_by: string; pagination: CustomPagination }
type ResponseStatus = {
  code?: number
  is_success: boolean
  user_message: string
  developer_message: string
}
type AccountListEnveloped = { data: AccountResponse[]; extra: Extra; status: ResponseStatus }
type Status = {
  code?: number
  is_success?: boolean
  user_message?: string
  developer_message?: string
}
type AnalyticsCredentialsList = {
  id: bigint
  created_at: string
  updated_at: string
  account_id: bigint
  connection_id: bigint
  adapter_version: string
}
type V3RequestParams = { [key: string]: unknown }
type V3ResponsePagination = { count: number; total_count: number }
type V3ResponseExtraData = {
  filters?: V3RequestParams
  order_by?: string | string[]
  pagination: V3ResponsePagination
}
type AnalyticsCredentialsListResponse = {
  status?: Status
  data: AnalyticsCredentialsList[]
  extra: V3ResponseExtraData
  error_code?: number
}
type CreateAnalyticsCredentialBodyRequest = {
  connection_id: bigint
  config?: { [key: string]: unknown }
  account_id?: bigint
}
type AdapterConfigSchema = { [key: string]: unknown }
type AnalyticsCredentialsDetail = {
  id: bigint
  created_at: string
  updated_at: string
  account_id: bigint
  connection_id: bigint
  adapter_version: string
  config: AdapterConfigSchema
}
type AnalyticsCredentialsDetailResponse = {
  status?: Status
  data: AnalyticsCredentialsDetail
  extra?: { [key: string]: unknown }
  error_code?: number
}
type UpdateAnalyticsCredentialBodyRequest = {
  config?: { [key: string]: unknown }
  account_id?: bigint
}
type AnalyticsCredentialsDelete = { id: bigint }
type AnalyticsCredentialsDeleteResponse = {
  status?: Status
  data: AnalyticsCredentialsDelete
  extra?: { [key: string]: unknown }
  error_code?: number
}
type AssignGroupsRequestRequest = {
  user_id: bigint
  desired_group_ids?: bigint[]
  add_group_ids?: bigint[]
  remove_group_ids?: bigint[]
}
type PermissionSetEnum =
  | 'account_admin'
  | 'account_viewer'
  | 'admin'
  | 'analyst'
  | 'analyst_read'
  | 'billing_admin'
  | 'cost_insights_admin'
  | 'cost_insights_viewer'
  | 'cost_management_admin'
  | 'cost_management_viewer'
  | 'database_admin'
  | 'developer'
  | 'fusion_admin'
  | 'git_admin'
  | 'job_admin'
  | 'job_creator'
  | 'job_runner'
  | 'job_viewer'
  | 'manage_marketplace_apps'
  | 'member'
  | 'metadata_only'
  | 'notification_manager'
  | 'owner'
  | 'project_creator'
  | 'readonly'
  | 'scim_only'
  | 'security_admin'
  | 'semantic_layer_only'
  | 'stakeholder'
  | 'team_admin'
  | 'webhooks_only'
type GroupPermission = {
  account_id: bigint
  group_id: bigint
  project_id?: bigint
  all_projects: boolean
  permission_set: PermissionSetEnum
  permission_level?: number
  state?: number
  writable_environment_categories: string[]
}
type GroupResponse = {
  id: bigint
  account_id?: bigint
  name?: string
  state?: number
  assign_by_default?: boolean
  sso_mapping_groups?: string[]
  created_at: string
  updated_at: string
  group_permissions: GroupPermission[]
  member_count: number
  scim_managed: boolean
}
type GroupListEnveloped = { data: GroupResponse[]; extra: Extra; status: ResponseStatus }
type PublicAuditLogResponse = {
  id?: string
  account_id?: bigint
  source?: string
  service?: string
  actor?: any
  event_type?: string
  event_label?: string
  event_context?: any
  created_at: string
}
type PublicAuditLogListEnveloped = {
  data: PublicAuditLogResponse[]
  extra: Extra
  status: ResponseStatus
}
type AuditLogBulkExportStatusResponse = { is_running?: boolean }
type AuditLogBulkExportStatusResponseEnveloped = {
  data: AuditLogBulkExportStatusResponse
  status: ResponseStatus
}
type AuditLogStartBulkExportResponse = { job_id?: string }
type AuditLogStartBulkExportResponseEnveloped = {
  data: AuditLogStartBulkExportResponse
  status: ResponseStatus
}
type AuditLogBulkExportDownloadResponse = { download_url?: string }
type AuditLogBulkExportDownloadResponseEnveloped = {
  data: AuditLogBulkExportDownloadResponse
  status: ResponseStatus
}
type DbtAdapterVersion =
  | 'apache_spark_v0'
  | 'databricks_spark_v0'
  | 'databricks_v0'
  | 'trino_v0'
  | 'snowflake_v0'
  | 'bigquery_v0'
  | 'bigquery_v1'
  | 'postgres_v0'
  | 'redshift_v0'
  | 'salesforce_v0'
  | 'synapse_v0'
  | 'fabric_v0'
  | 'athena_v0'
  | 'teradata_v0'
  | 'clickhouse_v0'
type SnowflakeConnection = {
  account: string
  database: string
  warehouse: string
  client_session_keep_alive?: boolean
  role?: string
  allow_sso?: boolean
  oauth_client_id?: string
  oauth_client_secret?: string
}
type PostgresConnection = { hostname: string; dbname: string; port?: number; retries?: number }
type RedshiftConnection = { hostname: string; dbname: string; port?: number; retries?: number }
type SchemasAdaptersBigqueryV0ConnectionSchemaPriority = 'interactive' | 'batch'
type BigqueryConnection = {
  project_id: string
  timeout_seconds: number
  private_key_id: string
  private_key: string
  client_email: string
  client_id: string
  auth_uri: string
  token_uri: string
  auth_provider_x509_cert_url: string
  client_x509_cert_url: string
  priority?: SchemasAdaptersBigqueryV0ConnectionSchemaPriority
  scopes?: string[]
  location?: string
  maximum_bytes_billed?: number
  execution_project?: string
  impersonate_service_account?: string
  retries?: number
  job_retry_deadline_seconds?: number
  job_creation_timeout_seconds?: number
  application_id?: string
  application_secret?: string
  gcs_bucket?: string
  dataproc_region?: string
  dataproc_cluster_name?: string
  api_endpoint?: string
}
type DeploymentEnvironmentAuthType = 'service-account-json' | 'external-oauth-wif'
type SchemasAdaptersBigqueryV1ConnectionSchemaPriority = 'interactive' | 'batch'
type BigqueryConnectionV1 = {
  deployment_env_auth_type?: DeploymentEnvironmentAuthType
  project_id: string
  private_key_id?: string
  private_key?: string
  client_email?: string
  client_id?: string
  auth_uri?: string
  token_uri?: string
  auth_provider_x509_cert_url?: string
  client_x509_cert_url?: string
  job_execution_timeout_seconds?: number
  priority?: SchemasAdaptersBigqueryV1ConnectionSchemaPriority
  scopes?: string[]
  location?: string
  maximum_bytes_billed?: number
  execution_project?: string
  impersonate_service_account?: string
  retries?: number
  job_retry_deadline_seconds?: number
  job_creation_timeout_seconds?: number
  application_id?: string
  application_secret?: string
  gcs_bucket?: string
  dataproc_region?: string
  dataproc_cluster_name?: string
  api_endpoint?: string
  adapter_id?: bigint
}
type ClickHouseConnection = { host: string; port?: number; database?: string; adapter_id?: bigint }
type DatabricksConnection = {
  host: string
  http_path: string
  catalog?: string
  client_id?: string
  client_secret?: string
  scopes?: string[]
  adapter_id?: bigint
}
type Method = 'odbc'
type DatabricksSparkConnection = {
  host: string
  method?: Method
  port?: number
  cluster?: string
  endpoint?: string
  driver?: string
  organization?: string
  user?: string
  adapter_id?: bigint
}
type TrinoConnection = { host: string; method?: string; port?: number; adapter_id?: bigint }
type FabricConnection = {
  server: string
  database: string
  driver?: string
  port?: number
  retries?: number
  login_timeout?: number
  query_timeout?: number
  adapter_id?: bigint
}
type SynapseConnection = {
  host: string
  database: string
  driver?: string
  port?: number
  retries?: number
  login_timeout?: number
  query_timeout?: number
  adapter_id?: bigint
}
type ConnectionMethod = 'http' | 'thrift'
type ApacheSparkConnection = {
  host: string
  cluster: string
  method?: ConnectionMethod
  connect_timeout?: number
  connect_retries?: number
  organization?: string
  user?: string
  auth?: string
  kerberos_service_name?: string
  port?: number
  adapter_id?: bigint
}
type AthenaConnection = {
  region_name: string
  database: string
  work_group?: string
  spark_work_group?: string
  s3_staging_dir: string
  s3_data_dir?: string
  s3_data_naming?: string
  s3_tmp_table_dir?: string
  poll_interval?: number
  num_retries?: number
  num_boto3_retries?: number
  num_iceberg_retries?: number
  adapter_id?: bigint
}
type SchemasAdaptersSalesforceConnectionSchemaAuthType = 'jwt_bearer'
type SalesforceConnection = {
  login_url: string
  database?: string
  data_transform_run_timeout?: number
  auth_type?: SchemasAdaptersSalesforceConnectionSchemaAuthType
  adapter_id?: bigint
}
type TeradataConnection = {
  port?: string
  tmode?: 'ANSI'
  host: string
  retries?: number
  request_timeout?: number
  adapter_id?: bigint
}
type AccountConnectionList = {
  id: bigint
  created_at: string
  updated_at: string
  account_id: bigint
  name: string
  adapter_version: DbtAdapterVersion
  private_link_endpoint_id?: string
  is_ssh_tunnel_enabled?: boolean
  oauth_configuration_id?: bigint
  environment__count: number
  platform_metadata_credentials_id?: bigint
  analytics_credentials_id?: bigint
  config?:
    | SnowflakeConnection
    | PostgresConnection
    | RedshiftConnection
    | BigqueryConnection
    | BigqueryConnectionV1
    | ClickHouseConnection
    | DatabricksConnection
    | DatabricksSparkConnection
    | TrinoConnection
    | FabricConnection
    | SynapseConnection
    | ApacheSparkConnection
    | AthenaConnection
    | SalesforceConnection
    | TeradataConnection
}
type AccountConnectionListResponse = {
  status?: Status
  data: AccountConnectionList
  extra?: { [key: string]: unknown }
  error_code?: number
}
type AccountConnectionCreateBodyRequest = {
  account_id: bigint
  name: string
  adapter_version: DbtAdapterVersion
  private_link_endpoint_id?: string
  is_ssh_tunnel_enabled?: boolean
  oauth_configuration_id?: bigint
  config:
    | SnowflakeConnection
    | PostgresConnection
    | RedshiftConnection
    | BigqueryConnection
    | BigqueryConnectionV1
    | ClickHouseConnection
    | DatabricksConnection
    | DatabricksSparkConnection
    | TrinoConnection
    | FabricConnection
    | SynapseConnection
    | ApacheSparkConnection
    | AthenaConnection
    | SalesforceConnection
    | TeradataConnection
}
type AccountConnectionDetail = {
  id: bigint
  created_at: string
  updated_at: string
  account_id: bigint
  name: string
  adapter_version: DbtAdapterVersion
  private_link_endpoint_id?: string
  is_ssh_tunnel_enabled?: boolean
  oauth_redirect_uri: string
  oauth_configuration_id?: bigint
  is_configured_for_native_oauth?: boolean
  platform_metadata_credentials_id?: bigint
  analytics_credentials_id?: bigint
  config:
    | SnowflakeConnection
    | PostgresConnection
    | RedshiftConnection
    | BigqueryConnection
    | BigqueryConnectionV1
    | ClickHouseConnection
    | DatabricksConnection
    | DatabricksSparkConnection
    | TrinoConnection
    | FabricConnection
    | SynapseConnection
    | ApacheSparkConnection
    | AthenaConnection
    | SalesforceConnection
    | TeradataConnection
}
type AccountConnectionDetailResponse = {
  status?: Status
  data: AccountConnectionDetail
  extra?: { [key: string]: unknown }
  error_code?: number
}
type OptionalSnowflakeConnection = {
  account?: string
  database?: string
  warehouse?: string
  client_session_keep_alive?: boolean
  role?: string
  allow_sso?: boolean
  oauth_client_id?: string
  oauth_client_secret?: string
}
type OptionalPostgresConnection = {
  hostname?: string
  dbname?: string
  port?: number
  retries?: number
}
type OptionalRedshiftConnection = {
  hostname?: string
  dbname?: string
  port?: number
  retries?: number
}
type OptionalBigqueryConnection = {
  project_id?: string
  timeout_seconds?: number
  private_key_id?: string
  private_key?: string
  client_email?: string
  client_id?: string
  auth_uri?: string
  token_uri?: string
  auth_provider_x509_cert_url?: string
  client_x509_cert_url?: string
  priority?: SchemasAdaptersBigqueryV0ConnectionSchemaPriority
  scopes?: string[]
  location?: string
  maximum_bytes_billed?: number
  execution_project?: string
  impersonate_service_account?: string
  retries?: number
  job_retry_deadline_seconds?: number
  job_creation_timeout_seconds?: number
  application_id?: string
  application_secret?: string
  gcs_bucket?: string
  dataproc_region?: string
  dataproc_cluster_name?: string
  api_endpoint?: string
}
type OptionalBigqueryConnectionV1 = {
  deployment_env_auth_type?: DeploymentEnvironmentAuthType
  project_id?: string
  private_key_id?: string
  private_key?: string
  client_email?: string
  client_id?: string
  auth_uri?: string
  token_uri?: string
  auth_provider_x509_cert_url?: string
  client_x509_cert_url?: string
  job_execution_timeout_seconds?: number
  priority?: SchemasAdaptersBigqueryV1ConnectionSchemaPriority
  scopes?: string[]
  location?: string
  maximum_bytes_billed?: number
  execution_project?: string
  impersonate_service_account?: string
  retries?: number
  job_retry_deadline_seconds?: number
  job_creation_timeout_seconds?: number
  application_id?: string
  application_secret?: string
  gcs_bucket?: string
  dataproc_region?: string
  dataproc_cluster_name?: string
  api_endpoint?: string
  adapter_id?: bigint
}
type OptionalClickHouseConnection = {
  host?: string
  port?: number
  database?: string
  adapter_id?: bigint
}
type OptionalDatabricksConnection = {
  host?: string
  http_path?: string
  catalog?: string
  client_id?: string
  client_secret?: string
  scopes?: string[]
  adapter_id?: bigint
}
type OptionalDatabricksSparkConnection = {
  host?: string
  method?: Method
  port?: number
  cluster?: string
  endpoint?: string
  driver?: string
  organization?: string
  user?: string
  adapter_id?: bigint
}
type OptionalTrinoConnection = {
  host?: string
  method?: string
  port?: number
  adapter_id?: bigint
}
type OptionalFabricConnection = {
  server?: string
  database?: string
  driver?: string
  port?: number
  retries?: number
  login_timeout?: number
  query_timeout?: number
  adapter_id?: bigint
}
type OptionalSynapseConnection = {
  host?: string
  database?: string
  driver?: string
  port?: number
  retries?: number
  login_timeout?: number
  query_timeout?: number
  adapter_id?: bigint
}
type OptionalApacheSparkConnection = {
  host?: string
  cluster?: string
  method?: ConnectionMethod
  connect_timeout?: number
  connect_retries?: number
  organization?: string
  user?: string
  auth?: string
  kerberos_service_name?: string
  port?: number
  adapter_id?: bigint
}
type OptionalAthenaConnection = {
  region_name?: string
  database?: string
  work_group?: string
  spark_work_group?: string
  s3_staging_dir?: string
  s3_data_dir?: string
  s3_data_naming?: string
  s3_tmp_table_dir?: string
  poll_interval?: number
  num_retries?: number
  num_boto3_retries?: number
  num_iceberg_retries?: number
  adapter_id?: bigint
}
type OptionalSalesforceConnection = {
  login_url?: string
  database?: string
  data_transform_run_timeout?: number
  auth_type?: SchemasAdaptersSalesforceConnectionSchemaAuthType
  adapter_id?: bigint
}
type OptionalTeradataConnection = {
  port?: string
  tmode?: string
  host?: string
  retries?: number
  request_timeout?: number
  adapter_id?: bigint
}
type AccountConnectionUpdateBodyRequest = {
  account_id?: bigint
  name?: string
  private_link_endpoint_id?: string
  is_ssh_tunnel_enabled?: boolean
  oauth_configuration_id?: bigint
  config?:
    | OptionalSnowflakeConnection
    | OptionalPostgresConnection
    | OptionalRedshiftConnection
    | OptionalBigqueryConnection
    | OptionalBigqueryConnectionV1
    | OptionalClickHouseConnection
    | OptionalDatabricksConnection
    | OptionalDatabricksSparkConnection
    | OptionalTrinoConnection
    | OptionalFabricConnection
    | OptionalSynapseConnection
    | OptionalApacheSparkConnection
    | OptionalAthenaConnection
    | OptionalSalesforceConnection
    | OptionalTeradataConnection
}
type FavoriteAsset = {
  id: bigint
  created_at: string
  updated_at: string
  project_id?: bigint
  environment_id?: bigint
  asset_id: string
  name: string
  platform: string
  asset_type?: string
}
type DetailFavoriteAssetResponse = {
  status?: Status
  data: FavoriteAsset
  extra?: { [key: string]: unknown }
  error_code?: number
}
type GithubApplication = {
  id: bigint
  created_at: string
  updated_at: string
  account_id: bigint
  app_id: bigint
  github_base_url: string
  github_api_url: string
  install_url?: string
  client_id: string
  oauth_redirect_uri: string
  private_link_endpoint_id?: string
}
type ListGithubApplicationResponse = {
  status?: Status
  data: GithubApplication[]
  extra: V3ResponseExtraData
  error_code?: number
}
type PostGithubApplicationRequestRequest = {
  github_base_url: string
  app_id: bigint
  client_id: string
  private_key: string
  client_secret: string
  install_url?: string
  private_link_endpoint_id?: string
}
type DetailGithubApplicationResponse = {
  status?: Status
  data: GithubApplication
  extra?: { [key: string]: unknown }
  error_code?: number
}
type PatchGithubApplicationRequestRequest = {
  app_id?: bigint | null
  github_base_url?: string | null
  install_url?: string | null
  client_id?: string | null
  client_secret?: string | null
  private_key?: string | null
  private_link_endpoint_id?: string | null
}
type GroupPermissionRequest = {
  account_id: bigint
  group_id: bigint
  project_id?: bigint
  all_projects: boolean
  permission_set: PermissionSetEnum
  permission_level?: number
  state?: number
  writable_environment_categories: string[]
}
type GroupPermissionListRequest = { '': GroupPermissionRequest[] }
type GroupPermissionResponse = {
  id: bigint
  account_id?: bigint
  group_id?: bigint
  project_id?: bigint
  all_projects?: boolean
  permission_set?: PermissionSetEnum
  permission_level?: number
  state?: number
  writable_environment_categories?: string[]
  created_at: string
  updated_at: string
}
type GroupPermissionListEnveloped = {
  data: GroupPermissionResponse[]
  extra: Extra
  status: ResponseStatus
}
type CreateGroupBodyRequest = {
  name: string
  account_id?: bigint
  state?: number
  assign_by_default?: boolean
  sso_mapping_groups?: string[]
  id?: bigint
  created_at?: string
  updated_at?: string
  group_permissions?: { [key: string]: unknown }[]
  member_count?: number
  scim_managed?: boolean
}
type GroupEnveloped = { data: GroupResponse; status: ResponseStatus }
type GroupRequest = {
  account_id: bigint
  name: string
  state: number
  assign_by_default: boolean
  sso_mapping_groups?: string[]
}
type LicenseTypeEnum = 'developer' | 'read_only' | 'analyst' | 'it'
type InviteUsersRequestRequest = {
  id?: bigint
  email_addresses: string[]
  license_type: LicenseTypeEnum
  group_ids?: bigint[]
}
type InviteUsersResponse = { sent?: string[] }
type InviteUsersResponseEnveloped = { data: InviteUsersResponse; status: ResponseStatus }
type IPRestrictionCidr = {
  state: number
  ip_restriction_rule_id: bigint
  enabled: boolean
  cidr: string
  cidr_ipv6?: string
}
type IPRestrictionRuleResponse = {
  id: bigint
  name?: string
  type?: number
  state?: number
  ip_restriction_rule_set_id?: bigint
  rule_set_enabled?: boolean
  account_id?: bigint
  cidrs?: IPRestrictionCidr[]
  created_by_id?: bigint
  created_by_service_token_id?: bigint
  enabled_for_service_tokens: boolean
  description?: string
  created_at: string
  updated_at: string
}
type IPRestrictionRuleListEnveloped = {
  data: IPRestrictionRuleResponse[]
  extra: Extra
  status: ResponseStatus
}
type IPRestrictionType = 1 | 2
type IPRestrictionCidrBody = {
  id?: bigint
  cidr: string
  enabled?: boolean
  state?: number
  ip_restriction_rule_id?: bigint
  cidr_ipv6?: string
  created_at?: string
  updated_at?: string
}
type CreateIPRestrictionBodyRequest = {
  name: string
  type: IPRestrictionType
  description?: string
  rule_set_enabled?: boolean
  cidrs?: IPRestrictionCidrBody[]
  account_id?: bigint
  ip_restriction_rule_set_id?: bigint
  state?: number
  created_by_id?: bigint
  enabled_for_service_tokens?: boolean
}
type IPRestrictionRuleEnveloped = { data: IPRestrictionRuleResponse; status: ResponseStatus }
type EnableIPRestrictionsBodyRequest = { enabled: boolean; account_id?: bigint; state?: number }
type IPRestrictionRuleSetResponse = {
  id: bigint
  account_id?: bigint
  enabled?: boolean
  state?: number
  enabled_for_service_tokens: boolean
  created_at: string
  updated_at: string
}
type IPRestrictionRuleSetEnveloped = { data: IPRestrictionRuleSetResponse; status: ResponseStatus }
type IPRestrictionSetValidate = { is_valid_for_admin: boolean }
type UpdateIPRestrictionBodyRequest = {
  name: string
  type: IPRestrictionType
  description?: string
  rule_set_enabled?: boolean
  cidrs?: IPRestrictionCidrBody[]
  account_id?: bigint
  ip_restriction_rule_set_id?: bigint
  state?: number
  created_by_id?: bigint
  enabled_for_service_tokens?: boolean
  id?: bigint
}
type IPRestrictionRule = {
  name: string
  type: number
  state: number
  ip_restriction_rule_set_id: bigint
  rule_set_enabled: boolean
  account_id: bigint
  cidrs?: IPRestrictionCidr[]
  created_by_id?: bigint
  created_by_service_token_id?: bigint
  description?: string
}
type JobTimezones = { timezones?: string[] }
type JobTimezonesResponse = {
  status?: Status
  data: JobTimezones
  extra?: { [key: string]: unknown }
  error_code?: number
}
type LicenseMapResponse = {
  id: bigint
  account_id?: bigint
  license_type?: LicenseTypeEnum
  state?: number
  sso_license_mapping_groups?: string[]
  created_at: string
  updated_at: string
}
type LicenseMapListEnveloped = { data: LicenseMapResponse[]; extra: Extra; status: ResponseStatus }
type LicenseMapRequest = {
  account_id: bigint
  license_type: LicenseTypeEnum
  state?: number
  sso_license_mapping_groups?: string[]
}
type LicenseMapEnveloped = { data: LicenseMapResponse; status: ResponseStatus }
type BlockedReasonEnum = 'not_legacy' | 'no_develop_access' | 'unavailable'
type MantleStatusResource = {
  account_id: bigint
  project_id: bigint
  is_legacy: boolean
  oldest_legacy_version: string | null
  legacy_job_count: number
  target_dbt_version: string
}
type MantleEligibility = {
  project_id: bigint
  eligible: boolean
  blocked_reason: BlockedReasonEnum | null
  status: MantleStatusResource | null
}
type MantleEligibilityResponse = {
  status?: Status
  data: MantleEligibility[]
  extra?: { [key: string]: unknown }
  error_code?: number
}
type DisableEnvironmentOverridesBodyRequest = any | any
type EnvironmentOverrideResultResource = {
  migration_target?: string | null
  migration_enabled: boolean
  migration_change_id?: bigint | null
  migration_changed_at?: string | null
  environment_id: bigint
  changed: boolean
}
type EnvironmentOverridesResource = {
  results: EnvironmentOverrideResultResource[]
  changed_environment_count: number
}
type SelectionEnum = 'all'
type StatusEnum = 'complete' | 'partial'
type StopReasonEnum = 'request_limit'
type AllEnvironmentOverridesResource = {
  selection: SelectionEnum
  status: StatusEnum
  processed_environment_count: number
  changed_environment_count: number
  unchanged_environment_count: number
  skipped_environment_count: number
  remaining_environment_count: number
  stop_reason: StopReasonEnum | null
  next_cursor: string | null
}
type EnvironmentOverridesResponse = {
  status?: Status
  data: EnvironmentOverridesResource | AllEnvironmentOverridesResource
  extra?: { [key: string]: unknown }
  error_code?: number
}
type EnableEnvironmentOverridesBodyRequest = any | any
type TargetCapabilityResource = {
  target: string
  display_name: string
  can_enable: boolean
  blocked_reason?: string | null
}
type CohortEnum = 'baseline_legacy'
type AvailabilityEnum = 'available' | 'empty' | 'unavailable'
type UnavailableReasonEnum = 'runs_read_denied' | 'no_change'
type NullEnum = null
type MigrationRunCountsResource = {
  succeeded: number
  failed: number
  queued: number
  starting: number
  running: number
  cancelled: number
  unknown: number
  no_qualifying_run: number
} | null
type MigrationRunSummaryResource = {
  cohort: CohortEnum
  job_count: number
  change_id?: bigint | null
  window_started_at?: string | null
  availability: AvailabilityEnum
  unavailable_reason?: (UnavailableReasonEnum | NullEnum) | null
  counts?: MigrationRunCountsResource | null
} | null
type InventoryEnvironment = {
  migration_target?: string | null
  migration_enabled: boolean
  migration_change_id?: bigint | null
  migration_changed_at?: string | null
  environment_id: bigint
  environment_name: string
  project_id: bigint
  project_name: string
  environment_type: string
  deployment_type?: string
  configured_dbt_version?: string
  baseline_dbt_version: string
  effective_dbt_version: string
  is_legacy: boolean
  job_count: number
  legacy_job_count: number
  effective_legacy_job_count: number
  overridden_job_count: number
  can_enable: boolean
  can_disable: boolean
  enable_blocked_reason?: string | null
  disable_blocked_reason?: string | null
  can_read_runs?: boolean
  last_run_at?: string | null
  resolved_execution_version?: string | null
  execution_blocked_reason?: string | null
  target_capabilities: TargetCapabilityResource[]
  migration_run_summary: MigrationRunSummaryResource | null
}
type BasisEnum = 'effective'
type ScopeEnum = 'account' | 'project'
type ComplianceCountsResource = { total: number; compliant: number; non_compliant: number }
type ComplianceSummaryResource = {
  basis: BasisEnum
  scope: ScopeEnum
  projects: ComplianceCountsResource
  environments: ComplianceCountsResource
  jobs: ComplianceCountsResource
}
type OverrideActionCountsResource = {
  eligible_environment_count: number
  legacy_job_count: number
  excluded_environment_count: number
}
type OverrideActionPreviewsResource = {
  enable_latest: OverrideActionCountsResource
  disable: OverrideActionCountsResource
} | null
type InventorySummaryResource = {
  account_id: bigint
  compliance: ComplianceSummaryResource
  environment_count: number
  supported_targets: string[]
  actions?: OverrideActionPreviewsResource | null
}
type InventoryEnvironmentExtraData = {
  filters?: V3RequestParams
  order_by?: string | string[]
  pagination: V3ResponsePagination
  migration_summary?: InventorySummaryResource | null
}
type InventoryEnvironmentResponse = {
  status?: Status
  data: InventoryEnvironment[]
  extra: InventoryEnvironmentExtraData
  error_code?: number
}
type VersionGroupEnum = 'compliant' | 'legacy'
type LatestJobRunResource = {
  id: bigint
  status: number
  status_humanized: string
  status_message: string | null
} | null
type LastJobRunResource = {
  id: bigint
  status: number
  status_humanized: string
  status_message: string | null
  created_at: string
  dbt_version: string | null
} | null
type InventoryJobResource = {
  migration_target: string | null
  migration_enabled: boolean
  migration_change_id: bigint | null
  migration_changed_at: string | null
  job_id: bigint
  job_name: string
  environment_id: bigint
  configured_dbt_version: string | null
  baseline_dbt_version: string
  effective_dbt_version: string
  version_source: string
  is_legacy: boolean
  is_effectively_legacy: boolean
  is_overridden: boolean
  is_deactivated: boolean
  version_group: VersionGroupEnum
  can_read_runs: boolean
  latest_run: LatestJobRunResource | null
  last_run: LastJobRunResource | null
  resolved_execution_version: string | null
  execution_blocked_reason: string | null
}
type InventoryJobPaginationResource = {
  count: number
  total_count: number
  limit: number
  offset: number
}
type InventoryJobGroupPageResource = {
  jobs: InventoryJobResource[]
  pagination: InventoryJobPaginationResource
}
type InventoryJobGroups = {
  environment_id: bigint
  compliant: InventoryJobGroupPageResource
  legacy: InventoryJobGroupPageResource
}
type InventoryJobGroupsResponse = {
  status?: Status
  data: InventoryJobGroups
  extra?: { [key: string]: unknown }
  error_code?: number
}
type InventorySummary = {
  account_id: bigint
  compliance: ComplianceSummaryResource
  environment_count: number
  supported_targets: string[]
  actions?: OverrideActionPreviewsResource | null
}
type InventorySummaryResponse = {
  status?: Status
  data: InventorySummary
  extra?: { [key: string]: unknown }
  error_code?: number
}
type EntraExtraData = { application_id_uri: string }
type OAuthConfigurationResponse = {
  id: bigint
  account_id?: bigint
  type?: string
  name?: string
  extra_data?: EntraExtraData
  client_id?: string
  authorize_url?: string
  token_url?: string
  redirect_uri?: string
  created_at: string
  updated_at: string
}
type OAuthConfigurationListEnveloped = {
  data: OAuthConfigurationResponse[]
  extra: Extra
  status: ResponseStatus
}
type EntraExtraDataRequest = { application_id_uri: string }
type OAuthConfigurationRequest = {
  account_id: bigint
  type: string
  name?: string
  extra_data?: EntraExtraDataRequest
  client_id?: string
  client_secret?: string
  authorize_url?: string
  token_url?: string
  redirect_uri?: string
}
type OAuthConfigurationEnveloped = { data: OAuthConfigurationResponse; status: ResponseStatus }
type PrivateEndpointList = {
  id: string
  account_id: bigint
  state: number
  name?: string
  type?: string
  private_link_endpoint?: string
  cidr_range?: string
  egress_cidr?: string
  endpoint_identifier?: string
  endpoint_state?: string
  connectivity_status?: string
  connection_count?: number
  created_at: string
  updated_at: string
}
type PrivateEndpointListResponse = {
  status?: Status
  data: PrivateEndpointList[]
  extra: V3ResponseExtraData
  error_code?: number
}
type PrivateEndpointDetail = {
  id: string
  account_id: bigint
  state: number
  name?: string
  type?: string
  private_link_endpoint?: string
  cidr_range?: string
  egress_cidr?: string
  endpoint_identifier?: string
  endpoint_state?: string
  connectivity_status?: string
  connection_count?: number
  created_at: string
  updated_at: string
  port?: number
  provisioning_status?: string
  provisioning_status_message?: string
}
type PrivateEndpointDetailResponse = {
  status?: Status
  data: PrivateEndpointDetail
  extra?: { [key: string]: unknown }
  error_code?: number
}
type Type24eEnum = 0 | 1
type ConnectionTypeEnum = 'postgres' | 'redshift' | 'snowflake' | 'bigquery' | 'adapter'
type AdapterVersionEnum =
  | 'apache_spark_v0'
  | 'databricks_spark_v0'
  | 'databricks_v0'
  | 'trino_v0'
  | 'snowflake_v0'
  | 'bigquery_v0'
  | 'bigquery_v1'
  | 'postgres_v0'
  | 'redshift_v0'
  | 'salesforce_v0'
  | 'synapse_v0'
  | 'fabric_v0'
  | 'athena_v0'
  | 'teradata_v0'
  | 'clickhouse_v0'
type BaseConnectionV3 = {
  account_id: bigint
  project_id: bigint
  name: string
  type: ConnectionTypeEnum
  adapter_version?: AdapterVersionEnum
  created_by_id?: bigint
  created_by_service_token_id?: bigint
  state: number
  private_link_endpoint_id?: string
  oauth_configuration_id?: bigint
}
type Type76eEnum = 'development' | 'deployment'
type DeploymentTypeEnum = 'production' | 'staging'
type EnvironmentV3 = {
  account_id: bigint
  project_id: bigint
  credentials_id?: bigint
  connection_id?: bigint
  extended_attributes_id?: bigint
  name: string
  dbt_version: string
  type: Type76eEnum
  use_custom_branch: boolean
  custom_branch?: string
  supports_docs: boolean
  deployment_type?: DeploymentTypeEnum
  enable_model_query_history?: boolean
  enable_dbt_state?: boolean
  enable_dbt_state_model_lock: boolean
  state: number
  primary_profile_id?: bigint
}
type RemoteBackendEnum = 'ado' | 'github' | 'managed' | 'gitlab' | 'manual_config'
type GitCloneStrategyEnum =
  | 'azure_active_directory_app'
  | 'deploy_key'
  | 'deploy_token'
  | 'github_app'
  | 'git_token'
type RepositoryV3 = {
  account_id: bigint
  project_id?: bigint
  full_name?: string
  remote_backend?: RemoteBackendEnum
  git_clone_strategy?: GitCloneStrategyEnum
  deploy_key_id?: bigint
  repository_credentials_id?: bigint
  github_installation_id?: bigint
  github_webhook_id?: bigint
  state: number
  private_link_endpoint_id?: string
  git_provider_id?: bigint
}
type JobDefinitionTriggers = {
  github_webhook: boolean
  schedule: boolean
  git_provider_webhook?: boolean
  on_merge?: boolean
  custom_branch_only?: boolean
}
type JobDefinitionSettings = { threads: number; target_name: string }
type JobDefinitionExecution = { timeout_seconds: number }
type HumanReadableDateStrategyTypeEnum =
  | 'every_day'
  | 'days_of_week'
  | 'custom_cron'
  | 'interval_cron'
type HumanReadableTimeStrategTypeEnum = 'every_hour' | 'at_exact_hours'
type JobDefinitionSchedule = {
  cron: string
  date: HumanReadableDateStrategyTypeEnum
  time: HumanReadableTimeStrategTypeEnum
}
type JobTypeEnum = 'ci' | 'scheduled' | 'other' | 'merge' | 'exposure_sync' | 'adaptive' | 'hybrid'
type JobDefinitionV2 = {
  environment_id: bigint
  account_id: bigint
  project_id: bigint
  name: string
  description?: string
  generate_docs: boolean
  run_generate_sources: boolean
  state: number
  dbt_version?: string
  triggers?: JobDefinitionTriggers
  settings: JobDefinitionSettings
  execution: JobDefinitionExecution
  schedule?: JobDefinitionSchedule
  execute_steps?: string[]
  job_type?: JobTypeEnum
  triggers_on_draft_pr?: boolean
  run_compare_changes?: boolean
  compare_changes_flags?: string
  run_lint?: boolean
  errors_on_lint_failure?: boolean
  deferring_environment_id?: bigint
  deferring_job_definition_id?: bigint
  cost_optimization_features?: string[]
}
type ProjectResponse = {
  id: bigint
  name?: string
  account_id?: bigint
  description?: string
  connection_id?: bigint
  repository_id?: bigint
  semantic_layer_config_id?: bigint
  state?: number
  dbt_project_subdirectory?: string
  docs_job_id?: bigint
  freshness_job_id?: bigint
  type?: Type24eEnum
  created_at: string
  updated_at: string
  connection: BaseConnectionV3
  environments: EnvironmentV3[]
  repository: RepositoryV3
  group_permissions: GroupPermission[]
  docs_job: JobDefinitionV2
  freshness_job: JobDefinitionV2
  fusion_readiness: any
  default_version: string
}
type ProjectListEnveloped = { data: ProjectResponse[]; extra: Extra; status: ResponseStatus }
type ProjectRequest = {
  name: string
  account_id: bigint
  description?: string
  connection_id?: bigint
  repository_id?: bigint
  semantic_layer_config_id?: bigint
  state: number
  dbt_project_subdirectory?: string
  docs_job_id?: bigint
  freshness_job_id?: bigint
  type: Type24eEnum
}
type ProjectEnveloped = { data: ProjectResponse; status: ResponseStatus }
type DbtAdapterRequest = {
  account_id: bigint
  project_id: bigint
  created_by_id?: bigint
  created_by_service_token_id?: bigint
  adapter_version: AdapterVersionEnum
  metadata_json: any
  state: number
}
type DbtAdapterResponse = {
  id: bigint
  account_id?: bigint
  project_id?: bigint
  created_by_id?: bigint
  created_by_service_token_id?: bigint
  adapter_version?: AdapterVersionEnum
  metadata_json?: any
  state?: number
  created_at: string
  updated_at: string
}
type DbtAdapterEnveloped = { data: DbtAdapterResponse; status: ResponseStatus }
type BaseConnectionV3Response = {
  id: bigint
  account_id?: bigint
  project_id?: bigint
  name?: string
  type?: ConnectionTypeEnum
  adapter_version?: AdapterVersionEnum
  created_by_id?: bigint
  created_by_service_token_id?: bigint
  state?: number
  private_link_endpoint_id?: string
  oauth_redirect_uri: string
  oauth_configuration_id?: bigint
  created_at: string
  updated_at: string
}
type BaseConnectionV3ListEnveloped = {
  data: BaseConnectionV3Response[]
  extra: Extra
  status: ResponseStatus
}
type BaseConnectionV3Request = {
  account_id: bigint
  project_id: bigint
  name: string
  type: ConnectionTypeEnum
  adapter_version?: AdapterVersionEnum
  created_by_id?: bigint
  created_by_service_token_id?: bigint
  state: number
  private_link_endpoint_id?: string
  oauth_configuration_id?: bigint
}
type BaseConnectionV3Enveloped = { data: BaseConnectionV3Response; status: ResponseStatus }
type PostgresCredentials = {
  account_id: bigint
  project_id?: bigint
  type: ConnectionTypeEnum
  state: number
  threads: number
  username: string
  default_schema: string
  target_name: string
  adapter_version?: AdapterVersionEnum
}
type RedshiftCredentialsAuthTypeEnum = 'password' | 'external_oauth'
type RedshiftCredentials = {
  account_id: bigint
  project_id?: bigint
  type: ConnectionTypeEnum
  state: number
  threads: number
  auth_type: RedshiftCredentialsAuthTypeEnum
  username?: string
  default_schema: string
  target_name: string
  adapter_version?: AdapterVersionEnum
}
type SnowflakeCredentialsAuthTypeEnum = 'password' | 'keypair' | 'sso' | 'external_oauth'
type SnowflakeCredentials = {
  account_id: bigint
  project_id?: bigint
  type: ConnectionTypeEnum
  state: number
  threads: number
  auth_type: SnowflakeCredentialsAuthTypeEnum
  schema: string
  user?: string
  target_name: string
  role?: string
  database?: string
  warehouse?: string
  _refresh_token?: string
  adapter_version?: AdapterVersionEnum
}
type BigqueryCredentials = {
  account_id: bigint
  project_id?: bigint
  type: ConnectionTypeEnum
  state: number
  threads: number
  schema: string
  target_name: string
  _refresh_token?: string
  adapter_version?: AdapterVersionEnum
}
type DbtAdapterCredentials = {
  account_id: bigint
  project_id?: bigint
  type: ConnectionTypeEnum
  state: number
  threads: number
  adapter_id?: bigint
  target_name: string
  adapter_version?: AdapterVersionEnum
}
type CredentialsResponseList =
  | PostgresCredentials
  | RedshiftCredentials
  | SnowflakeCredentials
  | BigqueryCredentials
  | DbtAdapterCredentials
type CredentialsResponseListEnveloped = {
  data: CredentialsResponseList[]
  extra: Extra
  status: ResponseStatus
}
type PostgresCredentialsRequest = {
  account_id: bigint
  project_id?: bigint
  type: ConnectionTypeEnum
  state: number
  threads: number
  username: string
  default_schema: string
  target_name: string
  password?: string
  adapter_version?: AdapterVersionEnum
}
type RedshiftCredentialsRequest = {
  account_id: bigint
  project_id?: bigint
  type: ConnectionTypeEnum
  state: number
  threads: number
  auth_type: RedshiftCredentialsAuthTypeEnum
  username?: string
  default_schema: string
  target_name: string
  password?: string
  adapter_version?: AdapterVersionEnum
}
type SnowflakeCredentialsRequest = {
  account_id: bigint
  project_id?: bigint
  type: ConnectionTypeEnum
  state: number
  threads: number
  auth_type: SnowflakeCredentialsAuthTypeEnum
  schema: string
  user?: string
  target_name: string
  role?: string
  database?: string
  warehouse?: string
  _refresh_token?: string
  password?: string
  private_key?: string
  private_key_passphrase?: string
  adapter_version?: AdapterVersionEnum
}
type BigqueryCredentialsRequest = {
  account_id: bigint
  project_id?: bigint
  type: ConnectionTypeEnum
  state: number
  threads: number
  schema: string
  target_name: string
  _refresh_token?: string
  adapter_version?: AdapterVersionEnum
}
type EncryptedJSONValueRequest = { _ciphertext?: string }
type DbtAdapterCredentialsRequest = {
  account_id: bigint
  project_id?: bigint
  type: ConnectionTypeEnum
  state: number
  threads: number
  adapter_id?: bigint
  credential_details?: EncryptedJSONValueRequest
  target_name: string
  adapter_version?: AdapterVersionEnum
}
type CredentialsRequestRequest =
  | PostgresCredentialsRequest
  | RedshiftCredentialsRequest
  | SnowflakeCredentialsRequest
  | BigqueryCredentialsRequest
  | DbtAdapterCredentialsRequest
type CredentialsResponse =
  | PostgresCredentials
  | RedshiftCredentials
  | SnowflakeCredentials
  | BigqueryCredentials
  | DbtAdapterCredentials
type CredentialsResponseEnveloped = { data: CredentialsResponse; status: ResponseStatus }
type CustomEnvironmentVariableTypeEnum = 'project' | 'environment' | 'job' | 'user'
type CustomEnvironmentVariableRequest = {
  account_id: bigint
  project_id: bigint
  name: string
  type: CustomEnvironmentVariableTypeEnum
  user_id?: bigint
  environment_id?: bigint
  job_definition_id?: bigint
  raw_value?: string
  display_value?: string
  state?: number
}
type CustomEnvironmentVariableResponse = {
  id: bigint
  account_id?: bigint
  project_id?: bigint
  name?: string
  type?: CustomEnvironmentVariableTypeEnum
  user_id?: bigint
  environment_id?: bigint
  job_definition_id?: bigint
  display_value?: string
  state?: number
  created_at: string
  updated_at: string
  environment: EnvironmentV3
}
type CustomEnvironmentVariableEnveloped = {
  data: CustomEnvironmentVariableResponse
  status: ResponseStatus
}
type CreateEnvironmentVariableValuesBody = { new_name: string; project?: string }
type CreateEnvironmentVariablesBulkBodyRequest = {
  env_var: CreateEnvironmentVariableValuesBody[] | CreateEnvironmentVariableValuesBody
}
type ResponseData = { message: string; new_var_ids: bigint[]; failures?: any }
type CustomEnvironmentVariableBulkResponse = {
  status?: string
  status_code?: number
  key_name?: string
  data?: ResponseData
}
type CustomEnvironmentVariableBulkResponseListEnveloped = {
  data: CustomEnvironmentVariableBulkResponse[]
  status: ResponseStatus
}
type CustomEnvironmentVariableBulkResponseFailResponse = {
  status?: string
  status_code?: number
  key_name?: string
  reason?: string
}
type CustomEnvironmentVariableBulkResponseFailListEnveloped = {
  data: CustomEnvironmentVariableBulkResponseFailResponse[]
  status: ResponseStatus
}
type UpdateEnvironmentVariableValuesBody = { name: string; new_name?: string; ids?: any[] }
type UpdateEnvironmentVariablesBulkBodyRequest = { env_vars: UpdateEnvironmentVariableValuesBody }
type BulkPutSuccessResponse = {
  message?: string
  new_var_ids?: bigint[]
  deleted_var_ids?: bigint[]
  failures?: any
}
type BulkPutSuccessResponseEnveloped = { data: BulkPutSuccessResponse; status: ResponseStatus }
type BulkPutErrorResponse = { reason?: string }
type BulkPutErrorResponseEnveloped = { data: BulkPutErrorResponse; status: ResponseStatus }
type EnvVarValue = { id: bigint; value?: string }
type EnvVarEnvironmentData = {
  environments: string[]
  variables: { [key: string]: { [key: string]: EnvVarValue } }
}
type EnvVarEnvironmentResponse = {
  status?: Status
  data: EnvVarEnvironmentData
  extra?: { [key: string]: unknown }
  error_code?: number
}
type EnvVarJobScopeMap = { project?: EnvVarValue; environment?: EnvVarValue; job?: EnvVarValue }
type EnvVarJobResponse = {
  status?: Status
  data: { [key: string]: EnvVarJobScopeMap }
  extra?: { [key: string]: unknown }
  error_code?: number
}
type EnvVarUserScopeMap = { project?: EnvVarValue; environment?: EnvVarValue; user?: EnvVarValue }
type EnvVarUserResponse = {
  status?: Status
  data: { [key: string]: EnvVarUserScopeMap }
  extra?: { [key: string]: unknown }
  error_code?: number
}
type Project = {
  name: string
  account_id: bigint
  description?: string
  connection_id?: bigint
  repository_id?: bigint
  semantic_layer_config_id?: bigint
  state: number
  dbt_project_subdirectory?: string
  docs_job_id?: bigint
  freshness_job_id?: bigint
  type: Type24eEnum
}
type EnvironmentV3Response = {
  id: bigint
  account_id?: bigint
  project_id?: bigint
  credentials_id?: bigint
  connection_id?: bigint
  extended_attributes_id?: bigint
  name?: string
  dbt_version?: string
  raw_dbt_version: string
  type?: Type76eEnum
  use_custom_branch?: boolean
  custom_branch?: string
  supports_docs?: boolean
  deployment_type?: DeploymentTypeEnum
  is_deferrable: boolean
  enable_model_query_history?: boolean
  enable_dbt_state?: boolean
  enable_dbt_state_model_lock?: boolean
  state?: number
  created_at: string
  updated_at: string
  project: Project
  primary_profile_id?: bigint
  credentials: PostgresCredentials
  fusion_readiness: any
}
type EnvironmentV3ListEnveloped = {
  data: EnvironmentV3Response[]
  extra: Extra
  status: ResponseStatus
}
type EnvironmentV3Request = {
  account_id: bigint
  project_id: bigint
  credentials_id?: bigint
  connection_id?: bigint
  extended_attributes_id?: bigint
  name: string
  dbt_version: string
  type: Type76eEnum
  use_custom_branch: boolean
  custom_branch?: string
  supports_docs: boolean
  deployment_type?: DeploymentTypeEnum
  enable_model_query_history?: boolean
  enable_dbt_state?: boolean
  enable_dbt_state_model_lock: boolean
  state: number
  primary_profile_id?: bigint
}
type EnvironmentV3Enveloped = { data: EnvironmentV3Response; status: ResponseStatus }
type ExtendedAttributesCreateBodyRequest = { extended_attributes: { [key: string]: unknown } }
type ExtendedAttributes = {
  id: bigint
  created_at: string
  updated_at: string
  account_id: bigint
  project_id: bigint
  extended_attributes: { [key: string]: unknown }
  state?: number
}
type ExtendedAttributesResponse = {
  status?: Status
  data: ExtendedAttributes
  extra?: { [key: string]: unknown }
  error_code?: number
}
type ExtendedAttributesUpdateBodyRequest = {
  extended_attributes: { [key: string]: unknown }
  state?: number
}
type LineageIntegration = {
  id: bigint
  created_at: string
  updated_at: string
  account_id: bigint
  project_id: bigint
  name: string
}
type ListLineageIntegrationResponse = {
  status?: Status
  data: LineageIntegration[]
  extra: V3ResponseExtraData
  error_code?: number
}
type LineageIntegrationType = 'tableau' | 'powerbi'
type LineageIntegrationConfigSchema = { [key: string]: unknown }
type PostLineageIntegrationRequest = {
  name: LineageIntegrationType
  account_id: bigint
  project_id?: bigint
  config?: LineageIntegrationConfigSchema
}
type DetailLineageIntegrationResponse = {
  status?: Status
  data: LineageIntegration
  extra?: { [key: string]: unknown }
  error_code?: number
}
type OptionalLineageIntegrationConfigSchema = { [key: string]: unknown }
type PatchLineageIntegrationRequest = {
  name?: LineageIntegrationType
  account_id?: bigint
  project_id?: bigint
  config?: OptionalLineageIntegrationConfigSchema
}
type WatchSelectionType = 'folder' | 'dashboard'
type WatchSelectionItem = {
  identifier: string
  name: string
  type: WatchSelectionType
  watching?: boolean
}
type LineageIntegrationCollection = { collections: WatchSelectionItem[] }
type ListLineageIntegrationCollectionResponse = {
  status?: Status
  data: LineageIntegrationCollection[]
  extra: V3ResponseExtraData
  error_code?: number
}
type PostLineageIntegrationWatchSelectionRequest = {
  to_add?: WatchSelectionItem[]
  to_remove?: string[]
}
type GetLineageIntegrationWatchSelectionResponse = { added: number; removed: number }
type CreateManagedRepositoryRequestRequest = { name: string }
type DeployKey = { account_id: bigint; public_key: string; state?: number }
type RepositoryGitlab = {
  account_id: bigint
  repository_id?: bigint
  gitlab_project_id: number
  state: number
  project_access_token_id?: number
  expires_at?: string
}
type RepositoryV3Response = {
  id: bigint
  account_id?: bigint
  project_id?: bigint
  full_name?: string
  remote_backend?: RemoteBackendEnum
  git_clone_strategy?: GitCloneStrategyEnum
  deploy_key_id?: bigint
  repository_credentials_id?: bigint
  github_installation_id?: bigint
  github_webhook_id?: bigint
  state?: number
  private_link_endpoint_id?: string
  git_provider_id?: bigint
  github_repo: string
  name: string
  web_url: string
  created_at: string
  updated_at: string
  deploy_key: DeployKey
  git_provider: any
  gitlab: RepositoryGitlab
  is_private_link_enabled: boolean
}
type RepositoryV3Enveloped = { data: RepositoryV3Response; status: ResponseStatus }
type ProfileEnvironmentBinding = { id: bigint; name: string; type: string; deployment_type: string }
type ProfileList = {
  id: bigint
  account_id: bigint
  project_id: bigint
  key: string
  connection_id?: bigint
  credentials_id?: bigint
  extended_attributes_id?: bigint
  primary_bindings: ProfileEnvironmentBinding[]
  catalog_bindings?: ProfileEnvironmentBinding[]
}
type ProfileListResponse = {
  status?: Status
  data: ProfileList
  extra?: { [key: string]: unknown }
  error_code?: number
}
type CreateProfileBodyRequest = {
  key: string
  connection_id: bigint
  credentials_id: bigint
  extended_attributes_id?: bigint
  account_id?: bigint
  project_id?: bigint
}
type ProfileDetail = {
  id: bigint
  account_id: bigint
  project_id: bigint
  key: string
  connection_id?: bigint
  credentials_id?: bigint
  extended_attributes_id?: bigint
  primary_bindings: ProfileEnvironmentBinding[]
  catalog_bindings?: ProfileEnvironmentBinding[]
}
type ProfileDetailResponse = {
  status?: Status
  data: ProfileDetail
  extra?: { [key: string]: unknown }
  error_code?: number
}
type UpdateProfileBodyRequest = {
  key?: string
  connection_id?: bigint
  credentials_id?: bigint
  extended_attributes_id?: bigint
  id?: bigint
  pk?: bigint
  account_id?: bigint
  project_id?: bigint
}
type RepositoryV3ListEnveloped = {
  data: RepositoryV3Response[]
  extra: Extra
  status: ResponseStatus
}
type RepositoryV3Request = {
  account_id: bigint
  project_id?: bigint
  full_name?: string
  remote_backend?: RemoteBackendEnum
  git_clone_strategy?: GitCloneStrategyEnum
  deploy_key_id?: bigint
  repository_credentials_id?: bigint
  github_installation_id?: bigint
  github_webhook_id?: bigint
  state: number
  private_link_endpoint_id?: string
  git_provider_id?: bigint
}
type SCIMConfig = {
  enabled: boolean
  manual_updates_allowed: boolean
  scim_controlled_license_type: boolean
}
type DetailSCIMConfigResponse = {
  status?: Status
  data: SCIMConfig
  extra?: { [key: string]: unknown }
  error_code?: number
}
type CreateSCIMConfigurationRequestRequest = {
  enabled: boolean
  manual_updates_allowed: boolean
  scim_controlled_license_type?: boolean
}
type SCIMToken = { id: bigint; name: string; created_at: string; last_used?: string }
type ListSCIMTokenResponse = {
  status?: Status
  data: SCIMToken[]
  extra: V3ResponseExtraData
  error_code?: number
}
type CreateSCIMTokenRequestRequest = { name: string }
type CreateSCIMToken = {
  id: bigint
  name: string
  created_at: string
  last_used?: string
  token_string: string
}
type DetailCreateSCIMTokenResponse = {
  status?: Status
  data: CreateSCIMToken
  extra?: { [key: string]: unknown }
  error_code?: number
}
type DetailSCIMTokenResponse = {
  status?: Status
  data: SCIMToken
  extra?: { [key: string]: unknown }
  error_code?: number
}
type GroupMemberComponent = { value: string; display: string }
type MetaComponent = {
  resourceType: string
  location: string
  created?: string
  lastModified?: string
}
type GroupSCIM = {
  id: string
  externalId?: string
  displayName: string
  members?: GroupMemberComponent[]
  meta: MetaComponent
  schemas?: any[]
}
type ListGroupSCIMResponse = {
  status?: Status
  data: GroupSCIM[]
  extra: V3ResponseExtraData
  error_code?: number
}
type CreateOrReplaceGroupSCIMRequestRequest = {
  schemas: string[]
  externalId?: string
  displayName: string
  members?: GroupMemberComponent[]
}
type DetailGroupSCIMResponse = {
  status?: Status
  data: GroupSCIM
  extra?: { [key: string]: unknown }
  error_code?: number
}
type PatchOp = 'add' | 'remove' | 'replace'
type PatchOperation = { op: PatchOp; path?: string; value?: any }
type PatchGroupSCIMRequestRequest = { Operations: PatchOperation[]; schemas?: any[] }
type SCIMList = {
  schemas?: string[]
  totalResults: number
  startIndex: number
  itemsPerPage: number
  Resources: any[]
}
type DetailSCIMListResponse = {
  status?: Status
  data: SCIMList
  extra?: { [key: string]: unknown }
  error_code?: number
}
type SCIMSchemaExtension = { schema: string; required: boolean }
type SCIMResourceType = {
  schemas?: string[]
  id: string
  name: string
  endpoint: string
  description: string
  schema: string
  schemaExtensions?: SCIMSchemaExtension[]
  meta: MetaComponent
}
type DetailSCIMResourceTypeResponse = {
  status?: Status
  data: SCIMResourceType
  extra?: { [key: string]: unknown }
  error_code?: number
}
type UserNameComponent = { givenName?: string; familyName?: string }
type UserEmailComponent = { value?: string; primary?: boolean; type?: string }
type UserGroupComponent = {
  id: string
  externalId?: string
  displayName: string
  members?: GroupMemberComponent[]
  meta: MetaComponent
  schemas?: any[]
  value: string
  display: string
}
type LicenseType = 'developer' | 'read_only' | 'analyst' | 'it'
type CustomAttributesComponent = { licenseType: LicenseType }
type UserSCIM = {
  id: string
  externalId?: string
  userName: string
  active: boolean
  schemas?: string[]
  name: UserNameComponent
  emails: UserEmailComponent[]
  groups?: UserGroupComponent[]
  meta: MetaComponent
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User'?: CustomAttributesComponent
}
type ListUserSCIMResponse = {
  status?: Status
  data: UserSCIM[]
  extra: V3ResponseExtraData
  error_code?: number
}
type CreateUserSCIMRequestRequest = {
  schemas: string[]
  externalId?: string
  userName: string
  active: boolean
  name: UserNameComponent
  emails: UserEmailComponent[]
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User'?: CustomAttributesComponent
}
type DetailUserSCIMResponse = {
  status?: Status
  data: UserSCIM
  extra?: { [key: string]: unknown }
  error_code?: number
}
type ReplaceUserSCIMRequestRequest = {
  schemas: string[]
  externalId?: string
  userName: string
  active: boolean
  name: UserNameComponent
  emails: UserEmailComponent[]
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User'?: CustomAttributesComponent
}
type UserValueComponent = { active: boolean }
type UserOperationComponent = { op: PatchOp; value: UserValueComponent | string; path?: string }
type UpdateUserSCIMRequestRequest = { schemas: string[]; Operations: UserOperationComponent[] }
type SchemaTypeEnum = 'semantic_layer_credentials'
type ServiceTokenLite = { id?: bigint; account_id: bigint; uid: string; name: string }
type SemanticLayerCredentialsResponse = {
  id: bigint
  account_id?: bigint
  project_id?: bigint
  adapter_version?: AdapterVersionEnum
  schema_type?: SchemaTypeEnum
  name?: string
  values?: any
  state?: number
  created_at: string
  updated_at: string
  service_tokens: ServiceTokenLite[]
}
type SemanticLayerCredentialsListEnveloped = {
  data: SemanticLayerCredentialsResponse[]
  extra: Extra
  status: ResponseStatus
}
type PredefinedPermissionSet =
  | 'account_admin'
  | 'account_viewer'
  | 'admin'
  | 'analyst'
  | 'analyst_read'
  | 'billing_admin'
  | 'cost_insights_admin'
  | 'cost_insights_viewer'
  | 'cost_management_admin'
  | 'cost_management_viewer'
  | 'database_admin'
  | 'developer'
  | 'fusion_admin'
  | 'git_admin'
  | 'job_admin'
  | 'job_creator'
  | 'job_runner'
  | 'job_viewer'
  | 'manage_marketplace_apps'
  | 'member'
  | 'metadata_only'
  | 'notification_manager'
  | 'owner'
  | 'project_creator'
  | 'readonly'
  | 'scim_only'
  | 'security_admin'
  | 'semantic_layer_only'
  | 'stakeholder'
  | 'team_admin'
  | 'webhooks_only'
type ServiceTokenPermissionGrant = {
  permission_set: PredefinedPermissionSet
  project_id?: bigint
  writable_environment_categories?: string[]
}
type ServiceToken = {
  id: bigint
  created_at: string
  updated_at: string
  account_id: bigint
  uid: string
  name: string
  state: number
  permission_grants?: ServiceTokenPermissionGrant[]
  last_used?: string
  expires_at?: string
  semantic_layer_credentials?: { [key: string]: unknown }[]
  metadata_only?: boolean
  webhooks_only?: boolean
  service_principal_id?: bigint
  is_expired?: boolean
}
type ListServiceTokenResponse = {
  status?: Status
  data: ServiceToken[]
  extra: V3ResponseExtraData
  error_code?: number
}
type CreateServiceTokenRequestRequest = {
  name: string
  permission_grants?: ServiceTokenPermissionGrant[]
  expires_at?: string
  service_principal_id?: bigint
  metadata_only?: boolean
  webhooks_only?: boolean
}
type ServiceTokenType = 1 | 2 | 3 | 4
type CreateServiceToken = {
  id: bigint
  created_at: string
  updated_at: string
  account_id: bigint
  uid: string
  name: string
  state: number
  permission_grants?: ServiceTokenPermissionGrant[]
  last_used?: string
  expires_at?: string
  semantic_layer_credentials?: { [key: string]: unknown }[]
  metadata_only?: boolean
  webhooks_only?: boolean
  service_principal_id?: bigint
  is_expired?: boolean
  token?: string
  token_string: string
  last_identify?: string
  user_id?: bigint
  user?: { [key: string]: unknown }
  type?: ServiceTokenType
  service_token_permissions?: { [key: string]: unknown }[]
}
type DetailCreateServiceTokenResponse = {
  status?: Status
  data: CreateServiceToken
  extra?: { [key: string]: unknown }
  error_code?: number
}
type DetailServiceTokenResponse = {
  status?: Status
  data: ServiceToken
  extra?: { [key: string]: unknown }
  error_code?: number
}
type UpdateServiceTokenRequestRequest = { name: string }
type ServiceTokenPermissionResponse = {
  id: bigint
  account_id?: bigint
  service_token_id?: bigint
  project_id?: bigint
  all_projects?: boolean
  permission_set?: PermissionSetEnum
  state?: number
  writable_environment_categories?: string[]
  created_at: string
  updated_at: string
}
type ServiceTokenPermissionListEnveloped = {
  data: ServiceTokenPermissionResponse[]
  extra: Extra
  status: ResponseStatus
}
type UserLicense = { license_type: string; state: number }
type UserResponse = {
  id: bigint
  first_name?: string
  last_name?: string
  email: string
  apitoken_last_used: string
  azure_active_directory_connected: boolean
  azure_active_directory_token_retrieval_failure: boolean
  azure_active_directory_username: string
  email_connected: boolean
  email_verified: boolean
  enterprise_connected: boolean
  enterprise_authentication_method: string
  github_connected: boolean
  github_username: string
  gitlab_connected: boolean
  gitlab_username: string
  is_active: boolean
  is_staff: boolean
  last_login: string
  show_existing_user_email_verification: boolean
  sso_only_user: boolean
  github_token_retrieval_failure: boolean
  gitlab_token_retrieval_failure: boolean
  created_at: string
  permissions: UserLicense[]
  auth_provider_infos: any
  licenses: any
}
type UserListEnveloped = { data: UserResponse[]; extra: Extra; status: ResponseStatus }
type AccountUserLicense = { id: bigint; license_type: LicenseType }
type AccountUser = {
  id: bigint
  created_at: string
  updated_at: string
  email: string
  first_name: string
  last_name: string
  fullname: string
  email_verified: boolean
  license: AccountUserLicense
  is_active?: boolean
  is_staff?: boolean
  scim_managed?: boolean
}
type DetailAccountUserResponse = {
  status?: Status
  data: AccountUser
  extra?: { [key: string]: unknown }
  error_code?: number
}
type User = { first_name: string; last_name: string }
type Type34eEnum = 1 | 2 | 3 | 4
type ServiceTokenPermission = {
  account_id: bigint
  service_token_id: bigint
  project_id?: bigint
  all_projects: boolean
  permission_set: PermissionSetEnum
  state: number
  writable_environment_categories: string[]
}
type ServiceTokenResponse = {
  id: bigint
  account_id?: bigint
  uid?: string
  name?: string
  token?: string
  state?: number
  token_string: string
  last_used: string
  last_identify: string
  user_id?: bigint
  user?: User
  type?: Type34eEnum
  expires_at?: string
  metadata_only?: boolean
  webhooks_only?: boolean
  created_at: string
  updated_at: string
  service_token_permissions: ServiceTokenPermission[]
}
type ServiceTokenListEnveloped = {
  data: ServiceTokenResponse[]
  extra: Extra
  status: ResponseStatus
}
type CreateAccountScopedPATBodyTypeEnum = 1 | 2
type CreateAccountScopedPATBodyRequest = {
  name: string
  type?: CreateAccountScopedPATBodyTypeEnum
  expires_at?: string
}
type CreateAccountScopedPAT = {
  id: bigint
  created_at: string
  updated_at: string
  account_id: bigint
  user_id?: bigint
  type?: ServiceTokenType
  uid: string
  name: string
  state: number
  token?: string
  token_string: string
  expires_at?: string
  last_used?: string
  last_identify?: string
  user?: { [key: string]: unknown }
  service_token_permissions?: { [key: string]: unknown }[]
  semantic_layer_credentials?: { [key: string]: unknown }[]
  metadata_only?: boolean
  webhooks_only?: boolean
}
type DetailCreateAccountScopedPATResponse = {
  status?: Status
  data: CreateAccountScopedPAT
  extra?: { [key: string]: unknown }
  error_code?: number
}
type AccountScopedPATResponse = {
  id: bigint
  account_id?: bigint
  uid?: string
  name?: string
  token?: string
  state?: number
  token_string: string
  last_used: string
  last_identify: string
  user_id?: bigint
  user?: User
  type?: Type34eEnum
  expires_at?: string
  metadata_only?: boolean
  webhooks_only?: boolean
  created_at: string
  updated_at: string
  service_token_permissions: ServiceTokenPermission[]
}
type AccountScopedPATResponseEnveloped = { data: AccountScopedPATResponse; status: ResponseStatus }
type AccountScopedPATRotateRequestRequest = { expires_at?: string }
type Event = {
  id: string
  subscription_id: string
  account_identifier: string
  job_id: string
  trigger_event_type: string
  payload: string
  http_status_code: string
  account_id: string
}
type WebhookResponseStatus = { code: number }
type EventResponseEnvelope = { data: Event; status: WebhookResponseStatus }
type NotFoundStatus = {
  code?: number
  is_success: boolean
  user_message: string
  developer_message: string
}
type NotFound = { data?: { [key: string]: any } | null; status: NotFoundStatus }
type Receipt = {
  id: string
  event_id: string
  subscription_id: string
  dispatched_at: string
  http_status_code: string
  error_info: string
  request_body: string
  request_headers: string
  response_body: string
}
type ListWebhooksReceiptsResponseEnvelope = { data: Receipt[]; status: WebhookResponseStatus }
type GetWebhooksReceiptResponseEnvelope = { data: Receipt; status: WebhookResponseStatus }
type Subscription = {
  id?: string
  name: string
  description?: string
  event_types: any[]
  job_ids?: bigint[]
  client_url: string
  active: boolean
  http_status_code?: string
  dispatched_at?: string
  deactivate_reason?: string
  account_id?: bigint
  account_identifier?: string
}
type SubscriptionResponseEnvelope = { data: Subscription; status: WebhookResponseStatus }
type SubscriptionRequest = {
  id?: string
  name: string
  description?: string
  event_types: any[]
  job_ids?: bigint[]
  client_url: string
  active: boolean
  http_status_code?: string
  dispatched_at?: string
  deactivate_reason?: string
  account_id?: bigint
  account_identifier?: string
}
type UpdateSubscriptionResponseEnvelope = { data: Subscription; status: WebhookResponseStatus }
type DeleteSubscriptionResponseData = { id: string }
type DeleteSubscriptionResponseStatus = { code: number; is_success: boolean }
type DeleteSubscriptionResponseEnvelope = {
  data: DeleteSubscriptionResponseData
  status: DeleteSubscriptionResponseStatus
}
type Pagination = { total_count: number; count: number }
type Filters = { offset: number; limit: number }
type PaginationExtra = { pagination: Pagination; filters: Filters }
type PaginatedWebhooksEvents = {
  data: Event[]
  status: WebhookResponseStatus
  extra: PaginationExtra
}
type TestSubscriptionResponseData = { event_id: string }
type TestSubscriptionResponseEnvelope = {
  data: TestSubscriptionResponseData
  status: WebhookResponseStatus
}
type PaginatedWebhooksSubscriptions = {
  data: Subscription[]
  status: WebhookResponseStatus
  extra: PaginationExtra
}
type CreateSubscriptionResponseEnvelope = { data: Subscription; status: WebhookResponseStatus }
type AdapterPrivateLinkProperties = {
  endpoint_type: ConnectionTypeEnum
  hostname_field?: string
  strip_suffix: string
}
type AdapterMetadata = {
  title: string
  docs_link: string
  image_link: string
  private_link?: AdapterPrivateLinkProperties
}
type FieldGroup = { name: string; members: string[] }
type Schema = { field_order?: string[]; field_groups?: FieldGroup[] }
type Adapter = {
  metadata: AdapterMetadata
  connection?: Schema
  credential?: Schema
  platform_metadata_credentials?: Schema
  analytics_credentials?: Schema
  semantic_layer_credentials?: Schema
  cost_insights_config?: Schema
}
type AdapterSchemaResponse = { adapter?: Adapter }
type AdapterSchemaResponseEnveloped = { data: AdapterSchemaResponse; status: ResponseStatus }
type UserCredentialsResponse = {
  id: bigint
  account_id?: bigint
  user_id?: bigint
  project_id?: bigint
  credentials_id?: bigint
  state?: number
  created_at: string
  updated_at: string
  credentials: PostgresCredentials
  project: Project
}
type UserCredentialsListEnveloped = {
  data: UserCredentialsResponse[]
  extra: Extra
  status: ResponseStatus
}
type UserCredentialsRequest = {
  account_id: bigint
  user_id: bigint
  project_id: bigint
  credentials_id: bigint
  state: number
}
type UserCredentialsEnveloped = { data: UserCredentialsResponse; status: ResponseStatus }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api/v3/accounts/': {
      $get: {
        input: { query: { include_related?: string } }
        output: AccountListEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/analytics-credentials/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: { adapter_version?: string; connection_id?: unknown; include_related?: string }
        }
        output: AnalyticsCredentialsListResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & {
          json: CreateAnalyticsCredentialBodyRequest
        } & { form: CreateAnalyticsCredentialBodyRequest }
        output: AnalyticsCredentialsDetailResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/analytics-credentials/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: AnalyticsCredentialsDetailResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { account_id: unknown; id: unknown } } & {
          json: UpdateAnalyticsCredentialBodyRequest
        } & { form: UpdateAnalyticsCredentialBodyRequest }
        output: AnalyticsCredentialsDetailResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown } }
        output: AnalyticsCredentialsDeleteResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/assign-groups/': {
      $post: {
        input: { param: { account_id: unknown } } & { json: AssignGroupsRequestRequest } & {
          form: AssignGroupsRequestRequest
        }
        output: GroupListEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/audit-logs/': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: PublicAuditLogListEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/audit-logs/download/': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/audit-logs/export/': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: AuditLogBulkExportStatusResponseEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } }
        output: AuditLogStartBulkExportResponseEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/audit-logs/export/:job_identifier/download/': {
      $get: {
        input: { param: { account_id: unknown; job_identifier: string } } & {
          query: { include_related?: string }
        }
        output: AuditLogBulkExportDownloadResponseEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/connections/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            adapter_version?:
              | 'apache_spark_v0'
              | 'athena_v0'
              | 'bigquery_v0'
              | 'bigquery_v1'
              | 'clickhouse_v0'
              | 'databricks_spark_v0'
              | 'databricks_v0'
              | 'fabric_v0'
              | 'postgres_v0'
              | 'redshift_v0'
              | 'salesforce_v0'
              | 'snowflake_v0'
              | 'synapse_v0'
              | 'teradata_v0'
              | 'trino_v0'
            has_analytics_credentials?: string
            has_catalog_ingestion_enabled?: string
            has_cost_insights_enabled?: string
            has_cost_management_enabled?: string
            has_platform_metadata_credentials?: string
            include_related?: string
            limit?: unknown
            name__icontains?: string
            offset?: unknown
            private_endpoint_id?: string
          }
        }
        output: AccountConnectionListResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & {
          query: { limit?: unknown; offset?: unknown }
        } & { json: AccountConnectionCreateBodyRequest } & {
          form: AccountConnectionCreateBodyRequest
        }
        output: AccountConnectionDetailResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/connections/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: AccountConnectionDetailResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { account_id: unknown; id: unknown } } & {
          json: AccountConnectionUpdateBodyRequest
        } & { form: AccountConnectionUpdateBodyRequest }
        output: AccountConnectionDetailResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/environments/:environment_id/sao-cache/': {
      $delete: {
        input: { param: { account_id: unknown; environment_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/favorite-assets/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            environment_id?: unknown
            include_related?: string
            limit?: unknown
            offset?: unknown
            project_id?: unknown
            user_id?: unknown
          }
        }
        output: DetailFavoriteAssetResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/github-applications/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            app_id?: unknown
            github_base_url?: string
            include_related?: string
            install_url?: string
          }
        }
        output: ListGithubApplicationResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & {
          json: PostGithubApplicationRequestRequest
        } & { form: PostGithubApplicationRequestRequest }
        output: DetailGithubApplicationResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/github-applications/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: DetailGithubApplicationResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { account_id: unknown; id: unknown } } & {
          json: PatchGithubApplicationRequestRequest
        } & { form: PatchGithubApplicationRequestRequest }
        output: DetailGithubApplicationResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/group-permissions/:group_id/': {
      $post: {
        input: { param: { account_id: unknown; group_id: unknown } } & {
          json: GroupPermissionListRequest
        } & { form: GroupPermissionListRequest }
        output: GroupPermissionListEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/groups/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            include_related?: string
            limit?: unknown
            name?: string
            name__icontains?: string
            offset?: unknown
            order_by?: string
            pk?: unknown
            pk__in?: unknown
            state?: unknown
          }
        }
        output: GroupListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & { json: CreateGroupBodyRequest } & {
          form: CreateGroupBodyRequest
        }
        output: GroupEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/groups/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: GroupEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; id: unknown } } & { json: GroupRequest } & {
          form: GroupRequest
        }
        output: GroupEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/invites/': {
      $post: {
        input: { param: { account_id: unknown } } & { json: InviteUsersRequestRequest } & {
          form: InviteUsersRequestRequest
        }
        output: InviteUsersResponseEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/ip-restrictions/': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: IPRestrictionRuleListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & { json: CreateIPRestrictionBodyRequest } & {
          form: CreateIPRestrictionBodyRequest
        }
        output: IPRestrictionRuleEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/ip-restrictions-set/': {
      $post: {
        input: { param: { account_id: unknown } } & { json: EnableIPRestrictionsBodyRequest } & {
          form: EnableIPRestrictionsBodyRequest
        }
        output: IPRestrictionRuleSetEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: IPRestrictionSetValidate
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate/:rule_id': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; rule_id: unknown } } & {
          query: { include_related?: string }
        }
        output: IPRestrictionSetValidate
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/ip-restrictions/:id': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: IPRestrictionRuleEnveloped
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { account_id: unknown; id: unknown } } & {
          json: UpdateIPRestrictionBodyRequest
        } & { form: UpdateIPRestrictionBodyRequest }
        output: IPRestrictionRule
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/jobs/timezones/': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: JobTimezonesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/license-maps/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            include_related?: string
            limit?: unknown
            offset?: unknown
            order_by?: string
            pk?: unknown
            state?: unknown
          }
        }
        output: LicenseMapListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & { json: LicenseMapRequest } & {
          form: LicenseMapRequest
        }
        output: LicenseMapEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/license-maps/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: LicenseMapEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; id: unknown } } & { json: LicenseMapRequest } & {
          form: LicenseMapRequest
        }
        output: LicenseMapEnveloped
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/mantle-migration/status/': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { project_ids: unknown } }
        output: MantleEligibilityResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/migration-inventory/environment-overrides/disable/': {
      $post: {
        input: { param: { account_id: unknown } } & {
          json: DisableEnvironmentOverridesBodyRequest
        } & { form: DisableEnvironmentOverridesBodyRequest }
        output: EnvironmentOverridesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/migration-inventory/environment-overrides/enable/': {
      $post: {
        input: { param: { account_id: unknown } } & {
          json: EnableEnvironmentOverridesBodyRequest
        } & { form: EnableEnvironmentOverridesBodyRequest }
        output: EnvironmentOverridesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/migration-inventory/environments/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            include_run_summary?: string
            include_summary?: string
            limit?: unknown
            offset?: unknown
            project_id?: unknown
            view?: 'all' | 'enabled'
          }
        }
        output: InventoryEnvironmentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/migration-inventory/environments/:environment_id/job-groups/': {
      $get: {
        input: { param: { account_id: unknown; environment_id: unknown } } & {
          query: {
            compliant_limit?: unknown
            compliant_offset?: unknown
            include_related?: string
            legacy_limit?: unknown
            legacy_offset?: unknown
          }
        }
        output: InventoryJobGroupsResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/migration-inventory/summary/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            excluded_environment_ids?: unknown
            include_action_counts?: string
            project_id?: unknown
            view?: 'all' | 'enabled'
          }
        }
        output: InventorySummaryResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/oauth-configurations/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            client_id?: string
            include_related?: string
            limit?: unknown
            offset?: unknown
            order_by?: string
            pk?: unknown
            state?: unknown
            type?: string
          }
        }
        output: OAuthConfigurationListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & { json: OAuthConfigurationRequest } & {
          form: OAuthConfigurationRequest
        }
        output: OAuthConfigurationEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/oauth-configurations/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: OAuthConfigurationEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; id: unknown } } & {
          json: OAuthConfigurationRequest
        } & { form: OAuthConfigurationRequest }
        output: OAuthConfigurationEnveloped
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/private-endpoints/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            include_related?: string
            limit?: unknown
            offset?: unknown
            search?: string
            type?: string
          }
        }
        output: PrivateEndpointListResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & { query: { limit?: unknown; offset?: unknown } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/': {
      $get: {
        input: { param: { account_id: unknown; pl_endpoint_ksuid: string } } & {
          query: { include_related?: string }
        }
        output: PrivateEndpointDetailResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { account_id: unknown; pl_endpoint_ksuid: string } }
        output: {}
        outputFormat: string
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; pl_endpoint_ksuid: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            include_related?: string
            limit?: unknown
            name__icontains?: string
            offset?: unknown
            order_by?: string
            pk?: unknown
            pk__gt?: unknown
            pk__in?: unknown
            state?: unknown
          }
        }
        output: ProjectListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & { json: ProjectRequest } & {
          form: ProjectRequest
        }
        output: ProjectEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: ProjectEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; id: unknown } } & { json: ProjectRequest } & {
          form: ProjectRequest
        }
        output: ProjectEnveloped
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/': {
      $post: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          json: DbtAdapterRequest
        } & { form: DbtAdapterRequest }
        output: DbtAdapterEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: DbtAdapterEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: DbtAdapterRequest
        } & { form: DbtAdapterRequest }
        output: DbtAdapterEnveloped
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/connections/': {
      $get: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          query: {
            adapter_version?:
              | 'apache_spark_v0'
              | 'databricks_spark_v0'
              | 'databricks_v0'
              | 'trino_v0'
              | 'snowflake_v0'
              | 'bigquery_v0'
              | 'bigquery_v1'
              | 'postgres_v0'
              | 'redshift_v0'
              | 'salesforce_v0'
              | 'synapse_v0'
              | 'fabric_v0'
              | 'athena_v0'
              | 'teradata_v0'
              | 'clickhouse_v0'
            has_catalog_ingestion_enabled?: string
            has_cost_insights_enabled?: string
            has_cost_management_enabled?: string
            has_platform_metadata_credentials?: string
            include_related?: string
            limit?: unknown
            offset?: unknown
            order_by?: string
            pk?: unknown
            state?: unknown
          }
        }
        output: BaseConnectionV3ListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          json: BaseConnectionV3Request
        } & { form: BaseConnectionV3Request }
        output: BaseConnectionV3Enveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: BaseConnectionV3Enveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: BaseConnectionV3Request
        } & { form: BaseConnectionV3Request }
        output: BaseConnectionV3Enveloped
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/': {
      $get: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: CredentialsResponseListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          json: CredentialsRequestRequest
        } & { form: CredentialsRequestRequest }
        output: CredentialsResponseEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: CredentialsResponseEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: CredentialsRequestRequest
        } & { form: CredentialsRequestRequest }
        output: CredentialsResponseEnveloped
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: CredentialsRequestRequest
        } & { form: CredentialsRequestRequest }
        output: CredentialsResponseEnveloped
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/': {
      $post: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          json: CustomEnvironmentVariableRequest
        } & { form: CustomEnvironmentVariableRequest }
        output: CustomEnvironmentVariableEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/:id/': {
      $post: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: CustomEnvironmentVariableRequest
        } & { form: CustomEnvironmentVariableRequest }
        output: CustomEnvironmentVariableEnveloped
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/': {
      $post:
        | {
            input: { param: { account_id: unknown; project_id: unknown } } & {
              json: CreateEnvironmentVariablesBulkBodyRequest
            } & { form: CreateEnvironmentVariablesBulkBodyRequest }
            output: CustomEnvironmentVariableBulkResponseListEnveloped
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; project_id: unknown } } & {
              json: CreateEnvironmentVariablesBulkBodyRequest
            } & { form: CreateEnvironmentVariablesBulkBodyRequest }
            output: CustomEnvironmentVariableBulkResponseFailListEnveloped
            outputFormat: 'json'
            status: 400
          }
      $put:
        | {
            input: { param: { account_id: unknown; project_id: unknown } } & {
              json: UpdateEnvironmentVariablesBulkBodyRequest
            } & { form: UpdateEnvironmentVariablesBulkBodyRequest }
            output: BulkPutSuccessResponseEnveloped
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; project_id: unknown } } & {
              json: UpdateEnvironmentVariablesBulkBodyRequest
            } & { form: UpdateEnvironmentVariablesBulkBodyRequest }
            output: BulkPutErrorResponseEnveloped
            outputFormat: 'json'
            status: 400
          }
      $delete: {
        input: { param: { account_id: unknown; project_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/environment/': {
      $get: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: EnvVarEnvironmentResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/job/': {
      $get: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          query: { include_related?: string; job_definition_id: unknown }
        }
        output: EnvVarJobResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/user/': {
      $get: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          query: { include_related?: string; user_id: unknown }
        }
        output: EnvVarUserResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/environments/': {
      $get: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          query: {
            credentials_id?: unknown
            dbt_version?: string
            dbt_version__in?: unknown
            deployment_type?: 'production' | 'staging'
            deployment_type__in?: unknown
            id__gt?: unknown
            include_related?: string
            limit?: unknown
            name?: string
            name__icontains?: string
            offset?: unknown
            order_by?: string
            pk?: unknown
            pk__in?: unknown
            project_id__in?: unknown
            state?: unknown
            type?: string
          }
        }
        output: EnvironmentV3ListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          json: EnvironmentV3Request
        } & { form: EnvironmentV3Request }
        output: EnvironmentV3Enveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: EnvironmentV3Enveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: EnvironmentV3Request
        } & { form: EnvironmentV3Request }
        output: EnvironmentV3Enveloped
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/': {
      $post: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          json: ExtendedAttributesCreateBodyRequest
        } & { form: ExtendedAttributesCreateBodyRequest }
        output: ExtendedAttributesResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: ExtendedAttributesResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: ExtendedAttributesUpdateBodyRequest
        } & { form: ExtendedAttributesUpdateBodyRequest }
        output: ExtendedAttributesResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/': {
      $get: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: ListLineageIntegrationResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          json: PostLineageIntegrationRequest
        } & { form: PostLineageIntegrationRequest }
        output: DetailLineageIntegrationResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: DetailLineageIntegrationResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: PatchLineageIntegrationRequest
        } & { form: PatchLineageIntegrationRequest }
        output: DetailLineageIntegrationResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/collections/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          query: { collection_id?: string; include_related?: string }
        }
        output: ListLineageIntegrationCollectionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/collections/:collection_id/': {
      $get: {
        input: {
          param: { account_id: unknown; collection_id: string; id: unknown; project_id: unknown }
        } & { query: { include_related?: string } }
        output: ListLineageIntegrationCollectionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/selections': {
      $post: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: PostLineageIntegrationWatchSelectionRequest
        } & { form: PostLineageIntegrationWatchSelectionRequest }
        output: GetLineageIntegrationWatchSelectionResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories/': {
      $post: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          json: CreateManagedRepositoryRequestRequest
        } & { form: CreateManagedRepositoryRequestRequest }
        output: RepositoryV3Enveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories/:repository_id/download/': {
      $get: {
        input: { param: { account_id: unknown; project_id: unknown; repository_id: unknown } } & {
          query: { include_related?: string }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/': {
      $get: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          query: {
            connection_id?: unknown
            include_related?: string
            key?: string
            limit?: unknown
            offset?: unknown
            profile_ids?: any
          }
        }
        output: ProfileListResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          query: { limit?: unknown; offset?: unknown }
        } & { json: CreateProfileBodyRequest } & { form: CreateProfileBodyRequest }
        output: ProfileDetailResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: ProfileDetailResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: UpdateProfileBodyRequest
        } & { form: UpdateProfileBodyRequest }
        output: ProfileDetailResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/': {
      $get: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          query: {
            include_related?: string
            limit?: unknown
            offset?: unknown
            order_by?: string
            pk?: unknown
            project_id__in?: unknown
            remote_url?: string
            state?: unknown
          }
        }
        output: RepositoryV3ListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; project_id: unknown } } & {
          json: RepositoryV3Request
        } & { form: RepositoryV3Request }
        output: RepositoryV3Enveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          query: { include_related?: string }
        }
        output: RepositoryV3Enveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } } & {
          json: RepositoryV3Request
        } & { form: RepositoryV3Request }
        output: RepositoryV3Enveloped
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown; project_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim-config/': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: DetailSCIMConfigResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & {
          json: CreateSCIMConfigurationRequestRequest
        } & { form: CreateSCIMConfigurationRequestRequest }
        output: DetailSCIMConfigResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim-config/tokens/': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: ListSCIMTokenResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & { json: CreateSCIMTokenRequestRequest } & {
          form: CreateSCIMTokenRequestRequest
        }
        output: DetailCreateSCIMTokenResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim-config/tokens/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: DetailSCIMTokenResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim/v2/Groups': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: ListGroupSCIMResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & { json: CreateOrReplaceGroupSCIMRequestRequest }
        output: DetailGroupSCIMResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id': {
      $get: {
        input: { param: { account_id: unknown; group_id: string } } & {
          query: { include_related?: string }
        }
        output: DetailGroupSCIMResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { account_id: unknown; group_id: string } } & {
          json: CreateOrReplaceGroupSCIMRequestRequest
        }
        output: DetailGroupSCIMResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { account_id: unknown; group_id: string } } & {
          json: PatchGroupSCIMRequestRequest
        }
        output: DetailGroupSCIMResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; group_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: DetailSCIMListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes/:resource_type': {
      $get: {
        input: { param: { account_id: unknown; resource_type: string } } & {
          query: { include_related?: string }
        }
        output: DetailSCIMResourceTypeResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim/v2/Schemas': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: DetailSCIMListResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim/v2/Schemas/:schema_uri': {
      $get: {
        input: { param: { account_id: unknown; schema_uri: string } } & {
          query: { include_related?: string }
        }
        output: DetailSCIMResourceTypeResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim/v2/ServiceProviderConfig': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim/v2/Users': {
      $get: {
        input: { param: { account_id: unknown } } & { query: { include_related?: string } }
        output: ListUserSCIMResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & { json: CreateUserSCIMRequestRequest }
        output: DetailUserSCIMResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id': {
      $get: {
        input: { param: { account_id: unknown; user_id: string } } & {
          query: { include_related?: string }
        }
        output: DetailUserSCIMResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { account_id: unknown; user_id: string } } & {
          json: ReplaceUserSCIMRequestRequest
        }
        output: DetailUserSCIMResponse
        outputFormat: 'json'
        status: 200
      }
      $patch: {
        input: { param: { account_id: unknown; user_id: string } } & {
          json: UpdateUserSCIMRequestRequest
        }
        output: DetailUserSCIMResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; user_id: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/semantic-layer-credentials/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            include_related?: string
            order_by?: string
            pk?: unknown
            project_id?: unknown
            state?: unknown
          }
        }
        output: SemanticLayerCredentialsListEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/service-tokens/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: { include_related?: string; limit?: unknown; offset?: unknown }
        }
        output: ListServiceTokenResponse
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown } } & {
          query: { limit?: unknown; offset?: unknown }
        } & { json: CreateServiceTokenRequestRequest } & { form: CreateServiceTokenRequestRequest }
        output: DetailCreateServiceTokenResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/service-tokens/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: DetailServiceTokenResponse
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { account_id: unknown; id: unknown } } & {
          json: UpdateServiceTokenRequestRequest
        } & { form: UpdateServiceTokenRequestRequest }
        output: DetailServiceTokenResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/service-tokens/:service_token_id/permissions/': {
      $get: {
        input: { param: { account_id: unknown; service_token_id: unknown } } & {
          query: { include_related?: string }
        }
        output: ServiceTokenPermissionListEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/users/': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: {
            group_id?: unknown
            include_related?: string
            license_type?: 'analyst' | 'developer' | 'it' | 'read_only'
            limit?: unknown
            offset?: unknown
            omit_permissions?: '0' | '1'
            order_by?:
              | '-created_at'
              | '-date_joined'
              | '-email'
              | '-email_verified'
              | '-first_name'
              | '-id'
              | '-last_login'
              | '-last_name'
              | '-license_type'
              | '-pk'
              | '-scim_managed'
              | '-updated_at'
              | '-username'
              | 'created_at'
              | 'date_joined'
              | 'email'
              | 'email_verified'
              | 'first_name'
              | 'id'
              | 'last_login'
              | 'last_name'
              | 'license_type'
              | 'pk'
              | 'scim_managed'
              | 'updated_at'
              | 'username'
            pk?: unknown
            pk__in?: string
            search?: string
          }
        }
        output: UserListEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/users/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown } } & {
          query: { include_related?: string }
        }
        output: DetailAccountUserResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/': {
      $get: {
        input: { param: { account_id: unknown; user_id: unknown } } & {
          query: { include_related?: string }
        }
        output: ServiceTokenListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; user_id: unknown } } & {
          json: CreateAccountScopedPATBodyRequest
        } & { form: CreateAccountScopedPATBodyRequest }
        output: DetailCreateAccountScopedPATResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/': {
      $get: {
        input: { param: { account_id: unknown; id: unknown; user_id: unknown } } & {
          query: { include_related?: string }
        }
        output: AccountScopedPATResponseEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { account_id: unknown; id: unknown; user_id: unknown } } & {
          json: AccountScopedPATRotateRequestRequest
        } & { form: AccountScopedPATRotateRequestRequest }
        output: DetailCreateAccountScopedPATResponse
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { account_id: unknown; id: unknown; user_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/api/v3/accounts/:account_id/webhooks/event/:event_id': {
      $get:
        | {
            input: { param: { account_id: unknown; event_id: string } } & {
              query: { include_related?: string }
            }
            output: EventResponseEnvelope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; event_id: string } } & {
              query: { include_related?: string }
            }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v3/accounts/:account_id/webhooks/event/:event_id/receipts': {
      $get:
        | {
            input: { param: { account_id: unknown; event_id: string } } & {
              query: { include_related?: string }
            }
            output: ListWebhooksReceiptsResponseEnvelope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; event_id: string } } & {
              query: { include_related?: string }
            }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v3/accounts/:account_id/webhooks/receipt/:receipt_id': {
      $get:
        | {
            input: { param: { account_id: unknown; receipt_id: string } } & {
              query: { include_related?: string }
            }
            output: GetWebhooksReceiptResponseEnvelope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; receipt_id: string } } & {
              query: { include_related?: string }
            }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id': {
      $get:
        | {
            input: { param: { account_id: unknown; subscription_id: string } } & {
              query: { include_related?: string }
            }
            output: SubscriptionResponseEnvelope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; subscription_id: string } } & {
              query: { include_related?: string }
            }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { account_id: unknown; subscription_id: string } } & {
              json: SubscriptionRequest
            } & { form: SubscriptionRequest }
            output: UpdateSubscriptionResponseEnvelope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; subscription_id: string } } & {
              json: SubscriptionRequest
            } & { form: SubscriptionRequest }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { account_id: unknown; subscription_id: string } }
            output: DeleteSubscriptionResponseEnvelope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; subscription_id: string } }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/event/:event_id/receipt': {
      $get:
        | {
            input: { param: { account_id: unknown; event_id: string; subscription_id: string } } & {
              query: { include_related?: string }
            }
            output: ListWebhooksReceiptsResponseEnvelope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; event_id: string; subscription_id: string } } & {
              query: { include_related?: string }
            }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/events': {
      $get:
        | {
            input: { param: { account_id: unknown; subscription_id: string } } & {
              query: { include_related?: string }
            }
            output: PaginatedWebhooksEvents
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; subscription_id: string } } & {
              query: { include_related?: string }
            }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/test': {
      $get:
        | {
            input: { param: { account_id: unknown; subscription_id: string } } & {
              query: { include_related?: string }
            }
            output: TestSubscriptionResponseEnvelope
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { account_id: unknown; subscription_id: string } } & {
              query: { include_related?: string }
            }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v3/accounts/:account_id/webhooks/subscriptions': {
      $get: {
        input: { param: { account_id: unknown } } & {
          query: { include_related?: string; limit?: unknown; offset?: unknown }
        }
        output: PaginatedWebhooksSubscriptions
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { account_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown }
            } & { json: SubscriptionRequest } & { form: SubscriptionRequest }
            output: CreateSubscriptionResponseEnvelope
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { account_id: unknown } } & {
              query: { limit?: unknown; offset?: unknown }
            } & { json: SubscriptionRequest } & { form: SubscriptionRequest }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/api/v3/adapter-schema/': {
      $get: {
        input: {
          query: {
            adapter_version:
              | 'apache_spark_v0'
              | 'athena_v0'
              | 'bigquery_v0'
              | 'bigquery_v1'
              | 'clickhouse_v0'
              | 'databricks_spark_v0'
              | 'databricks_v0'
              | 'fabric_v0'
              | 'postgres_v0'
              | 'redshift_v0'
              | 'salesforce_v0'
              | 'snowflake_v0'
              | 'synapse_v0'
              | 'teradata_v0'
              | 'trino_v0'
            include_related?: string
          }
        }
        output: AdapterSchemaResponseEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/users/:user_id/credentials/': {
      $get: {
        input: { param: { user_id: unknown } } & { query: { include_related?: string } }
        output: UserCredentialsListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { user_id: unknown } } & { json: UserCredentialsRequest } & {
          form: UserCredentialsRequest
        }
        output: UserCredentialsEnveloped
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/v3/users/:user_id/credentials/:id/': {
      $get: {
        input: { param: { id: unknown; user_id: unknown } } & {
          query: { include_related?: string }
        }
        output: UserCredentialsListEnveloped
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { id: unknown; user_id: unknown } } & { json: UserCredentialsRequest } & {
          form: UserCredentialsRequest
        }
        output: UserCredentialsEnveloped
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: { param: { id: unknown; user_id: unknown } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  },
  '/'
>
export default routes
