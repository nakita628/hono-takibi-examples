type ApiResponse = { message?: string; error?: string }
type DirEntry = { name?: string; size?: bigint; mode?: number; last_modified?: string }
type Token = { access_token?: string; expires_at?: string }
type VersionInfo = {
  version?: string
  build_date?: string
  commit_hash?: string
  features?: string[]
}
type PwdChange = { current_password?: string; new_password?: string }
type AdminProfile = { email?: string; description?: string; allow_api_key_auth?: boolean }
type Secret = {
  status?:
    | 'Plain'
    | 'AES-256-GCM'
    | 'Secretbox'
    | 'GCP'
    | 'AWS'
    | 'VaultTransit'
    | 'AzureKeyVault'
    | 'Redacted'
  payload?: string
  key?: string
  additional_data?: string
  mode?: number
}
type RecoveryCode = { secret?: Secret; used?: boolean }
type TOTPHMacAlgo = 'sha1' | 'sha256' | 'sha512'
type TOTPConfig = { name?: string; issuer?: string; algo?: TOTPHMacAlgo }
type BaseTOTPConfig = { enabled?: boolean; config_name?: string; secret?: Secret }
type AdminTOTPConfig = BaseTOTPConfig
type Transfer = {
  operation_type?: 'upload' | 'download'
  path?: string
  start_time?: bigint
  size?: bigint
}
type ConnectionStatus = {
  username?: string
  connection_id?: string
  client_version?: string
  remote_address?: string
  connection_time?: bigint
  command?: string
  last_activity?: bigint
  protocol?: 'SFTP' | 'SCP' | 'SSH' | 'FTP' | 'DAV'
  active_transfers?: Transfer[]
  node?: string
}
type IPListType = 1 | 2 | 3
type IPListMode = 1 | 2
type IPListEntry = {
  ipornet?: string
  description?: string
  type?: IPListType
  mode?: IPListMode
  protocols?: number
  created_at?: bigint
  updated_at?: bigint
}
type DefenderEntry = { id?: string; ip?: string; score?: number; ban_time?: string }
type FolderRetention = { path?: string; retention?: number; delete_empty_dirs?: boolean }
type RetentionCheck = { username?: string; folders?: FolderRetention[]; start_time?: bigint }
type QuotaScan = { username?: string; start_time?: bigint }
type QuotaUsage = { used_quota_size?: bigint; used_quota_files?: number }
type TransferQuotaUsage = {
  used_upload_data_transfer?: bigint
  used_download_data_transfer?: bigint
}
type FolderQuotaScan = { name?: string; start_time?: bigint }
type FsProviders = 0 | 1 | 2 | 3 | 4 | 5 | 6
type OSFsConfig = { read_buffer_size?: number; write_buffer_size?: number }
type S3Config = {
  bucket?: string
  region?: string
  access_key?: string
  access_secret?: Secret
  sse_customer_key?: Secret
  role_arn?: string
  session_token?: string
  endpoint?: string
  storage_class?: string
  acl?: string
  upload_part_size?: number
  upload_concurrency?: number
  upload_part_max_time?: number
  download_part_size?: number
  download_concurrency?: number
  download_part_max_time?: number
  force_path_style?: boolean
  key_prefix?: string
}
type GCSConfig = {
  bucket?: string
  credentials?: Secret
  automatic_credentials?: 0 | 1
  storage_class?: string
  acl?: string
  key_prefix?: string
  upload_part_size?: number
  upload_part_max_time?: number
}
type AzureBlobFsConfig = {
  container?: string
  account_name?: string
  account_key?: Secret
  sas_url?: Secret
  endpoint?: string
  upload_part_size?: number
  upload_concurrency?: number
  download_part_size?: number
  download_concurrency?: number
  access_tier?: '' | 'Archive' | 'Hot' | 'Cool'
  key_prefix?: string
  use_emulator?: boolean
}
type CryptFsConfig = { passphrase?: Secret; read_buffer_size?: number; write_buffer_size?: number }
type SFTPFsConfig = {
  endpoint?: string
  username?: string
  password?: Secret
  private_key?: Secret
  key_passphrase?: Secret
  fingerprints?: string[]
  prefix?: string
  disable_concurrent_reads?: boolean
  buffer_size?: number
  equality_check_mode?: 0 | 1
}
type HTTPFsConfig = {
  endpoint?: string
  username?: string
  password?: Secret
  api_key?: Secret
  skip_tls_verify?: boolean
  equality_check_mode?: 0 | 1
}
type FilesystemConfig = {
  provider?: FsProviders
  osconfig?: OSFsConfig
  s3config?: S3Config
  gcsconfig?: GCSConfig
  azblobconfig?: AzureBlobFsConfig
  cryptconfig?: CryptFsConfig
  sftpconfig?: SFTPFsConfig
  httpconfig?: HTTPFsConfig
}
type BaseVirtualFolder = {
  id?: number
  name?: string
  mapped_path?: string
  description?: string
  used_quota_size?: bigint
  used_quota_files?: number
  last_quota_update?: bigint
  users?: string[]
  filesystem?: FilesystemConfig
}
type Permission =
  | '*'
  | 'list'
  | 'download'
  | 'upload'
  | 'overwrite'
  | 'delete'
  | 'delete_files'
  | 'delete_dirs'
  | 'rename'
  | 'rename_files'
  | 'rename_dirs'
  | 'create_dirs'
  | 'create_symlinks'
  | 'chmod'
  | 'chown'
  | 'chtimes'
  | 'copy'
