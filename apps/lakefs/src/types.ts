type CommPrefsInputInput = {
  firstName?: string
  lastName?: string
  email?: string
  companyName?: string
  country?: string
  featureUpdates: boolean
  securityUpdates: boolean
}
type Error = { message: string }
type LoginConfig = { login_failed_message?: string | undefined }
type SetupState = {
  state?: 'initialized' | 'not_initialized' | undefined
  comm_prefs_missing?: boolean | undefined
  login_config?: LoginConfig | undefined
}
type AccessKeyCredentialsInput = { access_key_id: string; secret_access_key: string }
type SetupInput = {
  username: string
  key?: AccessKeyCredentialsInput
  firstName?: string
  lastName?: string
  email?: string
  companyName?: string
  country?: string
  featureUpdates?: boolean
  securityUpdates?: boolean
}
type CredentialsWithSecret = {
  access_key_id: string
  secret_access_key: string
  creation_date: bigint
}
type User = {
  id: string
  creation_date: bigint
  friendly_name?: string | undefined
  email?: string | undefined
}
type CurrentUser = { user: User }
type LoginInformationInput = { access_key_id: string; secret_access_key: string }
type AuthenticationToken = { token: string; token_expiration?: bigint | undefined }
type ExternalLoginInformationInput = {
  token_expiration_duration?: number
  identityRequest: { [key: string]: unknown }
}
type StsAuthRequestInput = {
  code: string
  state: string
  redirect_uri: string
  ttl_seconds?: bigint
}
type Pagination = { has_more: boolean; next_offset: string; results: number; max_per_page: number }
type UserList = { pagination: Pagination; results: User[] }
type UserCreationInput = { id: string }
type Group = {
  id: string
  name?: string | undefined
  description?: string | undefined
  creation_date: bigint
}
type GroupList = { pagination: Pagination; results: Group[] }
type GroupCreationInput = { id: string; description?: string }
type PolicyCondition = { [key: string]: string[] }
type Statement = {
  effect: 'allow' | 'deny'
  resource: string
  action: string[]
  condition?: { [key: string]: PolicyCondition } | undefined
}
type Policy = { id: string; creation_date?: bigint | undefined; statement: Statement[] }
type PolicyList = { pagination: Pagination; results: Policy[] }
type PolicyConditionInput = { [key: string]: string[] }
type StatementInput = {
  effect: 'allow' | 'deny'
  resource: string
  action: string[]
  condition?: { [key: string]: PolicyConditionInput }
}
type PolicyInput = { id: string; creation_date?: bigint; statement: StatementInput[] }
type Credentials = { access_key_id: string; creation_date: bigint }
type CredentialsList = { pagination: Pagination; results: Credentials[] }
type ExternalPrincipalCreationInput = { settings?: { [key: string]: unknown } }
type ExternalPrincipal = {
  id: string
  user_id: string
  settings?: { [key: string]: unknown } | undefined
}
type ExternalPrincipalList = { pagination: Pagination; results: ExternalPrincipal[] }
type Repository = {
  id: string
  creation_date: bigint
  default_branch: string
  storage_id?: string | undefined
  storage_namespace: string
  read_only?: boolean | undefined
}
type RepositoryList = { pagination: Pagination; results: Repository[] }
type RepositoryCreationInput = {
  name: string
  storage_id?: string
  storage_namespace: string
  default_branch?: string
  sample_data?: boolean
  read_only?: boolean
}
type RepositoryMetadata = { [key: string]: string }
type RepositoryMetadataSetInput = { metadata: { [key: string]: string } }
type RepositoryMetadataKeysInput = { keys: string[] }
type GarbageCollectionRule = { branch_id: string; retention_days: number }
type GarbageCollectionRules = { default_retention_days: number; branches: GarbageCollectionRule[] }
type GarbageCollectionRuleInput = { branch_id: string; retention_days: number }
type GarbageCollectionRulesInput = {
  default_retention_days: number
  branches: GarbageCollectionRuleInput[]
}
type BranchProtectionRule = { pattern: string }
type BranchProtectionRuleInput = { pattern: string }
type RefsDump = {
  commits_meta_range_id: string
  tags_meta_range_id: string
  branches_meta_range_id: string
}
type RefsRestoreInput = {
  commits_meta_range_id: string
  tags_meta_range_id: string
  branches_meta_range_id: string
  force?: boolean
}
type TaskInfo = { id: string }
type RepositoryDumpStatus = {
  id: string
  done: boolean
  update_time: string
  error?: string | undefined
  refs?: RefsDump | undefined
}
type RepositoryRestoreStatus = {
  id: string
  done: boolean
  update_time: string
  error?: string | undefined
}
type Ref = { id: string; commit_id: string }
type RefList = { pagination: Pagination; results: Ref[] }
type TagCreationInput = { id: string; ref: string; force?: boolean }
type BranchCreationInput = { name: string; source: string; force?: boolean; hidden?: boolean }
type Commit = {
  id: string
  parents: string[]
  committer: string
  message: string
  creation_date: bigint
  meta_range_id: string
  metadata?: { [key: string]: string } | undefined
  generation?: bigint | undefined
  version?: number | undefined
}
type CommitList = { pagination: Pagination; results: Commit[] }
type CommitCreationInput = {
  message: string
  metadata?: { [key: string]: string }
  date?: bigint
  allow_empty?: boolean
  force?: boolean
}
type CommitRecordCreationInput = {
  commit_id: string
  version: number
  committer: string
  message: string
  metarange_id: string
  creation_date: bigint
  parents: string[]
  metadata?: { [key: string]: string }
  generation: bigint
  force?: boolean
}
type ResetCreationInput = {
  type: 'object' | 'common_prefix' | 'reset'
  path?: string
  force?: boolean
}
type CommitOverridesInput = { message?: string; metadata?: { [key: string]: string } }
type RevertCreationInput = {
  ref: string
  commit_overrides?: CommitOverridesInput
  parent_number: number
  force?: boolean
  allow_empty?: boolean
}
type CherryPickCreationInput = {
  ref: string
  parent_number?: number
  commit_overrides?: CommitOverridesInput
  force?: boolean
}
type MergeInput = {
  message?: string
  metadata?: { [key: string]: string }
  strategy?: string
  force?: boolean
  allow_empty?: boolean
  squash_merge?: boolean
}
type MergeResult = { reference: string }
type FindMergeBaseResult = {
  source_commit_id: string
  destination_commit_id: string
  base_commit_id: string
}
type ObjectUserMetadata = { [key: string]: string }
type DiffObjectStat = {
  checksum: string
  mtime: bigint
  content_type: string
  metadata?: ObjectUserMetadata | undefined
}
type Diff = {
  type: 'added' | 'removed' | 'changed' | 'conflict' | 'prefix_changed'
  path: string
  path_type: 'common_prefix' | 'object'
  size_bytes?: bigint | undefined
  right?: DiffObjectStat | undefined
}
type DiffList = { pagination: Pagination; results: Diff[] }
type PresignMultipartUpload = {
  upload_id: string
  physical_address: string
  presigned_urls?: string[] | undefined
}
type UploadPartInput = { part_number: number; etag: string }
type CompletePresignMultipartUploadInput = {
  physical_address: string
  parts: UploadPartInput[]
  user_metadata?: { [key: string]: string }
  content_type?: string
}
type ObjectStats = {
  path: string
  path_type: 'common_prefix' | 'object'
  physical_address: string
  physical_address_expiry?: bigint | undefined
  checksum: string
  size_bytes?: bigint | undefined
  mtime: bigint
  metadata?: ObjectUserMetadata | undefined
  content_type?: string | undefined
}
type StagingLocation = {
  physical_address?: string | undefined
  presigned_url?: (string | null) | undefined
  presigned_url_expiry?: bigint | undefined
}
type AbortPresignMultipartUploadInput = { physical_address: string }
type UploadPartFromInput = { physical_address: string }
type UploadTo = { presigned_url: string }
type CopyPartSourceInput = { repository: string; ref: string; path: string; range?: string }
type UploadPartCopyFromInput = UploadPartFromInput & { copy_source: CopyPartSourceInput }
type StagingLocationInput = {
  physical_address?: string
  presigned_url?: string | null
  presigned_url_expiry?: bigint
}
type StagingMetadataInput = {
  staging: StagingLocationInput
  checksum: string
  size_bytes: bigint
  user_metadata?: { [key: string]: string }
  content_type?: string
  mtime?: bigint
  force?: boolean
}
type ImportStatus = {
  completed: boolean
  update_time: string
  ingested_objects?: bigint | undefined
  metarange_id?: string | undefined
  commit?: Commit | undefined
  error?: Error | undefined
}
type ImportLocationInput = { type: 'common_prefix' | 'object'; path: string; destination: string }
type ImportCreationInput = {
  paths: ImportLocationInput[]
  commit: CommitCreationInput
  force?: boolean
}
type ImportCreationResponse = { id: string }
type ObjectUserMetadataInput = { [key: string]: string }
type ObjectStageCreationInput = {
  physical_address: string
  checksum: string
  size_bytes: bigint
  mtime?: bigint
  metadata?: ObjectUserMetadataInput
  content_type?: string
  force?: boolean
}
type PathListInput = { paths: string[] }
type ObjectError = { status_code: number; message: string; path?: string | undefined }
type ObjectErrorList = { errors: ObjectError[] }
type ObjectCopyCreationInput = {
  src_path: string
  src_ref?: string
  force?: boolean
  shallow?: boolean
}
type UpdateObjectUserMetadataInput = { set: ObjectUserMetadataInput }
type UnderlyingObjectProperties = { storage_class?: (string | null) | undefined }
type ObjectStatsList = { pagination: Pagination; results: ObjectStats[] }
type StorageURI = { location: string }
type ActionRun = {
  run_id: string
  branch: string
  start_time: string
  end_time?: string | undefined
  event_type: string
  status: 'failed' | 'completed'
  commit_id: string
}
type ActionRunList = { pagination: Pagination; results: ActionRun[] }
type HookRun = {
  hook_run_id: string
  action: string
  hook_id: string
  start_time: string
  end_time?: string | undefined
  status: 'failed' | 'completed'
}
type HookRunList = { pagination: Pagination; results: HookRun[] }
type GarbageCollectionPrepareResponse = {
  run_id: string
  gc_commits_location: string
  gc_addresses_location: string
  gc_commits_presigned_url?: string | undefined
}
type TaskCreation = { id: string }
type PrepareGarbageCollectionCommitsStatus = {
  task_id: string
  completed: boolean
  update_time: string
  result?: GarbageCollectionPrepareResponse | undefined
  error?: Error | undefined
}
type PrepareGCUncommittedRequestInput = { continuation_token?: string }
type PrepareGCUncommittedResponse = {
  run_id: string
  gc_uncommitted_location: string
  continuation_token?: string | undefined
}
type PullRequestBasic = {
  status?: 'open' | 'closed' | 'merged' | undefined
  title?: string | undefined
  description?: string | undefined
}
type PullRequest = PullRequestBasic & {
  id: string
  creation_date: string
  author: string
  source_branch: string
  destination_branch: string
  merged_commit_id?: string | undefined
  closed_date?: string | undefined
}
type PullRequestsList = { pagination: Pagination; results: PullRequest[] }
type PullRequestCreationInput = {
  title: string
  description?: string
  source_branch: string
  destination_branch: string
}
type PullRequestCreationResponse = { id: string }
type PullRequestBasicInput = {
  status?: 'open' | 'closed' | 'merged'
  title?: string
  description?: string
}
type VersionConfig = {
  version?: string | undefined
  version_context?: string | undefined
  latest_version?: string | undefined
  upgrade_recommended?: boolean | undefined
  upgrade_url?: string | undefined
}
type StorageConfig = {
  blockstore_type: string
  blockstore_namespace_example: string
  blockstore_namespace_ValidityRegex: string
  default_namespace_prefix?: string | undefined
  pre_sign_support: boolean
  pre_sign_support_ui: boolean
  import_support: boolean
  import_validity_regex: string
  pre_sign_multipart_upload?: boolean | undefined
  blockstore_id?: string | undefined
  blockstore_description?: string | undefined
}
type StorageConfigList = StorageConfig[]
type CustomViewer = {
  name: string
  url: string
  extensions?: string[] | undefined
  content_types?: string[] | undefined
}
type UIConfig = { custom_viewers?: CustomViewer[] | undefined }
type CapabilitiesConfig = { [key: string]: unknown }
type Config = {
  version_config?: VersionConfig | undefined
  storage_config?: StorageConfig | undefined
  storage_config_list?: StorageConfigList | undefined
  ui_config?: UIConfig | undefined
  capabilities_config?: CapabilitiesConfig | undefined
}
type GarbageCollectionConfig = { grace_period?: number | undefined }
type StatsEventInput = { class: string; name: string; count: number }
type StatsEventsListInput = { events: StatsEventInput[] }
type UsageReport = { year: number; month: number; count: bigint }
type InstallationUsageReport = { installation_id: string; reports: UsageReport[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/setup_comm_prefs': {
      $post:
        | { input: { json: CommPrefsInputInput }; output: {}; outputFormat: string; status: 200 }
        | { input: { json: CommPrefsInputInput }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: CommPrefsInputInput }; output: Error; outputFormat: 'json'; status: 409 }
        | { input: { json: CommPrefsInputInput }; output: Error; outputFormat: 'json'; status: 412 }
        | { input: { json: CommPrefsInputInput }; output: {}; outputFormat: string; status: 429 }
        | { input: { json: CommPrefsInputInput }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/setup_lakefs': {
      $get:
        | { input: {}; output: SetupState; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { json: SetupInput }
            output: CredentialsWithSecret
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: SetupInput }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: SetupInput }; output: Error; outputFormat: 'json'; status: 409 }
        | { input: { json: SetupInput }; output: {}; outputFormat: string; status: 429 }
        | { input: { json: SetupInput }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user': { $get: { input: {}; output: CurrentUser; outputFormat: 'json'; status: 200 } }
  } & {
    '/auth/login': {
      $post:
        | {
            input: { json: LoginInformationInput }
            output: AuthenticationToken
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: LoginInformationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: LoginInformationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | { input: { json: LoginInformationInput }; output: {}; outputFormat: string; status: 429 }
        | {
            input: { json: LoginInformationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/external/principal/login': {
      $post:
        | {
            input: { json: ExternalLoginInformationInput }
            output: AuthenticationToken
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ExternalLoginInformationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ExternalLoginInformationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ExternalLoginInformationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ExternalLoginInformationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: ExternalLoginInformationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { json: ExternalLoginInformationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/sts/login': {
      $post:
        | {
            input: { json: StsAuthRequestInput }
            output: AuthenticationToken
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: StsAuthRequestInput }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: StsAuthRequestInput }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { json: StsAuthRequestInput }; output: {}; outputFormat: string; status: 429 }
        | { input: { json: StsAuthRequestInput }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/auth/users': {
      $get:
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: UserList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | { input: { json: UserCreationInput }; output: User; outputFormat: 'json'; status: 201 }
        | { input: { json: UserCreationInput }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: UserCreationInput }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { json: UserCreationInput }; output: Error; outputFormat: 'json'; status: 409 }
        | { input: { json: UserCreationInput }; output: {}; outputFormat: string; status: 429 }
        | { input: { json: UserCreationInput }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/auth/users/:userId': {
      $get:
        | { input: { param: { userId: string } }; output: User; outputFormat: 'json'; status: 200 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 429 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 200 }
      $delete:
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 429 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/auth/groups': {
      $get:
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: GroupList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | { input: { json: GroupCreationInput }; output: Group; outputFormat: 'json'; status: 201 }
        | { input: { json: GroupCreationInput }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: GroupCreationInput }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { json: GroupCreationInput }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { json: GroupCreationInput }; output: {}; outputFormat: string; status: 429 }
        | { input: { json: GroupCreationInput }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/auth/groups/:groupId': {
      $get:
        | {
            input: { param: { groupId: string } }
            output: Group
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | { input: { param: { groupId: string } }; output: {}; outputFormat: string; status: 429 }
        | {
            input: { param: { groupId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { groupId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { groupId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | { input: { param: { groupId: string } }; output: {}; outputFormat: string; status: 429 }
        | {
            input: { param: { groupId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/policies': {
      $get:
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: PolicyList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | { input: { json: PolicyInput }; output: Policy; outputFormat: 'json'; status: 201 }
        | { input: { json: PolicyInput }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: PolicyInput }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { json: PolicyInput }; output: Error; outputFormat: 'json'; status: 409 }
        | { input: { json: PolicyInput }; output: {}; outputFormat: string; status: 429 }
        | { input: { json: PolicyInput }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/auth/policies/:policyId': {
      $get:
        | {
            input: { param: { policyId: string } }
            output: Policy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | { input: { param: { policyId: string } }; output: {}; outputFormat: string; status: 429 }
        | {
            input: { param: { policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { policyId: string } } & { json: PolicyInput }
            output: Policy
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { policyId: string } } & { json: PolicyInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { policyId: string } } & { json: PolicyInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { policyId: string } } & { json: PolicyInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { policyId: string } } & { json: PolicyInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { policyId: string } } & { json: PolicyInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | { input: { param: { policyId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | { input: { param: { policyId: string } }; output: {}; outputFormat: string; status: 429 }
        | {
            input: { param: { policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/groups/:groupId/members': {
      $get:
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: UserList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/groups/:groupId/members/:userId': {
      $put:
        | {
            input: { param: { groupId: string; userId: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { groupId: string; userId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: string; userId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: string; userId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: string; userId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { groupId: string; userId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { groupId: string; userId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: string; userId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: string; userId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: string; userId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: string; userId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { groupId: string; userId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/users/:userId/credentials': {
      $get:
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: CredentialsList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { userId: string } }
            output: CredentialsWithSecret
            outputFormat: 'json'
            status: 201
          }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 429 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/auth/users/:userId/credentials/:accessKeyId': {
      $delete:
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: Credentials
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { userId: string; accessKeyId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/users/:userId/groups': {
      $get:
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: GroupList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/users/:userId/policies': {
      $get:
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; effective?: string }
            }
            output: PolicyList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; effective?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; effective?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; effective?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; effective?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; effective?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/users/:userId/policies/:policyId': {
      $put:
        | {
            input: { param: { userId: string; policyId: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { userId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; policyId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { userId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { userId: string; policyId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string; policyId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { userId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/users/:userId/external/principals': {
      $post:
        | {
            input: { param: { userId: string } } & { query: { principalId: string } } & {
              json: ExternalPrincipalCreationInput
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } } & {
              json: ExternalPrincipalCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } } & {
              json: ExternalPrincipalCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } } & {
              json: ExternalPrincipalCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } } & {
              json: ExternalPrincipalCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } } & {
              json: ExternalPrincipalCreationInput
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } } & {
              json: ExternalPrincipalCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { userId: string } } & { query: { principalId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { userId: string } } & { query: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/users/:userId/external/principals/ls': {
      $get:
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: ExternalPrincipalList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { userId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/external/principals': {
      $get:
        | {
            input: { query: { principalId: string } }
            output: ExternalPrincipal
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { principalId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { principalId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/groups/:groupId/policies': {
      $get:
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: PolicyList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { groupId: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/auth/groups/:groupId/policies/:policyId': {
      $put:
        | {
            input: { param: { groupId: string; policyId: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { groupId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: string; policyId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { groupId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { groupId: string; policyId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { groupId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { groupId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { groupId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { groupId: string; policyId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { groupId: string; policyId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories': {
      $get:
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown; search?: string } }
            output: RepositoryList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown; search?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown; search?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown; search?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { prefix?: string; after?: string; amount?: unknown; search?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { query: { bare?: string } } & { json: RepositoryCreationInput }
            output: Repository
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { query: { bare?: string } } & { json: RepositoryCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { bare?: string } } & { json: RepositoryCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { bare?: string } } & { json: RepositoryCreationInput }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { bare?: string } } & { json: RepositoryCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { query: { bare?: string } } & { json: RepositoryCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository': {
      $get:
        | {
            input: { param: { repository: string } }
            output: Repository
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { repository: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/metadata': {
      $get:
        | {
            input: { param: { repository: string } }
            output: RepositoryMetadata
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataSetInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataSetInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataSetInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataSetInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataSetInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataSetInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataKeysInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataKeysInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataKeysInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataKeysInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: RepositoryMetadataKeysInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/settings/gc_rules': {
      $get:
        | {
            input: { param: { repository: string } }
            output: GarbageCollectionRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/settings/branch_protection': {
      $get:
        | {
            input: { param: { repository: string } }
            output: BranchProtectionRule[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { repository: string } } & { header: { 'If-Match'?: string } } & {
              json: BranchProtectionRuleInput[]
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } } & { header: { 'If-Match'?: string } } & {
              json: BranchProtectionRuleInput[]
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { header: { 'If-Match'?: string } } & {
              json: BranchProtectionRuleInput[]
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { header: { 'If-Match'?: string } } & {
              json: BranchProtectionRuleInput[]
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } } & { header: { 'If-Match'?: string } } & {
              json: BranchProtectionRuleInput[]
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { header: { 'If-Match'?: string } } & {
              json: BranchProtectionRuleInput[]
            }
            output: Error
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { repository: string } } & { header: { 'If-Match'?: string } } & {
              json: BranchProtectionRuleInput[]
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { header: { 'If-Match'?: string } } & {
              json: BranchProtectionRuleInput[]
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/refs/dump': {
      $put:
        | {
            input: { param: { repository: string } }
            output: RefsDump
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/refs/restore': {
      $put:
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/dump': {
      $post:
        | {
            input: { param: { repository: string } }
            output: TaskInfo
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: RepositoryDumpStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/restore': {
      $post:
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: TaskInfo
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: RefsRestoreInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: RepositoryRestoreStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { query: { task_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/tags': {
      $get:
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: RefList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { repository: string } } & { json: TagCreationInput }
            output: Ref
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string } } & { json: TagCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: TagCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: TagCreationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } } & { json: TagCreationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: TagCreationInput }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string } } & { json: TagCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: TagCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/tags/:tag': {
      $get:
        | {
            input: { param: { repository: string; tag: string } }
            output: Ref
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; tag: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; tag: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; tag: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; tag: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; tag: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { repository: string; tag: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string; tag: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; tag: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; tag: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; tag: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; tag: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; tag: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches': {
      $get:
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; show_hidden?: string }
            }
            output: RefList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; show_hidden?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; show_hidden?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; show_hidden?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; show_hidden?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & {
              query: { prefix?: string; after?: string; amount?: unknown; show_hidden?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { repository: string } } & { json: BranchCreationInput }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { repository: string } } & { json: BranchCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: BranchCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: BranchCreationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } } & { json: BranchCreationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: BranchCreationInput }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string } } & { json: BranchCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: BranchCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/refs/:ref/commits': {
      $get:
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                after?: string
                amount?: unknown
                objects?: unknown
                prefixes?: unknown
                limit?: string
                first_parent?: string
                since?: string
                stop_at?: string
              }
            }
            output: CommitList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                after?: string
                amount?: unknown
                objects?: unknown
                prefixes?: unknown
                limit?: string
                first_parent?: string
                since?: string
                stop_at?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                after?: string
                amount?: unknown
                objects?: unknown
                prefixes?: unknown
                limit?: string
                first_parent?: string
                since?: string
                stop_at?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                after?: string
                amount?: unknown
                objects?: unknown
                prefixes?: unknown
                limit?: string
                first_parent?: string
                since?: string
                stop_at?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                after?: string
                amount?: unknown
                objects?: unknown
                prefixes?: unknown
                limit?: string
                first_parent?: string
                since?: string
                stop_at?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                after?: string
                amount?: unknown
                objects?: unknown
                prefixes?: unknown
                limit?: string
                first_parent?: string
                since?: string
                stop_at?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/commits': {
      $post:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { source_metarange?: string }
            } & { json: CommitCreationInput }
            output: Commit
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { source_metarange?: string }
            } & { json: CommitCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { source_metarange?: string }
            } & { json: CommitCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { source_metarange?: string }
            } & { json: CommitCreationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { source_metarange?: string }
            } & { json: CommitCreationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { source_metarange?: string }
            } & { json: CommitCreationInput }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { source_metarange?: string }
            } & { json: CommitCreationInput }
            output: Error
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { source_metarange?: string }
            } & { json: CommitCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { source_metarange?: string }
            } & { json: CommitCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/commits': {
      $post:
        | {
            input: { param: { repository: string } } & { json: CommitRecordCreationInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } } & { json: CommitRecordCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: CommitRecordCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: CommitRecordCreationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } } & { json: CommitRecordCreationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: CommitRecordCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: CommitRecordCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch': {
      $get:
        | {
            input: { param: { repository: string; branch: string } }
            output: Ref
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; branch: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { repository: string; branch: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { force?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { force?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { repository: string; branch: string } } & { json: ResetCreationInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ResetCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ResetCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ResetCreationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ResetCreationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ResetCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ResetCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/hard_reset': {
      $put:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { ref: string; force?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { ref: string; force?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { ref: string; force?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { ref: string; force?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { ref: string; force?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { ref: string; force?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { ref: string; force?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/revert': {
      $post:
        | {
            input: { param: { repository: string; branch: string } } & { json: RevertCreationInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: RevertCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: RevertCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: RevertCreationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: RevertCreationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: RevertCreationInput }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: RevertCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: RevertCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/cherry-pick': {
      $post:
        | {
            input: { param: { repository: string; branch: string } } & {
              json: CherryPickCreationInput
            }
            output: Commit
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              json: CherryPickCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              json: CherryPickCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              json: CherryPickCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              json: CherryPickCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              json: CherryPickCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              json: CherryPickCreationInput
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              json: CherryPickCreationInput
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch': {
      $post:
        | {
            input: {
              param: { repository: string; sourceRef: string; destinationBranch: string }
            } & { json: MergeInput }
            output: MergeResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { repository: string; sourceRef: string; destinationBranch: string }
            } & { json: MergeInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { repository: string; sourceRef: string; destinationBranch: string }
            } & { json: MergeInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { repository: string; sourceRef: string; destinationBranch: string }
            } & { json: MergeInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { repository: string; sourceRef: string; destinationBranch: string }
            } & { json: MergeInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { repository: string; sourceRef: string; destinationBranch: string }
            } & { json: MergeInput }
            output: MergeResult
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { repository: string; sourceRef: string; destinationBranch: string }
            } & { json: MergeInput }
            output: Error
            outputFormat: 'json'
            status: 412
          }
        | {
            input: {
              param: { repository: string; sourceRef: string; destinationBranch: string }
            } & { json: MergeInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              param: { repository: string; sourceRef: string; destinationBranch: string }
            } & { json: MergeInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { repository: string; sourceRef: string; destinationBranch: string } }
            output: FindMergeBaseResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; sourceRef: string; destinationBranch: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; sourceRef: string; destinationBranch: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; sourceRef: string; destinationBranch: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; sourceRef: string; destinationBranch: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; sourceRef: string; destinationBranch: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/diff': {
      $get:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { after?: string; amount?: unknown; prefix?: string; delimiter?: string }
            }
            output: DiffList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { after?: string; amount?: unknown; prefix?: string; delimiter?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { after?: string; amount?: unknown; prefix?: string; delimiter?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { after?: string; amount?: unknown; prefix?: string; delimiter?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { after?: string; amount?: unknown; prefix?: string; delimiter?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { after?: string; amount?: unknown; prefix?: string; delimiter?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/refs/:leftRef/diff/:rightRef': {
      $get:
        | {
            input: { param: { repository: string; leftRef: string; rightRef: string } } & {
              query: {
                after?: string
                amount?: unknown
                prefix?: string
                delimiter?: string
                type?: 'two_dot' | 'three_dot'
                include_right_stats?: string
              }
            }
            output: DiffList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; leftRef: string; rightRef: string } } & {
              query: {
                after?: string
                amount?: unknown
                prefix?: string
                delimiter?: string
                type?: 'two_dot' | 'three_dot'
                include_right_stats?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; leftRef: string; rightRef: string } } & {
              query: {
                after?: string
                amount?: unknown
                prefix?: string
                delimiter?: string
                type?: 'two_dot' | 'three_dot'
                include_right_stats?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; leftRef: string; rightRef: string } } & {
              query: {
                after?: string
                amount?: unknown
                prefix?: string
                delimiter?: string
                type?: 'two_dot' | 'three_dot'
                include_right_stats?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; leftRef: string; rightRef: string } } & {
              query: {
                after?: string
                amount?: unknown
                prefix?: string
                delimiter?: string
                type?: 'two_dot' | 'three_dot'
                include_right_stats?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; leftRef: string; rightRef: string } } & {
              query: {
                after?: string
                amount?: unknown
                prefix?: string
                delimiter?: string
                type?: 'two_dot' | 'three_dot'
                include_right_stats?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/commits/:commitId': {
      $get:
        | {
            input: { param: { repository: string; commitId: string } }
            output: Commit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; commitId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; commitId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; commitId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; commitId: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; commitId: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/refs/:ref/objects': {
      $get:
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: {}
            outputFormat: string
            status: 206
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: Error
            outputFormat: 'json'
            status: 410
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: Error
            outputFormat: 'json'
            status: 416
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { presign?: string; path: string }
            } & { header: { Range?: string; 'If-None-Match'?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $head:
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 206
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 410
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 416
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/staging/pmpu': {
      $post:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string; parts?: unknown }
            }
            output: PresignMultipartUpload
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string; parts?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string; parts?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string; parts?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string; parts?: unknown }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string; parts?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId': {
      $put:
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: CompletePresignMultipartUploadInput }
            output: ObjectStats
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: CompletePresignMultipartUploadInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: CompletePresignMultipartUploadInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: CompletePresignMultipartUploadInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: CompletePresignMultipartUploadInput }
            output: StagingLocation
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: CompletePresignMultipartUploadInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: CompletePresignMultipartUploadInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: AbortPresignMultipartUploadInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: AbortPresignMultipartUploadInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: AbortPresignMultipartUploadInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: AbortPresignMultipartUploadInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: AbortPresignMultipartUploadInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string; uploadId: string } } & {
              query: { path: string }
            } & { json: AbortPresignMultipartUploadInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber': {
      $put:
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartFromInput }
            output: UploadTo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartFromInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartFromInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartFromInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartFromInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartFromInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber/copy': {
      $put:
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartCopyFromInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartCopyFromInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartCopyFromInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartCopyFromInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartCopyFromInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              param: { repository: string; branch: string; uploadId: string; partNumber: unknown }
            } & { query: { path: string } } & { json: UploadPartCopyFromInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/staging/backing': {
      $get:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { presign?: string; path: string }
            }
            output: StagingLocation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { presign?: string; path: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { presign?: string; path: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { presign?: string; path: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { presign?: string; path: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { presign?: string; path: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              json: StagingMetadataInput
            }
            output: ObjectStats
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              json: StagingMetadataInput
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              json: StagingMetadataInput
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              json: StagingMetadataInput
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              json: StagingMetadataInput
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              json: StagingMetadataInput
            }
            output: StagingLocation
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              json: StagingMetadataInput
            }
            output: Error
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              json: StagingMetadataInput
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              json: StagingMetadataInput
            }
            output: Error
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              json: StagingMetadataInput
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/import': {
      $get:
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: ImportStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { repository: string; branch: string } } & { json: ImportCreationInput }
            output: ImportCreationResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ImportCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ImportCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ImportCreationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ImportCreationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ImportCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & { json: ImportCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/objects/stage_allowed': {
      $get:
        | {
            input: { param: { repository: string; branch: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { path: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { path: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { path: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { path: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & { query: { path: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/objects': {
      $put:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: ObjectStageCreationInput }
            output: ObjectStats
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: ObjectStageCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: ObjectStageCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: ObjectStageCreationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: ObjectStageCreationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: ObjectStageCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: ObjectStageCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { storageClass?: string; force?: string; path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              form: { content?: File }
            }
            output: ObjectStats
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { storageClass?: string; force?: string; path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              form: { content?: File }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { storageClass?: string; force?: string; path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              form: { content?: File }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { storageClass?: string; force?: string; path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              form: { content?: File }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { storageClass?: string; force?: string; path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              form: { content?: File }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { storageClass?: string; force?: string; path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              form: { content?: File }
            }
            output: Error
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { storageClass?: string; force?: string; path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              form: { content?: File }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { storageClass?: string; force?: string; path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              form: { content?: File }
            }
            output: Error
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { storageClass?: string; force?: string; path: string }
            } & { header: { 'If-None-Match'?: string; 'If-Match'?: string } } & {
              form: { content?: File }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string; path: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string; path: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string; path: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string; path: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string; path: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string; path: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string; path: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/objects/delete': {
      $post:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string }
            } & { json: PathListInput }
            output: ObjectErrorList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string }
            } & { json: PathListInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string }
            } & { json: PathListInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string }
            } & { json: PathListInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string }
            } & { json: PathListInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string }
            } & { json: PathListInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { force?: string; no_tombstone?: string }
            } & { json: PathListInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/objects/copy': {
      $post:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { dest_path: string }
            } & { json: ObjectCopyCreationInput }
            output: ObjectStats
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { dest_path: string }
            } & { json: ObjectCopyCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { dest_path: string }
            } & { json: ObjectCopyCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { dest_path: string }
            } & { json: ObjectCopyCreationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { dest_path: string }
            } & { json: ObjectCopyCreationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { dest_path: string }
            } & { json: ObjectCopyCreationInput }
            output: Error
            outputFormat: 'json'
            status: 410
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { dest_path: string }
            } & { json: ObjectCopyCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { dest_path: string }
            } & { json: ObjectCopyCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/refs/:ref/objects/stat': {
      $get:
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { path: string; user_metadata?: string; presign?: string }
            }
            output: ObjectStats
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { path: string; user_metadata?: string; presign?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { path: string; user_metadata?: string; presign?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { path: string; user_metadata?: string; presign?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { path: string; user_metadata?: string; presign?: string }
            }
            output: {}
            outputFormat: string
            status: 410
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { path: string; user_metadata?: string; presign?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: { path: string; user_metadata?: string; presign?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branches/:branch/objects/stat/user_metadata': {
      $put:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: UpdateObjectUserMetadataInput }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: UpdateObjectUserMetadataInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: UpdateObjectUserMetadataInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: UpdateObjectUserMetadataInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: UpdateObjectUserMetadataInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { path: string }
            } & { json: UpdateObjectUserMetadataInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/refs/:ref/objects/underlyingProperties': {
      $get:
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } }
            output: UnderlyingObjectProperties
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; ref: string } } & { query: { path: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/refs/:ref/objects/ls': {
      $get:
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                user_metadata?: string
                presign?: string
                after?: string
                amount?: unknown
                delimiter?: string
                prefix?: string
              }
            }
            output: ObjectStatsList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                user_metadata?: string
                presign?: string
                after?: string
                amount?: unknown
                delimiter?: string
                prefix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                user_metadata?: string
                presign?: string
                after?: string
                amount?: unknown
                delimiter?: string
                prefix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                user_metadata?: string
                presign?: string
                after?: string
                amount?: unknown
                delimiter?: string
                prefix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                user_metadata?: string
                presign?: string
                after?: string
                amount?: unknown
                delimiter?: string
                prefix?: string
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; ref: string } } & {
              query: {
                user_metadata?: string
                presign?: string
                after?: string
                amount?: unknown
                delimiter?: string
                prefix?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/refs/:branch/symlink': {
      $post:
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { location?: string }
            }
            output: StorageURI
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { location?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { location?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { location?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { location?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; branch: string } } & {
              query: { location?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/actions/runs': {
      $get:
        | {
            input: { param: { repository: string } } & {
              query: { after?: string; amount?: unknown; branch?: string; commit?: string }
            }
            output: ActionRunList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } } & {
              query: { after?: string; amount?: unknown; branch?: string; commit?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & {
              query: { after?: string; amount?: unknown; branch?: string; commit?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & {
              query: { after?: string; amount?: unknown; branch?: string; commit?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & {
              query: { after?: string; amount?: unknown; branch?: string; commit?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & {
              query: { after?: string; amount?: unknown; branch?: string; commit?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/actions/runs/:run_id': {
      $get:
        | {
            input: { param: { repository: string; run_id: string } }
            output: ActionRun
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; run_id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; run_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; run_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; run_id: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; run_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/actions/runs/:run_id/hooks': {
      $get:
        | {
            input: { param: { repository: string; run_id: string } } & {
              query: { after?: string; amount?: unknown }
            }
            output: HookRunList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; run_id: string } } & {
              query: { after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; run_id: string } } & {
              query: { after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; run_id: string } } & {
              query: { after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; run_id: string } } & {
              query: { after?: string; amount?: unknown }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; run_id: string } } & {
              query: { after?: string; amount?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/actions/runs/:run_id/hooks/:hook_run_id/output': {
      $get:
        | {
            input: { param: { repository: string; run_id: string; hook_run_id: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { repository: string; run_id: string; hook_run_id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; run_id: string; hook_run_id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; run_id: string; hook_run_id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; run_id: string; hook_run_id: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; run_id: string; hook_run_id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/metadata/object/:type/:object_id': {
      $get:
        | {
            input: {
              param: { repository: string; object_id: string; type: 'range' | 'meta_range' }
            } & { query: { presign?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { repository: string; object_id: string; type: 'range' | 'meta_range' }
            } & { query: { presign?: string } }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: {
              param: { repository: string; object_id: string; type: 'range' | 'meta_range' }
            } & { query: { presign?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { repository: string; object_id: string; type: 'range' | 'meta_range' }
            } & { query: { presign?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { repository: string; object_id: string; type: 'range' | 'meta_range' }
            } & { query: { presign?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { repository: string; object_id: string; type: 'range' | 'meta_range' }
            } & { query: { presign?: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: {
              param: { repository: string; object_id: string; type: 'range' | 'meta_range' }
            } & { query: { presign?: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/metadata/meta_range/:meta_range': {
      $get:
        | {
            input: { param: { repository: string; meta_range: string } }
            output: StorageURI
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; meta_range: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; meta_range: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; meta_range: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; meta_range: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; meta_range: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/metadata/range/:range': {
      $get:
        | {
            input: { param: { repository: string; range: string } }
            output: StorageURI
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; range: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; range: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; range: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; range: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; range: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/gc/rules/set_allowed': {
      $get:
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/gc/rules': {
      $get:
        | {
            input: { param: { repository: string } }
            output: GarbageCollectionRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: GarbageCollectionRulesInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/gc/prepare_commits': {
      $post:
        | {
            input: { param: { repository: string } }
            output: GarbageCollectionPrepareResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/gc/prepare_commits/async': {
      $post:
        | {
            input: { param: { repository: string } }
            output: TaskCreation
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/gc/prepare_commits/status': {
      $get:
        | {
            input: { param: { repository: string } } & { query: { id: string } }
            output: PrepareGarbageCollectionCommitsStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { query: { id: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { query: { id: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/gc/prepare_uncommited': {
      $post:
        | {
            input: { param: { repository: string } } & { json: PrepareGCUncommittedRequestInput }
            output: PrepareGCUncommittedResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string } } & { json: PrepareGCUncommittedRequestInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: PrepareGCUncommittedRequestInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: PrepareGCUncommittedRequestInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } } & { json: PrepareGCUncommittedRequestInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: PrepareGCUncommittedRequestInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: PrepareGCUncommittedRequestInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branch_protection/set_allowed': {
      $get:
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/branch_protection': {
      $get:
        | {
            input: { param: { repository: string } }
            output: BranchProtectionRule[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { repository: string } } & { json: BranchProtectionRuleInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } } & { json: BranchProtectionRuleInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: BranchProtectionRuleInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: BranchProtectionRuleInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: BranchProtectionRuleInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: BranchProtectionRuleInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $delete:
        | {
            input: { param: { repository: string } } & { json: { pattern: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repository: string } } & { json: { pattern: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: { pattern: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: { pattern: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: { pattern: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: { pattern: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/pulls': {
      $get:
        | {
            input: { param: { repository: string } } & {
              query: {
                prefix?: string
                after?: string
                amount?: unknown
                status?: 'open' | 'closed' | 'all'
              }
            }
            output: PullRequestsList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string } } & {
              query: {
                prefix?: string
                after?: string
                amount?: unknown
                status?: 'open' | 'closed' | 'all'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & {
              query: {
                prefix?: string
                after?: string
                amount?: unknown
                status?: 'open' | 'closed' | 'all'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & {
              query: {
                prefix?: string
                after?: string
                amount?: unknown
                status?: 'open' | 'closed' | 'all'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & {
              query: {
                prefix?: string
                after?: string
                amount?: unknown
                status?: 'open' | 'closed' | 'all'
              }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & {
              query: {
                prefix?: string
                after?: string
                amount?: unknown
                status?: 'open' | 'closed' | 'all'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { repository: string } } & { json: PullRequestCreationInput }
            output: PullRequestCreationResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repository: string } } & { json: PullRequestCreationInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string } } & { json: PullRequestCreationInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string } } & { json: PullRequestCreationInput }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string } } & { json: PullRequestCreationInput }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string } } & { json: PullRequestCreationInput }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string } } & { json: PullRequestCreationInput }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string } } & { json: PullRequestCreationInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/pulls/:pull_request': {
      $get:
        | {
            input: { param: { repository: string; pull_request: string } }
            output: PullRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { repository: string; pull_request: string } } & {
              json: PullRequestBasicInput
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { repository: string; pull_request: string } } & {
              json: PullRequestBasicInput
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; pull_request: string } } & {
              json: PullRequestBasicInput
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; pull_request: string } } & {
              json: PullRequestBasicInput
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; pull_request: string } } & {
              json: PullRequestBasicInput
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; pull_request: string } } & {
              json: PullRequestBasicInput
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; pull_request: string } } & {
              json: PullRequestBasicInput
            }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:repository/pulls/:pull_request/merge': {
      $put:
        | {
            input: { param: { repository: string; pull_request: string } }
            output: MergeResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: MergeResult
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: Error
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { repository: string; pull_request: string } }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & { '/healthcheck': { $get: { input: {}; output: {}; outputFormat: string; status: 204 } } } & {
    '/config': {
      $get:
        | { input: {}; output: Config; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
    }
  } & {
    '/config/version': {
      $get:
        | { input: {}; output: VersionConfig; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
    }
  } & {
    '/config/storage': {
      $get:
        | { input: {}; output: StorageConfig; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
    }
  } & {
    '/config/garbage-collection': {
      $get:
        | { input: {}; output: GarbageCollectionConfig; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
    }
  } & {
    '/statistics': {
      $post:
        | { input: { json: StatsEventsListInput }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { json: StatsEventsListInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: StatsEventsListInput }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | { input: { json: StatsEventsListInput }; output: {}; outputFormat: string; status: 429 }
        | {
            input: { json: StatsEventsListInput }
            output: Error
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/usage-report/summary': {
      $get:
        | { input: {}; output: InstallationUsageReport; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 404 }
        | { input: {}; output: {}; outputFormat: string; status: 429 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 200 }
    }
  },
  '/'
>
export default routes