type LoginMethods =
  | 'publickey'
  | 'password'
  | 'password-over-SSH'
  | 'keyboard-interactive'
  | 'publickey+password'
  | 'publickey+keyboard-interactive'
  | 'TLSCertificate'
  | 'TLSCertificate+password'
type SupportedProtocols = 'SSH' | 'FTP' | 'DAV' | 'HTTP'
type PatternsFilter = {
  path?: string
  allowed_patterns?: string[]
  denied_patterns?: string[]
  deny_policy?: 0 | 1
}
type HooksFilter = {
  external_auth_disabled?: boolean
  pre_login_disabled?: boolean
  check_password_disabled?: boolean
}
type WebClientOptions =
  | 'publickey-change-disabled'
  | 'tls-cert-change-disabled'
  | 'write-disabled'
  | 'mfa-disabled'
  | 'password-change-disabled'
  | 'api-key-auth-change-disabled'
  | 'info-change-disabled'
  | 'shares-disabled'
  | 'password-reset-disabled'
  | 'shares-without-password-disabled'
type UserType = '' | 'LDAPUser' | 'OSUser'
type BandwidthLimit = { sources?: string[]; upload_bandwidth?: number; download_bandwidth?: number }
type MFAProtocols = 'SSH' | 'FTP' | 'HTTP'
type TimePeriod = { day_of_week?: 0 | 1 | 2 | 3 | 4 | 5 | 6; from?: string; to?: string }
type BaseUserFilters = {
  allowed_ip?: string[]
  denied_ip?: string[]
  denied_login_methods?: LoginMethods[]
  denied_protocols?: SupportedProtocols[]
  file_patterns?: PatternsFilter[]
  max_upload_file_size?: bigint
  tls_username?: string
  hooks?: HooksFilter
  disable_fs_checks?: boolean
  web_client?: WebClientOptions[]
  allow_api_key_auth?: boolean
  user_type?: UserType
  bandwidth_limits?: BandwidthLimit[]
  external_auth_cache_time?: number
  start_directory?: string
  two_factor_protocols?: MFAProtocols[]
  ftp_security?: 0 | 1
  is_anonymous?: boolean
  default_shares_expiration?: number
  max_shares_expiration?: number
  password_expiration?: number
  password_strength?: number
  access_time?: TimePeriod[]
}
type GroupUserSettings = {
  home_dir?: string
  max_sessions?: number
  quota_size?: bigint
  quota_files?: number
  permissions?: { [key: string]: Permission[] }
  upload_bandwidth?: number
  download_bandwidth?: number
  upload_data_transfer?: number
  download_data_transfer?: number
  total_data_transfer?: number
  expires_in?: number
  filters?: BaseUserFilters
  filesystem?: FilesystemConfig
}
type VirtualFolder = BaseVirtualFolder & {
  virtual_path: string
  quota_size?: bigint
  quota_files?: number
  subpath?: string
}
type Group = {
  id?: number
  name?: string
  description?: string
  created_at?: bigint
  updated_at?: bigint
  user_settings?: GroupUserSettings
  virtual_folders?: VirtualFolder[]
  users?: string[]
  admins?: string[]
}
type Role = {
  id?: number
  name?: string
  description?: string
  created_at?: bigint
  updated_at?: bigint
  users?: string[]
  admins?: string[]
}
type EventActionTypes = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 11 | 12 | 13 | 14 | 15
type KeyValue = { key?: string; value?: string }
type HTTPPart = { name?: string; headers?: KeyValue[]; filepath?: string; body?: string }
type EventActionHTTPConfig = {
  endpoint?: string
  username?: string
  password?: Secret
  headers?: KeyValue[]
  timeout?: number
  skip_tls_verify?: boolean
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  query_parameters?: KeyValue[]
  body?: string
  parts?: HTTPPart[]
}
type EventActionCommandConfig = {
  cmd?: string
  args?: string[]
  timeout?: number
  env_vars?: KeyValue[]
}
type EventActionEmailConfig = {
  recipients?: string[]
  bcc?: string[]
  subject?: string
  body?: string
  content_type?: 0 | 1
  attachments?: string[]
}
type EventActionDataRetentionConfig = { folders?: FolderRetention[] }
type FilesystemActionTypes = 1 | 2 | 3 | 4 | 5 | 6
type RenameConfig = KeyValue & { update_modtime?: boolean }
type EventActionFsCompress = { name?: string; paths?: string[] }
type EventActionFilesystemConfig = {
  type?: FilesystemActionTypes
  renames?: RenameConfig[]
  mkdirs?: string[]
  deletes?: string[]
  exist?: string[]
  copy?: KeyValue[]
  compress?: EventActionFsCompress
}
type EventActionPasswordExpiration = { threshold?: number }
type EventActionUserInactivity = { disable_threshold?: number; delete_threshold?: number }
type EventActionIDPAccountCheck = { mode?: 0 | 1; template_user?: string; template_admin?: string }
type BaseEventActionOptions = {
  http_config?: EventActionHTTPConfig
  cmd_config?: EventActionCommandConfig
  email_config?: EventActionEmailConfig
  retention_config?: EventActionDataRetentionConfig
  fs_config?: EventActionFilesystemConfig
  pwd_expiration_config?: EventActionPasswordExpiration
  user_inactivity_config?: EventActionUserInactivity
  idp_config?: EventActionIDPAccountCheck
}
type BaseEventAction = {
  id?: number
  name?: string
  description?: string
  type?: EventActionTypes
  options?: BaseEventActionOptions
  rules?: string[]
}
type EventTriggerTypes = 1 | 2 | 3 | 4 | 5 | 6 | 7
type Schedule = { hour?: string; day_of_week?: string; day_of_month?: string; month?: string }
type ConditionPattern = { pattern?: string; inverse_match?: boolean }
type ConditionOptions = {
  names?: ConditionPattern[]
  group_names?: ConditionPattern[]
  role_names?: ConditionPattern[]
  fs_paths?: ConditionPattern[]
  protocols?: ('SFTP' | 'SCP' | 'SSH' | 'FTP' | 'DAV' | 'HTTP' | 'HTTPShare' | 'OIDC')[]
  provider_objects?: (
    | 'user'
    | 'group'
    | 'admin'
    | 'api_key'
    | 'share'
    | 'event_action'
    | 'event_rule'
  )[]
  min_size?: bigint
  max_size?: bigint
  event_statuses?: (1 | 2 | 3)[]
  concurrent_execution?: boolean
}
type EventConditions = {
  fs_events?: (
    | 'upload'
    | 'download'
    | 'delete'
    | 'rename'
    | 'mkdir'
    | 'rmdir'
    | 'copy'
    | 'ssh_cmd'
    | 'pre-upload'
    | 'pre-download'
    | 'pre-delete'
    | 'first-upload'
    | 'first-download'
  )[]
  provider_events?: ('add' | 'update' | 'delete')[]
  schedules?: Schedule[]
  idp_login_event?: 0 | 1 | 2
  options?: ConditionOptions
}
type BaseEventRule = {
  id?: number
  name?: string
  status?: 0 | 1
  description?: string
  created_at?: bigint
  updated_at?: bigint
  trigger?: EventTriggerTypes
  conditions?: EventConditions
}
type EventActionOptions = {
  is_failure_action?: boolean
  stop_on_failure?: boolean
  execute_sync?: boolean
}
type EventAction = BaseEventAction & { order?: number; relation_options?: EventActionOptions }
type EventRule = BaseEventRule & { actions?: EventAction[] }
type EventActionMinimal = { name?: string; order?: number; relation_options?: EventActionOptions }
type EventRuleMinimal = BaseEventRule & { actions?: EventActionMinimal[] }
type FsEventAction =
  | 'download'
  | 'upload'
  | 'first-upload'
  | 'first-download'
  | 'delete'
  | 'rename'
  | 'mkdir'
  | 'rmdir'
  | 'ssh_cmd'
type FsEventStatus = 1 | 2 | 3
type EventProtocols =
  | 'SSH'
  | 'SFTP'
  | 'SCP'
  | 'FTP'
  | 'DAV'
  | 'HTTP'
  | 'HTTPShare'
  | 'DataRetention'
  | 'EventAction'
  | 'OIDC'
type FsEvent = {
  id?: string
  timestamp?: bigint
  action?: FsEventAction
  username?: string
  fs_path?: string
  fs_target_path?: string
  virtual_path?: string
  virtual_target_path?: string
  ssh_cmd?: string
  file_size?: bigint
  elapsed?: bigint
  status?: FsEventStatus
  protocol?: EventProtocols
  ip?: string
  session_id?: string
  fs_provider?: FsProviders
  bucket?: string
  endpoint?: string
  open_flags?: string
  role?: string
  instance_id?: string
}
type ProviderEventAction = 'add' | 'update' | 'delete'
type ProviderEventObjectType =
  | 'user'
  | 'folder'
  | 'group'
  | 'admin'
  | 'api_key'
  | 'share'
  | 'event_action'
  | 'event_rule'
  | 'role'
type ProviderEvent = {
  id?: string
  timestamp?: bigint
  action?: ProviderEventAction
  username?: string
  ip?: string
  object_type?: ProviderEventObjectType
  object_name?: string
  object_data?: string
  role?: string
  instance_id?: string
}
type LogEventType = 1 | 2 | 3 | 4 | 5
type LogEvent = {
  id?: string
  timestamp?: bigint
  event?: LogEventType
  protocol?: EventProtocols
  username?: string
  ip?: string
  message?: string
  role?: string
  instance_id?: string
}
type APIKeyScope = 1 | 2
type APIKey = {
  id?: string
  name?: string
  key?: string
  scope?: APIKeyScope
  created_at?: bigint
  updated_at?: bigint
  last_use_at?: bigint
  expires_at?: bigint
  description?: string
  user?: string
  admin?: string
}
type AdminPermissions =
  | '*'
  | 'add_users'
  | 'edit_users'
  | 'del_users'
  | 'view_users'
  | 'view_conns'
  | 'close_conns'
  | 'view_status'
  | 'manage_folders'
  | 'manage_groups'
  | 'quota_scans'
  | 'manage_defender'
  | 'view_defender'
  | 'view_events'
  | 'disable_mfa'
type AdminPreferences = { hide_user_page_sections?: number; default_users_expiration?: number }
type AdminFilters = {
  allow_list?: string[]
  allow_api_key_auth?: boolean
  require_two_factor?: boolean
  require_password_change?: boolean
  totp_config?: AdminTOTPConfig
  recovery_codes?: RecoveryCode[]
  preferences?: AdminPreferences
}
type AdminGroupMappingOptions = { add_to_users_as?: 0 | 1 | 2 }
type AdminGroupMapping = { name?: string; options?: AdminGroupMappingOptions }
type Admin = {
  id?: number
  status?: 0 | 1
  username?: string
  description?: string
  password?: string
  email?: string
  permissions?: AdminPermissions[]
  filters?: AdminFilters
  additional_info?: string
  groups?: AdminGroupMapping[]
  created_at?: bigint
  updated_at?: bigint
  last_login?: bigint
  role?: string
}
type UserTOTPConfig = BaseTOTPConfig & { protocols?: MFAProtocols[] }
type UserFilters = BaseUserFilters & {
  require_password_change?: boolean
  totp_config?: UserTOTPConfig
  recovery_codes?: RecoveryCode[]
  tls_certs?: string[]
  additional_emails?: string[]
}
type GroupMapping = { name?: string; type?: 1 | 2 | 3 }
type User = {
  id?: number
  status?: 0 | 1
  username?: string
  email?: string
  description?: string
  expiration_date?: bigint
  password?: string
  public_keys?: string[]
  has_password?: boolean
  home_dir?: string
  virtual_folders?: VirtualFolder[]
  uid?: number
  gid?: number
  max_sessions?: number
  quota_size?: bigint
  quota_files?: number
  permissions?: { [key: string]: Permission[] }
  used_quota_size?: bigint
  used_quota_files?: number
  last_quota_update?: bigint
  upload_bandwidth?: number
  download_bandwidth?: number
  upload_data_transfer?: number
  download_data_transfer?: number
  total_data_transfer?: number
  used_upload_data_transfer?: number
  used_download_data_transfer?: number
  created_at?: bigint
  updated_at?: bigint
  last_login?: bigint
  first_download?: bigint
  first_upload?: bigint
  last_password_change?: bigint
  filters?: UserFilters
  filesystem?: FilesystemConfig
  additional_info?: string
  groups?: GroupMapping[]
  oidc_custom_fields?: { [key: string]: unknown }
  role?: string
}
type SSHBinding = { address?: string; port?: number; apply_proxy_config?: boolean }
type SSHHostKey = { path?: string; fingerprint?: string; algorithms?: string[] }
type SSHAuthentications =
  | 'publickey'
  | 'password'
  | 'keyboard-interactive'
  | 'publickey+password'
  | 'publickey+keyboard-interactive'
type SSHServiceStatus = {
  is_active?: boolean
  bindings?: SSHBinding[] | null
  host_keys?: SSHHostKey[] | null
  ssh_commands?: string[]
  authentications?: SSHAuthentications[]
  public_key_algorithms?: string[]
  macs?: string[]
  kex_algorithms?: string[]
  ciphers?: string[]
}
type TLSVersions = 12 | 13
type PassiveIPOverride = { networks?: string[]; ip?: string }
type FTPDBinding = {
  address?: string
  port?: number
  apply_proxy_config?: boolean
  tls_mode?: 0 | 1 | 2
  min_tls_version?: TLSVersions
  force_passive_ip?: string
  passive_ip_overrides?: PassiveIPOverride[]
  client_auth_type?: number
  tls_cipher_suites?: string[]
  passive_connections_security?: 0 | 1
  active_connections_security?: 0 | 1
  ignore_ascii_transfer_type?: 0 | 1
  debug?: boolean
}
type FTPPassivePortRange = { start?: number; end?: number }
type FTPServiceStatus = {
  is_active?: boolean
  bindings?: FTPDBinding[] | null
  passive_port_range?: FTPPassivePortRange
}
type WebDAVBinding = {
  address?: string
  port?: number
  enable_https?: boolean
  min_tls_version?: TLSVersions
  client_auth_type?: number
  tls_cipher_suites?: string[]
  prefix?: string
  proxy_allowed?: string[]
}
type WebDAVServiceStatus = { is_active?: boolean; bindings?: WebDAVBinding[] | null }
type DataProviderStatus = { is_active?: boolean; driver?: string; error?: string }
type MFAStatus = { is_active?: boolean; totp_configs?: TOTPConfig[] }
type ServicesStatus = {
  ssh?: SSHServiceStatus
  ftp?: FTPServiceStatus
  webdav?: WebDAVServiceStatus
  data_provider?: DataProviderStatus
  defender?: { is_active?: boolean }
  mfa?: MFAStatus
  allow_list?: { is_active?: boolean }
  rate_limiters?: { is_active?: boolean; protocols?: string[] }
}
type ShareScope = 1 | 2
type Share = {
  id?: string
  name?: string
  description?: string
  scope?: ShareScope
  paths?: string[]
  username?: string
  created_at?: bigint
  updated_at?: bigint
  last_use_at?: bigint
  expires_at?: bigint
  password?: string
  max_tokens?: number
  used_tokens?: number
  allow_from?: string[]
}
type BackupData = {
  users?: User[]
  folders?: BaseVirtualFolder[]
  groups?: Group[]
  admins?: Admin[]
  api_keys?: APIKey[]
  shares?: Share[]
  event_actions?: EventAction[]
  event_rules?: EventRule[]
  roles?: Role[]
  version?: number
}
type UserProfile = {
  email?: string
  description?: string
  allow_api_key_auth?: boolean
  public_keys?: string[]
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  { '/healthz': { $get: { input: {}; output: string; outputFormat: 'text'; status: 200 } } } & {
    '/shares/:id': {
      $get:
        | {
            input: { param: { id: string } } & { query: { compress?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { compress?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { compress?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { compress?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { compress?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { query: { compress?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { id: string } } & { form: { filenames?: File[] } }
            output: ApiResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: string } } & { form: { filenames?: File[] } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { form: { filenames?: File[] } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { form: { filenames?: File[] } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { form: { filenames?: File[] } }
            output: ApiResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { param: { id: string } } & { form: { filenames?: File[] } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { form: { filenames?: File[] } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shares/:id/files': {
      $get:
        | {
            input: { param: { id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 206
          }
        | {
            input: { param: { id: string } } & { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shares/:id/dirs': {
      $get:
        | {
            input: { param: { id: string } } & { query: { path?: string } }
            output: DirEntry[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { path?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { path?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { path?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { path?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { query: { path?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/shares/:id/:fileName': {
      $post:
        | {
            input: { param: { id: string; fileName: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: string; fileName: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string; fileName: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; fileName: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string; fileName: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { param: { id: string; fileName: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string; fileName: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/token': {
      $get:
        | {
            input: { header: { 'X-SFTPGO-OTP'?: string } }
            output: Token
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-SFTPGO-OTP'?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-SFTPGO-OTP'?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-SFTPGO-OTP'?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-SFTPGO-OTP'?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/logout': {
      $get:
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/token': {
      $get:
        | {
            input: { header: { 'X-SFTPGO-OTP'?: string } }
            output: Token
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-SFTPGO-OTP'?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-SFTPGO-OTP'?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-SFTPGO-OTP'?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-SFTPGO-OTP'?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/logout': {
      $get:
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/version': {
      $get:
        | { input: {}; output: VersionInfo; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/admin/changepwd': {
      $put:
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 409 }
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/admin/profile': {
      $get:
        | { input: {}; output: AdminProfile; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
      $put:
        | { input: { json: AdminProfile }; output: ApiResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: AdminProfile }; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: AdminProfile }; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: AdminProfile }; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: AdminProfile }; output: ApiResponse; outputFormat: 'json'; status: 409 }
        | { input: { json: AdminProfile }; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: { json: AdminProfile }; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/admin/2fa/recoverycodes': {
      $get:
        | { input: {}; output: RecoveryCode[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
      $post:
        | { input: {}; output: string[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 409 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/admin/totp/configs': {
      $get:
        | { input: {}; output: TOTPConfig[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/admin/totp/generate': {
      $post:
        | {
            input: { json: { config_name?: string } }
            output: {
              config_name?: string
              issuer?: string
              secret?: string
              url?: string
              qr_code?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { config_name?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { config_name?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { config_name?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { config_name?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: { config_name?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/totp/validate': {
      $post:
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/totp/save': {
      $post:
        | {
            input: { json: AdminTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AdminTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AdminTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AdminTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: AdminTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: AdminTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: AdminTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/connections': {
      $get:
        | { input: {}; output: ConnectionStatus[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/connections/:connectionID': {
      $delete:
        | {
            input: { param: { connectionID: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectionID: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { connectionID: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { connectionID: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { connectionID: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { connectionID: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/iplists/:type': {
      $get:
        | {
            input: { param: { type: unknown } } & {
              query: { filter?: string; from?: string; limit?: unknown; order?: 'ASC' | 'DESC' }
            }
            output: IPListEntry[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: unknown } } & {
              query: { filter?: string; from?: string; limit?: unknown; order?: 'ASC' | 'DESC' }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { type: unknown } } & {
              query: { filter?: string; from?: string; limit?: unknown; order?: 'ASC' | 'DESC' }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { type: unknown } } & {
              query: { filter?: string; from?: string; limit?: unknown; order?: 'ASC' | 'DESC' }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { type: unknown } } & {
              query: { filter?: string; from?: string; limit?: unknown; order?: 'ASC' | 'DESC' }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { type: unknown } } & {
              query: { filter?: string; from?: string; limit?: unknown; order?: 'ASC' | 'DESC' }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { type: unknown } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { type: unknown } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { type: unknown } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { type: unknown } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { type: unknown } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { type: unknown } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/iplists/:type/:ipornet': {
      $get:
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: IPListEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { type: unknown; ipornet: string } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: unknown; ipornet: string } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { type: unknown; ipornet: string } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { type: unknown; ipornet: string } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { type: unknown; ipornet: string } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { type: unknown; ipornet: string } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { type: unknown; ipornet: string } } & { json: IPListEntry }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { type: unknown; ipornet: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/defender/hosts': {
      $get:
        | { input: {}; output: DefenderEntry[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/defender/hosts/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: DefenderEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/retention/users/checks': {
      $get:
        | { input: {}; output: RetentionCheck[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/quotas/users/scans': {
      $get:
        | { input: {}; output: QuotaScan[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/quotas/users/:username/scan': {
      $post:
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/quotas/users/:username/usage': {
      $put:
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/quotas/users/:username/transfer-usage': {
      $put:
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: TransferQuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: TransferQuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: TransferQuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: TransferQuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: TransferQuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: TransferQuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: TransferQuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: TransferQuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/quotas/folders/scans': {
      $get:
        | { input: {}; output: FolderQuotaScan[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/quotas/folders/:name/scan': {
      $post:
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/quotas/folders/:name/usage': {
      $put:
        | {
            input: { param: { name: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { name: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & { query: { mode?: 'add' | 'reset' } } & {
              json: QuotaUsage
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: BaseVirtualFolder[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseVirtualFolder }
            output: BaseVirtualFolder
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/folders/:name': {
      $get:
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: BaseVirtualFolder
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & { json: BaseVirtualFolder }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/groups': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: Group[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { confidential_data?: unknown } } & { json: Group }
            output: Group
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/groups/:name': {
      $get:
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: Group
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & { json: Group }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/roles': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: Role[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | { input: { json: Role }; output: Role; outputFormat: 'json'; status: 201 }
        | { input: { json: Role }; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: Role }; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: Role }; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: Role }; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: { json: Role }; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/roles/:name': {
      $get:
        | { input: { param: { name: string } }; output: Role; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & { json: Role }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: Role }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { json: Role }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { json: Role }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { json: Role }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { json: Role }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & { json: Role }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/eventactions': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: BaseEventAction[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseEventAction }
            output: BaseEventAction
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/eventactions/:name': {
      $get:
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: BaseEventAction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & { json: BaseEventAction }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/eventrules': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: EventRule[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { confidential_data?: unknown } } & { json: EventRuleMinimal }
            output: EventRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/eventrules/:name': {
      $get:
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: EventRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { name: string } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } } & { json: EventRuleMinimal }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/eventrules/run/:name': {
      $post:
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { name: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/events/fs': {
      $get:
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                ssh_cmd?: string
                fs_provider?: unknown
                bucket?: string
                endpoint?: string
                protocols?: unknown
                statuses?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: FsEvent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                ssh_cmd?: string
                fs_provider?: unknown
                bucket?: string
                endpoint?: string
                protocols?: unknown
                statuses?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                ssh_cmd?: string
                fs_provider?: unknown
                bucket?: string
                endpoint?: string
                protocols?: unknown
                statuses?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                ssh_cmd?: string
                fs_provider?: unknown
                bucket?: string
                endpoint?: string
                protocols?: unknown
                statuses?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                ssh_cmd?: string
                fs_provider?: unknown
                bucket?: string
                endpoint?: string
                protocols?: unknown
                statuses?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                ssh_cmd?: string
                fs_provider?: unknown
                bucket?: string
                endpoint?: string
                protocols?: unknown
                statuses?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                ssh_cmd?: string
                fs_provider?: unknown
                bucket?: string
                endpoint?: string
                protocols?: unknown
                statuses?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/events/provider': {
      $get:
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                object_name?: string
                object_types?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                omit_object_data?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ProviderEvent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                object_name?: string
                object_types?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                omit_object_data?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                object_name?: string
                object_types?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                omit_object_data?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                object_name?: string
                object_types?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                omit_object_data?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                object_name?: string
                object_types?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                omit_object_data?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                object_name?: string
                object_types?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                omit_object_data?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                actions?: unknown
                username?: string
                ip?: string
                object_name?: string
                object_types?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                omit_object_data?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/events/logs': {
      $get:
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                events?: unknown
                username?: string
                ip?: string
                protocols?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: LogEvent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                events?: unknown
                username?: string
                ip?: string
                protocols?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                events?: unknown
                username?: string
                ip?: string
                protocols?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                events?: unknown
                username?: string
                ip?: string
                protocols?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                events?: unknown
                username?: string
                ip?: string
                protocols?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                events?: unknown
                username?: string
                ip?: string
                protocols?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                start_timestamp?: unknown
                end_timestamp?: unknown
                events?: unknown
                username?: string
                ip?: string
                protocols?: unknown
                instance_ids?: unknown
                from_id?: string
                role?: string
                csv_export?: string
                limit?: unknown
                order?: 'ASC' | 'DESC'
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/apikeys': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: APIKey[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { json: APIKey }
            output: { mesage?: string; key?: string }
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: APIKey }; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: APIKey }; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: APIKey }; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: APIKey }; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: { json: APIKey }; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/apikeys/:id': {
      $get:
        | { input: { param: { id: string } }; output: APIKey; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { id: string } } & { json: APIKey }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: APIKey }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: APIKey }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: APIKey }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: APIKey }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { json: APIKey }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { json: APIKey }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admins': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: Admin[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | { input: { json: Admin }; output: Admin; outputFormat: 'json'; status: 201 }
        | { input: { json: Admin }; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: Admin }; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: Admin }; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: Admin }; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: { json: Admin }; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/admins/:username': {
      $get:
        | {
            input: { param: { username: string } }
            output: Admin
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { username: string } } & { json: Admin }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { json: Admin }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } } & { json: Admin }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } } & { json: Admin }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } } & { json: Admin }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & { json: Admin }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } } & { json: Admin }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admins/:username/2fa/disable': {
      $put:
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admins/:username/forgot-password': {
      $post:
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admins/:username/reset-password': {
      $post:
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { confidential_data?: unknown } } & { json: User }
            output: User
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: User }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: User }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: User }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: User }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { confidential_data?: unknown } } & { json: User }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username': {
      $get:
        | {
            input: { param: { username: string } } & { query: { confidential_data?: unknown } }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } } & { query: { confidential_data?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { username: string } } & { query: { disconnect?: unknown } } & {
              json: User
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { disconnect?: unknown } } & {
              json: User
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } } & { query: { disconnect?: unknown } } & {
              json: User
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } } & { query: { disconnect?: unknown } } & {
              json: User
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } } & { query: { disconnect?: unknown } } & {
              json: User
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & { query: { disconnect?: unknown } } & {
              json: User
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } } & { query: { disconnect?: unknown } } & {
              json: User
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/2fa/disable': {
      $put:
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/forgot-password': {
      $post:
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/reset-password': {
      $post:
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { username: string } } & { json: { code?: string; password?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/status': {
      $get:
        | { input: {}; output: ServicesStatus; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/dumpdata': {
      $get:
        | {
            input: {
              query: {
                'output-file'?: string
                'output-data'?: unknown
                indent?: unknown
                scopes?: unknown
              }
            }
            output: ApiResponse | BackupData
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'output-file'?: string
                'output-data'?: unknown
                indent?: unknown
                scopes?: unknown
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                'output-file'?: string
                'output-data'?: unknown
                indent?: unknown
                scopes?: unknown
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'output-file'?: string
                'output-data'?: unknown
                indent?: unknown
                scopes?: unknown
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                'output-file'?: string
                'output-data'?: unknown
                indent?: unknown
                scopes?: unknown
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                'output-file'?: string
                'output-data'?: unknown
                indent?: unknown
                scopes?: unknown
              }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/loaddata': {
      $get:
        | {
            input: { query: { 'input-file': string; 'scan-quota'?: unknown; mode?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { 'input-file': string; 'scan-quota'?: unknown; mode?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { 'input-file': string; 'scan-quota'?: unknown; mode?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { 'input-file': string; 'scan-quota'?: unknown; mode?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { 'input-file': string; 'scan-quota'?: unknown; mode?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { 'input-file': string; 'scan-quota'?: unknown; mode?: unknown } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { 'scan-quota'?: unknown; mode?: unknown } } & { json: BackupData }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { 'scan-quota'?: unknown; mode?: unknown } } & { json: BackupData }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { 'scan-quota'?: unknown; mode?: unknown } } & { json: BackupData }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { 'scan-quota'?: unknown; mode?: unknown } } & { json: BackupData }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { 'scan-quota'?: unknown; mode?: unknown } } & { json: BackupData }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { 'scan-quota'?: unknown; mode?: unknown } } & { json: BackupData }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/changepwd': {
      $put:
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 409 }
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: { json: PwdChange }; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/profile': {
      $get:
        | { input: {}; output: UserProfile; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
      $put:
        | { input: { json: UserProfile }; output: ApiResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: UserProfile }; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: UserProfile }; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: UserProfile }; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: UserProfile }; output: ApiResponse; outputFormat: 'json'; status: 409 }
        | { input: { json: UserProfile }; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: { json: UserProfile }; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/2fa/recoverycodes': {
      $get:
        | { input: {}; output: RecoveryCode[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
      $post:
        | { input: {}; output: string[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 409 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/totp/configs': {
      $get:
        | { input: {}; output: TOTPConfig[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: {}; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/totp/generate': {
      $post:
        | {
            input: { json: { config_name?: string } }
            output: { config_name?: string; issuer?: string; secret?: string; qr_code?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { config_name?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { config_name?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { config_name?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { config_name?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: { config_name?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/totp/validate': {
      $post:
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: { config_name?: string; passcode?: string; secret?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/totp/save': {
      $post:
        | {
            input: { json: UserTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UserTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: UserTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: UserTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: UserTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: UserTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: UserTOTPConfig }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/shares': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: Share[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown; order?: 'ASC' | 'DESC' } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | { input: { json: Share }; output: ApiResponse; outputFormat: 'json'; status: 201 }
        | { input: { json: Share }; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: Share }; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: Share }; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: Share }; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: { json: Share }; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/shares/:id': {
      $get:
        | { input: { param: { id: string } }; output: Share; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { id: string } } & { json: Share }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: Share }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { json: Share }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { json: Share }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: Share }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { json: Share }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { json: Share }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/file-actions/copy': {
      $post:
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/file-actions/move': {
      $post:
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/dirs': {
      $get:
        | {
            input: { query: { path?: string } }
            output: DirEntry[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { path?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { path: string; mkdir_parents?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/files': {
      $get:
        | { input: { query: { path: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { query: { path: string } }; output: {}; outputFormat: string; status: 206 }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { path?: string; mkdir_parents?: string } } & {
              form: { filenames?: File[] }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { path?: string; mkdir_parents?: string } } & {
              form: { filenames?: File[] }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path?: string; mkdir_parents?: string } } & {
              form: { filenames?: File[] }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path?: string; mkdir_parents?: string } } & {
              form: { filenames?: File[] }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path?: string; mkdir_parents?: string } } & {
              form: { filenames?: File[] }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { query: { path?: string; mkdir_parents?: string } } & {
              form: { filenames?: File[] }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path?: string; mkdir_parents?: string } } & {
              form: { filenames?: File[] }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path: string; target: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path: string } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/files/upload': {
      $post:
        | {
            input: { query: { path: string; mkdir_parents?: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path: string; mkdir_parents?: string } } & {
              header: { 'X-SFTPGO-MTIME'?: unknown }
            }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/files/metadata': {
      $patch:
        | {
            input: { query: { path: string } } & { json: { modification_time?: number } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { path: string } } & { json: { modification_time?: number } }
            output: ApiResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { path: string } } & { json: { modification_time?: number } }
            output: ApiResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { path: string } } & { json: { modification_time?: number } }
            output: ApiResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { path: string } } & { json: { modification_time?: number } }
            output: ApiResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { query: { path: string } } & { json: { modification_time?: number } }
            output: ApiResponse
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { path: string } } & { json: { modification_time?: number } }
            output: ApiResponse
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/streamzip': {
      $post:
        | { input: { json: string[] }; output: {}; outputFormat: string; status: 200 }
        | { input: { json: string[] }; output: ApiResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: string[] }; output: ApiResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: string[] }; output: ApiResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: string[] }; output: ApiResponse; outputFormat: 'json'; status: 500 }
        | { input: { json: string[] }; output: ApiResponse; outputFormat: 'json'; status: 200 }
    }
  },
  '/'
>
export default routes
