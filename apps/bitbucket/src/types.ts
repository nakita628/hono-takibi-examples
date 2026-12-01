type Error = {
  type: string
  error?: { message: string; detail?: string; data?: { [key: string]: unknown } }
}
type SubjectTypes = {
  repository?: { links?: { events?: { href?: string; name?: string } } }
  workspace?: { links?: { events?: { href?: string; name?: string } } }
}
type HookEvent = {
  event?:
    | 'issue:comment_created'
    | 'issue:created'
    | 'issue:updated'
    | 'pipeline:span_created'
    | 'project:updated'
    | 'pullrequest:approved'
    | 'pullrequest:changes_request_created'
    | 'pullrequest:changes_request_removed'
    | 'pullrequest:comment_created'
    | 'pullrequest:comment_deleted'
    | 'pullrequest:comment_reopened'
    | 'pullrequest:comment_resolved'
    | 'pullrequest:comment_updated'
    | 'pullrequest:created'
    | 'pullrequest:fulfilled'
    | 'pullrequest:push'
    | 'pullrequest:rejected'
    | 'pullrequest:unapproved'
    | 'pullrequest:updated'
    | 'repo:commit_comment_created'
    | 'repo:commit_status_created'
    | 'repo:commit_status_updated'
    | 'repo:created'
    | 'repo:deleted'
    | 'repo:fork'
    | 'repo:imported'
    | 'repo:push'
    | 'repo:transfer'
    | 'repo:updated'
  category?: string
  label?: string
  description?: string
}
type PaginatedHookEvents = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: HookEvent[]
}
type Object = { type: string }
type Link = { href?: string; name?: string }
type AccountLinks = { avatar?: Link }
type Account = Object & {
  links?: AccountLinks
  created_on?: string
  display_name?: string
  uuid?: string
}
type TeamLinks = AccountLinks & {
  self?: Link
  html?: Link
  members?: Link
  projects?: Link
  repositories?: Link
}
type Team = Account & { links?: TeamLinks }
type Project = Object & {
  links?: { html?: { href?: string; name?: string }; avatar?: { href?: string; name?: string } }
  uuid?: string
  key?: string
  owner?: Team
  name?: string
  description?: string
  is_private?: boolean
  created_on?: string
  updated_on?: string
  has_publicly_visible_repos?: boolean
  enforced_signed_commits?: boolean
}
type Author = Object & { raw?: string; user?: Account }
type Committer = Object & { raw?: string; user?: Account }
type BaseCommit = Object & {
  hash?: string
  date?: string
  author?: Author
  committer?: Committer
  message?: string
  summary?: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
  parents?: BaseCommit[]
}
type Participant = Object & {
  user?: Account
  role?: 'PARTICIPANT' | 'REVIEWER'
  approved?: boolean
  state?: 'approved' | 'changes_requested' | null
  participated_on?: string
}
type Commit = BaseCommit & { repository?: Repository; participants?: Participant[] }
type Ref = {
  type: string
  links?: {
    self?: { href?: string; name?: string }
    commits?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
  }
  name?: string
  target?: Commit
}
type Branch = Ref & {
  merge_strategies?: (
    | 'merge_commit'
    | 'squash'
    | 'fast_forward'
    | 'squash_fast_forward'
    | 'rebase_fast_forward'
    | 'rebase_merge'
  )[]
  default_merge_strategy?: string
}
type Repository = Object & {
  links?: {
    self?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    avatar?: { href?: string; name?: string }
    pullrequests?: { href?: string; name?: string }
    commits?: { href?: string; name?: string }
    forks?: { href?: string; name?: string }
    watchers?: { href?: string; name?: string }
    downloads?: { href?: string; name?: string }
    clone?: { href?: string; name?: string }[]
    hooks?: { href?: string; name?: string }
  }
  uuid?: string
  full_name?: string
  is_private?: boolean
  parent?: Repository
  scm?: 'git'
  owner?: Account
  name?: string
  description?: string
  created_on?: string
  updated_on?: string
  size?: number
  language?: string
  has_issues?: boolean
  has_wiki?: boolean
  fork_policy?: 'allow_forks' | 'no_public_forks' | 'no_forks'
  enforced_signed_commits?: boolean
  project?: Project
  mainbranch?: Branch
}
type PaginatedRepositories = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Repository[]
}
type Workspace = Object & {
  links?: {
    avatar?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    members?: { href?: string; name?: string }
    owners?: { href?: string; name?: string }
    projects?: { href?: string; name?: string }
    repositories?: { href?: string; name?: string }
    snippets?: { href?: string; name?: string }
    self?: { href?: string; name?: string }
  }
  uuid?: string
  name?: string
  slug?: string
  is_private?: boolean
  is_personal?: boolean
  enforced_signed_commits?: boolean
  is_privacy_enforced?: boolean
  forking_mode?: 'allow_forks' | 'internal_only'
  created_on?: string
  updated_on?: string
}
type Group = Object & {
  links?: { self?: { href?: string; name?: string }; html?: { href?: string; name?: string } }
  owner?: Account
  workspace?: Workspace
  name?: string
  slug?: string
  full_slug?: string
}
type Branchrestriction = Object & {
  links?: { self?: { href?: string; name?: string } }
  id?: number
  kind:
    | 'push'
    | 'delete'
    | 'force'
    | 'restrict_merges'
    | 'require_tasks_to_be_completed'
    | 'require_approvals_to_merge'
    | 'require_review_group_approvals_to_merge'
    | 'require_default_reviewer_approvals_to_merge'
    | 'require_no_changes_requested'
    | 'require_passing_builds_to_merge'
    | 'require_commits_behind'
    | 'reset_pullrequest_approvals_on_change'
    | 'smart_reset_pullrequest_approvals'
    | 'reset_pullrequest_changes_requested_on_change'
    | 'require_all_dependencies_merged'
    | 'enforce_merge_checks'
    | 'allow_auto_merge_when_builds_pass'
    | 'require_all_comments_resolved'
  branch_match_kind: 'branching_model' | 'glob'
  branch_type?: 'feature' | 'bugfix' | 'release' | 'hotfix' | 'development' | 'production'
  pattern: string
  pipelines_source_branches?: string[]
  value?: number
  users?: Account[]
  groups?: Group[]
}
type PaginatedBranchrestrictions = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Branchrestriction[]
}
type BranchingModel = Object & {
  branch_types?: { kind: 'feature' | 'bugfix' | 'release' | 'hotfix'; prefix: string }[]
  development?: { branch?: Branch; name: string; use_mainbranch: boolean }
  production?: { branch?: Branch; name: string; use_mainbranch: boolean }
}
type BranchingModelSettings = Object & {
  links?: { self?: { href?: string; name?: string } }
  branch_types?: {
    enabled?: boolean
    kind: 'feature' | 'bugfix' | 'release' | 'hotfix'
    prefix?: string
  }[]
  development?: { is_valid?: boolean; name?: string; use_mainbranch?: boolean }
  production?: { is_valid?: boolean; name?: string; use_mainbranch?: boolean; enabled?: boolean }
}
type Comment = Object & {
  id?: bigint
  created_on?: string
  updated_on?: string
  content?: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
  user?: Account
  deleted?: boolean
  parent?: Comment
  inline?: { from?: number; to?: number; start_from?: number; start_to?: number; path: string }
  links?: {
    self?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    code?: { href?: string; name?: string }
  }
}
type CommitComment = Comment & { commit?: Commit }
type PaginatedCommitComments = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: CommitComment[]
}
type ApplicationProperty = { _attributes?: ('public' | 'read_only')[] }
type PullrequestEndpoint = {
  repository?: Repository
  branch?: {
    name?: string
    merge_strategies?: (
      | 'merge_commit'
      | 'squash'
      | 'fast_forward'
      | 'squash_fast_forward'
      | 'rebase_fast_forward'
      | 'rebase_merge'
    )[]
    default_merge_strategy?: string
  }
  commit?: { hash?: string }
}
type Pullrequest = Object & {
  links?: {
    self?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    commits?: { href?: string; name?: string }
    approve?: { href?: string; name?: string }
    diff?: { href?: string; name?: string }
    diffstat?: { href?: string; name?: string }
    comments?: { href?: string; name?: string }
    activity?: { href?: string; name?: string }
    merge?: { href?: string; name?: string }
    decline?: { href?: string; name?: string }
    mergeability_checks?: { href?: string; name?: string }
  }
  id?: number
  title?: string
  rendered?: {
    title?: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
    description?: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
    reason?: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
  }
  summary?: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
  state?: 'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'
  author?: Account
  source?: PullrequestEndpoint
  destination?: PullrequestEndpoint
  merge_commit?: { hash?: string }
  comment_count?: number
  task_count?: number
  close_source_branch?: boolean
  closed_by?: Account
  reason?: string
  created_on?: string
  updated_on?: string
  reviewers?: Account[]
  participants?: Participant[]
  draft?: boolean
  queued?: boolean
}
type PaginatedPullrequests = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Pullrequest[]
}
type ReportData = {
  type?: 'BOOLEAN' | 'DATE' | 'DURATION' | 'LINK' | 'NUMBER' | 'PERCENTAGE' | 'TEXT'
  title?: string
  value?: { [key: string]: unknown }
}
type Report = Object & {
  uuid?: string
  title?: string
  details?: string
  external_id?: string
  reporter?: string
  link?: string
  remote_link_enabled?: boolean
  logo_url?: string
  report_type?: 'SECURITY' | 'COVERAGE' | 'TEST' | 'BUG'
  result?: 'PASSED' | 'FAILED' | 'PENDING'
  data?: ReportData[]
  created_on?: string
  updated_on?: string
}
type PaginatedReports = {
  page?: number
  values?: Report[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type ReportAnnotation = Object & {
  external_id?: string
  uuid?: string
  annotation_type?: 'VULNERABILITY' | 'CODE_SMELL' | 'BUG'
  path?: string
  line?: number
  summary?: string
  details?: string
  result?: 'PASSED' | 'FAILED' | 'SKIPPED' | 'IGNORED'
  severity?: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  link?: string
  created_on?: string
  updated_on?: string
}
type PaginatedAnnotations = {
  page?: number
  values?: ReportAnnotation[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type Commitstatus = Object & {
  links?: { self?: { href?: string; name?: string }; commit?: { href?: string; name?: string } }
  key: string
  refname?: string
  url?: string
  state: 'FAILED' | 'INPROGRESS' | 'STOPPED' | 'SUCCESSFUL'
  name?: string
  description?: string
  created_on?: string
  updated_on?: string
}
type PaginatedCommitstatuses = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Commitstatus[]
}
type PaginatedChangeset = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: BaseCommit[]
}
type PaginatedAccounts = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Account[]
}
type DeployKey = Object & {
  key?: string
  repository?: Repository
  comment?: string
  label?: string
  added_on?: string
  last_used?: string
  links?: { self?: { href?: string; name?: string } }
  owner?: Account
}
type PaginatedDeployKeys = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: DeployKey[]
}
type DeploymentState = Object & { [key: string]: unknown }
type DeploymentEnvironment = Object & { uuid?: string; name?: string }
type DeploymentRelease = Object & {
  uuid?: string
  name?: string
  url?: string
  commit?: Commit
  created_on?: string
}
type Deployment = Object & {
  uuid?: string
  state?: DeploymentState
  environment?: DeploymentEnvironment
  release?: DeploymentRelease
}
type PaginatedDeployments = {
  page?: number
  values?: Deployment[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type DeploymentVariable = Object & {
  uuid?: string
  key?: string
  value?: string
  secured?: boolean
}
type PaginatedDeploymentVariable = {
  page?: number
  values?: DeploymentVariable[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type CommitFile = {
  type: string
  path?: string
  commit?: Commit
  attributes?: 'link' | 'executable' | 'subrepository' | 'binary' | 'lfs'
  escaped_path?: string
}
type Diffstat = {
  type: string
  status?: 'added' | 'removed' | 'modified' | 'renamed'
  lines_added?: number
  lines_removed?: number
  old?: CommitFile
  new?: CommitFile
}
type PaginatedDiffstats = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Diffstat[]
}
type EffectiveRepoBranchingModel = Object & {
  branch_types?: { kind: 'feature' | 'bugfix' | 'release' | 'hotfix'; prefix: string }[]
  development?: { branch?: Branch; name: string; use_mainbranch: boolean }
  production?: { branch?: Branch; name: string; use_mainbranch: boolean }
}
type UserLinks = AccountLinks & { self?: Link; html?: Link; repositories?: Link }
type User = Account & {
  links?: UserLinks
  account_id?: string
  account_status?: string
  has_2fa_enabled?: boolean
  nickname?: string
  is_staff?: boolean
}
type DefaultReviewerAndType = { type: string; reviewer_type?: string; user?: User }
type PaginatedDefaultReviewerAndType = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: DefaultReviewerAndType[]
}
type PaginatedEnvironments = {
  page?: number
  values?: DeploymentEnvironment[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type FileConflict = {
  type: string
  path?: string
  scenario?:
    | 'delete_modify'
    | 'modify_delete'
    | 'content'
    | 'binary'
    | 'flags'
    | 'mode'
    | 'type'
    | 'symlink'
    | 'directory_file'
    | 'file_directory'
    | 'add_rename'
    | 'rename_add'
    | 'delete_rename'
    | 'rename_delete'
    | 'rename'
    | 'subrepo'
    | 'unknown'
  message?: string
}
type PaginatedFileConflicts = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: FileConflict[]
}
type PaginatedFiles = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: CommitFile[]
}
type WebhooksSubscriptionLink = { href?: string }
type WebhooksSubscriptionLinks = { self?: WebhooksSubscriptionLink }
type WebhookSubscription = Object & {
  uuid?: string
  url?: string
  description?: string
  subject_type?: 'repository' | 'workspace'
  subject?: Object
  active?: boolean
  created_at?: string
  events?: (
    | 'issue:comment_created'
    | 'issue:created'
    | 'issue:updated'
    | 'pipeline:span_created'
    | 'project:updated'
    | 'pullrequest:approved'
    | 'pullrequest:changes_request_created'
    | 'pullrequest:changes_request_removed'
    | 'pullrequest:comment_created'
    | 'pullrequest:comment_deleted'
    | 'pullrequest:comment_reopened'
    | 'pullrequest:comment_resolved'
    | 'pullrequest:comment_updated'
    | 'pullrequest:created'
    | 'pullrequest:fulfilled'
    | 'pullrequest:push'
    | 'pullrequest:rejected'
    | 'pullrequest:unapproved'
    | 'pullrequest:updated'
    | 'repo:commit_comment_created'
    | 'repo:commit_status_created'
    | 'repo:commit_status_updated'
    | 'repo:created'
    | 'repo:deleted'
    | 'repo:fork'
    | 'repo:imported'
    | 'repo:push'
    | 'repo:transfer'
    | 'repo:updated'
  )[]
  secret_set?: boolean
  secret?: string
  links?: WebhooksSubscriptionLinks
}
type PaginatedWebhookSubscriptions = {
  values?: WebhookSubscription[]
  pagelen?: number
  next?: string
}
type MergeQueue = Object & { uuid: string; name: string; state: string }
type PaginatedMergeQueues = {
  page?: number
  size?: number
  pagelen?: number
  values?: MergeQueue[]
}
type MergeQueueReference = { type?: 'merge_queue'; uuid?: string }
type PipelineTarget = Object & { [key: string]: unknown }
type PipelineTrigger = Object & { [key: string]: unknown }
type PipelineState = Object & { [key: string]: unknown }
type PipelineVariable = Object & { uuid?: string; key?: string; value?: string; secured?: boolean }
type PipelineConfigurationSource = { source: string; uri: string }
type PipelinesLinksSectionHref = Object & { href?: string }
type PipelinesPipelineLinks = Object & {
  self?: PipelinesLinksSectionHref
  steps?: PipelinesLinksSectionHref
}
type Pipeline = Object & {
  uuid?: string
  build_number?: number
  creator?: Account
  repository?: Repository
  target?: PipelineTarget
  trigger?: PipelineTrigger
  state?: PipelineState
  variables?: PipelineVariable[]
  created_on?: string
  completed_on?: string
  build_seconds_used?: number
  configuration_sources?: PipelineConfigurationSource[]
  links?: PipelinesPipelineLinks
}
type MergeQueuePullrequest = {
  type?: 'queued_pullrequest'
  status?: 'QUEUED' | 'PROCESSING' | 'AWAITING_MERGE' | 'MERGE_IN_PROGRESS' | 'REMOVING' | 'UNKNOWN'
  rank?: number
  queued_on?: string
  last_activity_on?: string
  merge_queue?: MergeQueueReference
  pipeline?: Pipeline
  pullrequest?: Pullrequest
}
type PaginatedMergeQueuePullrequests = {
  page?: number
  size?: number
  pagelen?: number
  values?: MergeQueuePullrequest[]
}
type RepositoryInheritanceState = { type: string; override_settings?: { [key: string]: unknown } }
type RepositoryGroupPermission = {
  type: string
  links?: { self?: { href?: string; name?: string } }
  permission?: 'read' | 'write' | 'admin' | 'none'
  group?: Group
  repository?: Repository
}
type PaginatedRepositoryGroupPermissions = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: RepositoryGroupPermission[]
}
type BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema = {
  permission: 'read' | 'write' | 'admin'
}
type RepositoryUserPermission = {
  type: string
  permission?: 'read' | 'write' | 'admin' | 'none'
  user?: User
  repository?: Repository
  links?: { self?: { href?: string; name?: string } }
}
type PaginatedRepositoryUserPermissions = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: RepositoryUserPermission[]
}
type PaginatedPipelines = {
  page?: number
  values?: Pipeline[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type PipelineCache = Object & {
  uuid?: string
  pipeline_uuid?: string
  step_uuid?: string
  name?: string
  key_hash?: string
  path?: string
  file_size_bytes?: number
  created_on?: string
}
type PaginatedPipelineCaches = {
  page?: number
  values?: PipelineCache[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type PipelineCacheContentUri = { uri?: string }
type PipelineRunnerVersion = Object & { version?: string; current?: string }
type PipelineRunnerState = Object & {
  status?: 'UNREGISTERED' | 'ONLINE' | 'OFFLINE' | 'DISABLED' | 'ENABLED' | 'UNHEALTHY'
  version?: PipelineRunnerVersion
  updated_on?: string
  cordoned?: boolean
}
type PipelineRunnerOauthClient = Object & {
  id?: string
  secret?: string
  token_endpoint?: string
  audience?: string
}
type PipelineRunner = Object & {
  uuid?: string
  name?: string
  labels?: string[]
  state?: PipelineRunnerState
  created_on?: string
  updated_on?: string
  oauth_client?: PipelineRunnerOauthClient
}
type PaginatedPipelineRunners = {
  page?: number
  values?: PipelineRunner[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type PipelineStepState = Object & { [key: string]: unknown }
type PipelineImage = { name?: string; username?: string; password?: string; email?: string }
type PipelineCommand = { name?: string; command?: string }
type PipelineStep = Object & {
  uuid?: string
  started_on?: string
  completed_on?: string
  state?: PipelineStepState
  image?: PipelineImage
  setup_commands?: PipelineCommand[]
  script_commands?: PipelineCommand[]
}
type PaginatedPipelineSteps = {
  page?: number
  values?: PipelineStep[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type PipelinesConfig = Object & { enabled?: boolean; repository?: Repository }
type PipelineBuildNumber = Object & { next?: number }
type PipelineSelector = Object & {
  type?: 'branches' | 'tags' | 'bookmarks' | 'default' | 'custom'
  pattern?: string
}
type PipelineSchedulePostRequestBody = Object & {
  target: { selector: PipelineSelector; ref_name: string; ref_type: 'branch' }
  enabled?: boolean
  cron_pattern: string
}
type PipelineRefTarget = PipelineTarget & {
  ref_type?: 'branch' | 'tag' | 'named_branch' | 'bookmark'
  ref_name?: string
  commit?: Commit
  selector?: PipelineSelector
}
type PipelineSchedule = Object & {
  uuid?: string
  enabled?: boolean
  target?: PipelineRefTarget
  cron_pattern?: string
  created_on?: string
  updated_on?: string
}
type PaginatedPipelineSchedules = {
  page?: number
  values?: PipelineSchedule[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type PipelineSchedulePutRequestBody = Object & { enabled?: boolean }
type PipelineScheduleExecution = Object & { [key: string]: unknown }
type PaginatedPipelineScheduleExecutions = {
  page?: number
  values?: PipelineScheduleExecution[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type PipelineSshKeyPair = Object & { private_key?: string; public_key?: string }
type PipelineSshPublicKey = Object & {
  key_type?: string
  key?: string
  md5_fingerprint?: string
  sha256_fingerprint?: string
}
type PipelineKnownHost = Object & {
  uuid?: string
  hostname?: string
  public_key?: PipelineSshPublicKey
}
type PaginatedPipelineKnownHosts = {
  page?: number
  values?: PipelineKnownHost[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type PaginatedPipelineVariables = {
  page?: number
  values?: PipelineVariable[]
  size?: number
  pagelen?: number
  next?: string
  previous?: string
}
type CommentResolution = { type: string; user?: Account; created_on?: string }
type PullrequestComment = Comment & {
  pullrequest?: Pullrequest
  resolution?: CommentResolution
  pending?: boolean
}
type PaginatedPullrequestComments = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: PullrequestComment[]
}
type PullrequestMergeParameters = {
  type: string
  message?: string
  close_source_branch?: boolean
  merge_strategy?:
    | 'merge_commit'
    | 'squash'
    | 'fast_forward'
    | 'squash_fast_forward'
    | 'rebase_fast_forward'
    | 'rebase_merge'
}
type PullrequestMergeabilityCheck = {
  type:
    | 'pullrequest_state_check'
    | 'current_user_permission_check'
    | 'git_mergeability_check'
    | 'standard_merge_check'
    | 'custom_pre_merge_check'
    | 'custom_on_merge_check'
    | 'merge_queue_check'
  status: 'PASSED' | 'FAILED' | 'PENDING' | 'SKIPPED' | 'UNKNOWN'
  required: boolean
  blocking: boolean
}
type PullrequestMergeabilityChecks = { size?: number; values: PullrequestMergeabilityCheck[] }
type Task = {
  id?: bigint
  created_on: string
  updated_on: string
  state: 'RESOLVED' | 'UNRESOLVED'
  content: { raw?: string; markup?: 'markdown' | 'creole' | 'plaintext'; html?: string }
  creator: Account
  pending?: boolean
  resolved_on?: string
  resolved_by?: Account
}
type PullrequestTask = Task & {
  links?: { self?: { href?: string; name?: string }; html?: { href?: string; name?: string } }
}
type PullrequestCommentTask = PullrequestTask & { comment?: Comment }
type PaginatedTasks = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: PullrequestCommentTask[]
}
type PullrequestTaskCreate = { content: { raw: string }; comment?: Comment; pending?: boolean }
type PullrequestTaskUpdate = { content?: { raw: string }; state?: 'RESOLVED' | 'UNRESOLVED' }
type PaginatedRefs = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Ref[]
}
type PaginatedBranches = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Branch[]
}
type Tag = Ref & { message?: string; date?: string; tagger?: Author }
type PaginatedTags = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Tag[]
}
type Treeentry = { type: string; path?: string; commit?: Commit }
type PaginatedTreeentries = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Treeentry[]
}
type Snippet = Object & {
  id?: number
  title?: string
  scm?: 'git'
  created_on?: string
  updated_on?: string
  owner?: Account
  creator?: Account
  is_private?: boolean
}
type PaginatedSnippets = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Snippet[]
}
type SnippetComment = Object & {
  links?: { self?: { href?: string; name?: string }; html?: { href?: string; name?: string } }
  snippet?: Snippet
}
type PaginatedSnippetComments = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: SnippetComment[]
}
type SnippetCommit = BaseCommit & {
  links?: {
    self?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    diff?: { href?: string; name?: string }
  }
  snippet?: Snippet
}
type PaginatedSnippetCommit = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: SnippetCommit[]
}
type WorkspaceBase = Object & {
  links?: { avatar?: { href?: string; name?: string }; self?: { href?: string; name?: string } }
  uuid?: string
  slug?: string
}
type WorkspaceAccess = Object & { administrator?: boolean; workspace?: WorkspaceBase }
type PaginatedWorkspaceAccess = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: WorkspaceAccess[]
}
type WorkspaceMembership = Object & {
  links?: { self?: { href?: string; name?: string } }
  user?: Account
  workspace?: Workspace
}
type RepositoryPermission = {
  type: string
  permission?: 'read' | 'write' | 'admin' | 'none'
  user?: User
  repository?: Repository
}
type PaginatedRepositoryPermissions = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: RepositoryPermission[]
}
type GPGAccountKey = Object & {
  owner?: Account
  key?: string
  key_id?: string
  fingerprint?: string
  parent_fingerprint?: string
  name?: string
  expires_on?: string
  created_on?: string
  added_on?: string
  last_used?: string
  subkeys?: GPGAccountKey[]
  links?: { self?: { href?: string; name?: string } }
}
type PaginatedGpgUserKeys = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: GPGAccountKey[]
}
type SshKey = Object & {
  uuid?: string
  key?: string
  comment?: string
  label?: string
  created_on?: string
  last_used?: string
  links?: { self?: { href?: string; name?: string } }
}
type SshAccountKey = SshKey & { owner?: Account; expires_on?: string; fingerprint?: string }
type PaginatedSshUserKeys = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: SshAccountKey[]
}
type PaginatedWorkspaceMemberships = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: WorkspaceMembership[]
}
type PaginatedProjects = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: Project[]
}
type ProjectBranchingModel = Object & {
  branch_types?: { kind: 'feature' | 'bugfix' | 'release' | 'hotfix'; prefix: string }[]
  development?: { name: string; use_mainbranch: boolean }
  production?: { name: string; use_mainbranch: boolean }
}
type ProjectDeployKey = Object & {
  key?: string
  project?: Project
  comment?: string
  label?: string
  added_on?: string
  last_used?: string
  links?: { self?: { href?: string; name?: string } }
  created_by?: Account
}
type PaginatedProjectDeployKeys = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: ProjectDeployKey[]
}
type ProjectGroupPermission = {
  type: string
  links?: { self?: { href?: string; name?: string } }
  permission?: 'read' | 'write' | 'create-repo' | 'admin' | 'none'
  group?: Group
  project?: Project
}
type PaginatedProjectGroupPermissions = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: ProjectGroupPermission[]
}
type BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema = {
  permission: 'read' | 'write' | 'create-repo' | 'admin'
}
type ProjectUserPermission = {
  type: string
  links?: { self?: { href?: string; name?: string } }
  permission?: 'read' | 'write' | 'create-repo' | 'admin' | 'none'
  user?: User
  project?: Project
}
type PaginatedProjectUserPermissions = {
  size?: number
  page?: number
  pagelen?: number
  next?: string
  previous?: string
  values?: ProjectUserPermission[]
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/addon': {
      $delete:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 403 }
      $put:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 400 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/addon/:addon_key/client-key': {
      $get:
        | { input: { param: { addon_key: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { addon_key: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { addon_key: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { addon_key: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/hook_events': { $get: { input: {}; output: SubjectTypes; outputFormat: 'json'; status: 200 } }
  } & {
    '/hook_events/:subject_type': {
      $get:
        | {
            input: { param: { subject_type: 'repository' | 'workspace' } }
            output: PaginatedHookEvents
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subject_type: 'repository' | 'workspace' } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace': {
      $get:
        | {
            input: { param: { workspace: string } } & {
              query: {
                role?: 'admin' | 'contributor' | 'member' | 'owner'
                q?: string
                sort?: string
              }
            }
            output: PaginatedRepositories
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } } & {
              query: {
                role?: 'admin' | 'contributor' | 'member' | 'owner'
                q?: string
                sort?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace: string } } & {
              query: {
                role?: 'admin' | 'contributor' | 'member' | 'owner'
                q?: string
                sort?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 410
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug': {
      $delete:
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { redirect_to?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { redirect_to?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { redirect_to?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Repository
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Repository }
            output: Repository
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Repository }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Repository }
            output: Error
            outputFormat: 'json'
            status: 401
          }
      $put:
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Repository }
            output: Repository
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Repository }
            output: Repository
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Repository }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Repository }
            output: Error
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/branch-restrictions': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { kind?: string; pattern?: string }
            }
            output: PaginatedBranchrestrictions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { kind?: string; pattern?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { kind?: string; pattern?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { kind?: string; pattern?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Branchrestriction }
            output: Branchrestriction
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Branchrestriction }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Branchrestriction }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Branchrestriction }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/branch-restrictions/:id': {
      $delete:
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } }
            output: Branchrestriction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } } & {
              json: Branchrestriction
            }
            output: Branchrestriction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } } & {
              json: Branchrestriction
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } } & {
              json: Branchrestriction
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string; repo_slug: string; workspace: string } } & {
              json: Branchrestriction
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/branching-model': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: BranchingModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/branching-model/settings': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: BranchingModelSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: BranchingModelSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit': {
      $get:
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } }
            output: Commit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/approve': {
      $delete:
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } }
            output: Participant
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/comments': {
      $get: {
        input: { param: { commit: string; repo_slug: string; workspace: string } } & {
          query: { q?: string; sort?: string }
        }
        output: PaginatedCommitComments
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } } & {
              json: CommitComment
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } } & {
              json: CommitComment
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } } & {
              json: CommitComment
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/comments/:comment_id': {
      $delete:
        | {
            input: {
              param: { comment_id: unknown; commit: string; repo_slug: string; workspace: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: { comment_id: unknown; commit: string; repo_slug: string; workspace: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
      $get: {
        input: {
          param: { comment_id: unknown; commit: string; repo_slug: string; workspace: string }
        }
        output: CommitComment
        outputFormat: 'json'
        status: 200
      }
      $put:
        | {
            input: {
              param: { comment_id: unknown; commit: string; repo_slug: string; workspace: string }
            } & { json: CommitComment }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              param: { comment_id: unknown; commit: string; repo_slug: string; workspace: string }
            } & { json: CommitComment }
            output: {}
            outputFormat: string
            status: 400
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/properties/:app_key/:property_name': {
      $put: {
        input: {
          param: {
            workspace: string
            repo_slug: string
            commit: string
            app_key: string
            property_name: string
          }
        } & { json: ApplicationProperty }
        output: {}
        outputFormat: string
        status: 204
      }
      $delete: {
        input: {
          param: {
            workspace: string
            repo_slug: string
            commit: string
            app_key: string
            property_name: string
          }
        }
        output: {}
        outputFormat: string
        status: 204
      }
      $get: {
        input: {
          param: {
            workspace: string
            repo_slug: string
            commit: string
            app_key: string
            property_name: string
          }
        }
        output: ApplicationProperty
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/pullrequests': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; commit: string } } & {
              query: { page?: unknown; pagelen?: unknown }
            }
            output: PaginatedPullrequests
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; commit: string } } & {
              query: { page?: unknown; pagelen?: unknown }
            }
            output: PaginatedPullrequests
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { workspace: string; repo_slug: string; commit: string } } & {
              query: { page?: unknown; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/reports': {
      $get: {
        input: { param: { workspace: string; repo_slug: string; commit: string } }
        output: PaginatedReports
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId': {
      $put:
        | {
            input: {
              param: { workspace: string; repo_slug: string; commit: string; reportId: string }
            } & { json: Report }
            output: Report
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { workspace: string; repo_slug: string; commit: string; reportId: string }
            } & { json: Report }
            output: Error
            outputFormat: 'json'
            status: 400
          }
      $get:
        | {
            input: {
              param: { workspace: string; repo_slug: string; commit: string; reportId: string }
            }
            output: Report
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { workspace: string; repo_slug: string; commit: string; reportId: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete: {
        input: { param: { workspace: string; repo_slug: string; commit: string; reportId: string } }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations': {
      $get: {
        input: { param: { workspace: string; repo_slug: string; commit: string; reportId: string } }
        output: PaginatedAnnotations
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: {
          param: { workspace: string; repo_slug: string; commit: string; reportId: string }
        } & { json: ReportAnnotation[] }
        output: ReportAnnotation[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/reports/:reportId/annotations/:annotationId': {
      $get:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                commit: string
                reportId: string
                annotationId: string
              }
            }
            output: ReportAnnotation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                commit: string
                reportId: string
                annotationId: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                commit: string
                reportId: string
                annotationId: string
              }
            } & { json: ReportAnnotation }
            output: ReportAnnotation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                commit: string
                reportId: string
                annotationId: string
              }
            } & { json: ReportAnnotation }
            output: Error
            outputFormat: 'json'
            status: 400
          }
      $delete: {
        input: {
          param: {
            workspace: string
            repo_slug: string
            commit: string
            reportId: string
            annotationId: string
          }
        }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses': {
      $get:
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } } & {
              query: { refname?: string; q?: string; sort?: string }
            }
            output: PaginatedCommitstatuses
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } } & {
              query: { refname?: string; q?: string; sort?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } } & {
              query: { refname?: string; q?: string; sort?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build': {
      $post:
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } } & {
              json: Commitstatus
            }
            output: Commitstatus
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } } & {
              json: Commitstatus
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { commit: string; repo_slug: string; workspace: string } } & {
              json: Commitstatus
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commit/:commit/statuses/build/:key': {
      $get:
        | {
            input: { param: { commit: string; key: string; repo_slug: string; workspace: string } }
            output: Commitstatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { commit: string; key: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { commit: string; key: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: {
              param: { commit: string; key: string; repo_slug: string; workspace: string }
            } & { json: Commitstatus }
            output: Commitstatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { commit: string; key: string; repo_slug: string; workspace: string }
            } & { json: Commitstatus }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: {
              param: { commit: string; key: string; repo_slug: string; workspace: string }
            } & { json: Commitstatus }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commits': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: PaginatedChangeset
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: PaginatedChangeset
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/commits/:revision': {
      $get:
        | {
            input: { param: { repo_slug: string; revision: string; workspace: string } }
            output: PaginatedChangeset
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; revision: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { repo_slug: string; revision: string; workspace: string } }
            output: PaginatedChangeset
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; revision: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/default-reviewers': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: PaginatedAccounts
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/default-reviewers/:target_username': {
      $delete:
        | {
            input: { param: { repo_slug: string; target_username: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repo_slug: string; target_username: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; target_username: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { repo_slug: string; target_username: string; workspace: string } }
            output: Account
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; target_username: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; target_username: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { repo_slug: string; target_username: string; workspace: string } }
            output: Account
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; target_username: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repo_slug: string; target_username: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; target_username: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/deploy-keys': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: PaginatedDeployKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: DeployKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/deploy-keys/:key_id': {
      $delete:
        | {
            input: { param: { key_id: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { key_id: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { key_id: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { key_id: string; repo_slug: string; workspace: string } }
            output: DeployKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key_id: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { key_id: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { key_id: string; repo_slug: string; workspace: string } }
            output: DeployKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key_id: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key_id: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { key_id: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/deployments': {
      $get: {
        input: { param: { workspace: string; repo_slug: string } }
        output: PaginatedDeployments
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/deployments/:deployment_uuid': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; deployment_uuid: string } }
            output: Deployment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; deployment_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables': {
      $get: {
        input: { param: { workspace: string; repo_slug: string; environment_uuid: string } }
        output: PaginatedDeploymentVariable
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { workspace: string; repo_slug: string; environment_uuid: string } } & {
              json: DeploymentVariable
            }
            output: DeploymentVariable
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string; repo_slug: string; environment_uuid: string } } & {
              json: DeploymentVariable
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace: string; repo_slug: string; environment_uuid: string } } & {
              json: DeploymentVariable
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/deployments_config/environments/:environment_uuid/variables/:variable_uuid': {
      $put:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                environment_uuid: string
                variable_uuid: string
              }
            } & { json: DeploymentVariable }
            output: DeploymentVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                environment_uuid: string
                variable_uuid: string
              }
            } & { json: DeploymentVariable }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                environment_uuid: string
                variable_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                environment_uuid: string
                variable_uuid: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/diff/:spec': {
      $get: {
        input: { param: { repo_slug: string; spec: string; workspace: string } } & {
          query: {
            context?: unknown
            path?: string
            ignore_whitespace?: string
            binary?: string
            renames?: string
            merge?: string
            topic?: string
          }
        }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/diffstat/:spec': {
      $get: {
        input: { param: { repo_slug: string; spec: string; workspace: string } } & {
          query: {
            ignore_whitespace?: string
            merge?: string
            path?: string
            renames?: string
            topic?: string
          }
        }
        output: PaginatedDiffstats
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/downloads': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 406
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/downloads/:filename': {
      $delete:
        | {
            input: { param: { filename: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { filename: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { filename: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { filename: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { param: { filename: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { filename: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/effective-branching-model': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: EffectiveRepoBranchingModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/effective-default-reviewers': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: PaginatedDefaultReviewerAndType
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/environments': {
      $get: {
        input: { param: { workspace: string; repo_slug: string } }
        output: PaginatedEnvironments
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: DeploymentEnvironment
            }
            output: DeploymentEnvironment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: DeploymentEnvironment
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: DeploymentEnvironment
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; environment_uuid: string } }
            output: DeploymentEnvironment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; environment_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; repo_slug: string; environment_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; repo_slug: string; environment_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/environments/:environment_uuid/changes': {
      $post:
        | {
            input: { param: { workspace: string; repo_slug: string; environment_uuid: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { workspace: string; repo_slug: string; environment_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/file-conflicts/:spec': {
      $get:
        | {
            input: { param: { repo_slug: string; spec: string; workspace: string } }
            output: PaginatedFileConflicts
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; spec: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/filehistory/:commit/:path': {
      $get:
        | {
            input: {
              param: { commit: string; path: string; repo_slug: string; workspace: string }
            } & { query: { renames?: string; q?: string; sort?: string } }
            output: PaginatedFiles
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { commit: string; path: string; repo_slug: string; workspace: string }
            } & { query: { renames?: string; q?: string; sort?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/forks': {
      $get: {
        input: { param: { repo_slug: string; workspace: string } } & {
          query: { role?: 'admin' | 'contributor' | 'member' | 'owner'; q?: string; sort?: string }
        }
        output: PaginatedRepositories
        outputFormat: 'json'
        status: 200
      }
      $post: {
        input: { param: { repo_slug: string; workspace: string } } & { json: Repository }
        output: Repository
        outputFormat: 'json'
        status: 201
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/hooks': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: PaginatedWebhookSubscriptions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: WebhookSubscription
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/hooks/:uid': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; uid: string } }
            output: WebhookSubscription
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; uid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { workspace: string; repo_slug: string; uid: string } }
            output: WebhookSubscription
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; uid: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string; repo_slug: string; uid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; repo_slug: string; uid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; repo_slug: string; uid: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string; repo_slug: string; uid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/merge-base/:revspec': {
      $get:
        | {
            input: { param: { repo_slug: string; revspec: string; workspace: string } }
            output: Commit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; revspec: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; revspec: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; revspec: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/merge-queues': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              query: { target_branch?: string; page?: unknown; pagelen?: unknown }
            }
            output: PaginatedMergeQueues
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              query: { target_branch?: string; page?: unknown; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              query: { target_branch?: string; page?: unknown; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              query: { target_branch?: string; page?: unknown; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; merge_queue_uuid: string } }
            output: MergeQueue
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; merge_queue_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string; repo_slug: string; merge_queue_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace: string; repo_slug: string; merge_queue_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string; repo_slug: string; merge_queue_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; merge_queue_uuid: string } } & {
              query: { page?: unknown; pagelen?: unknown }
            }
            output: PaginatedMergeQueuePullrequests
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; merge_queue_uuid: string } } & {
              query: { page?: unknown; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string; repo_slug: string; merge_queue_uuid: string } } & {
              query: { page?: unknown; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace: string; repo_slug: string; merge_queue_uuid: string } } & {
              query: { page?: unknown; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string; repo_slug: string; merge_queue_uuid: string } } & {
              query: { page?: unknown; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/merge-queues/:merge_queue_uuid/queue/:pullrequest_id': {
      $get:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                merge_queue_uuid: string
                pullrequest_id: unknown
              }
            }
            output: MergeQueuePullrequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                merge_queue_uuid: string
                pullrequest_id: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                merge_queue_uuid: string
                pullrequest_id: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                merge_queue_uuid: string
                pullrequest_id: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                merge_queue_uuid: string
                pullrequest_id: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                merge_queue_uuid: string
                pullrequest_id: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                merge_queue_uuid: string
                pullrequest_id: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                merge_queue_uuid: string
                pullrequest_id: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                merge_queue_uuid: string
                pullrequest_id: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                merge_queue_uuid: string
                pullrequest_id: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/override-settings': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: RepositoryInheritanceState
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/patch/:spec': {
      $get: {
        input: { param: { repo_slug: string; spec: string; workspace: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/permissions-config/groups': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: PaginatedRepositoryGroupPermissions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/permissions-config/groups/:group_slug': {
      $delete:
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } }
            output: RepositoryGroupPermission
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: RepositoryGroupPermission
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { group_slug: string; repo_slug: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/permissions-config/users': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: PaginatedRepositoryUserPermissions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/permissions-config/users/:selected_user_id': {
      $delete:
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } }
            output: RepositoryUserPermission
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: RepositoryUserPermission
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; selected_user_id: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersRepoPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines': {
      $get: {
        input: { param: { workspace: string; repo_slug: string } } & {
          query: {
            'creator.uuid'?: string
            'target.ref_type'?: 'BRANCH' | 'TAG' | 'ANNOTATED_TAG'
            'target.ref_name'?: string
            'target.branch'?: string
            'target.commit.hash'?: string
            'target.selector.pattern'?: string
            'target.selector.type'?: 'BRANCH' | 'TAG' | 'CUSTOM' | 'PULLREQUESTS' | 'DEFAULT'
            created_on?: string
            trigger_type?: 'PUSH' | 'MANUAL' | 'SCHEDULED' | 'PARENT_STEP'
            status?:
              | 'PARSING'
              | 'PENDING'
              | 'PAUSED'
              | 'HALTED'
              | 'BUILDING'
              | 'ERROR'
              | 'PASSED'
              | 'FAILED'
              | 'STOPPED'
              | 'UNKNOWN'
            sort?: 'creator.uuid' | 'created_on' | 'run_creation_date'
            page?: unknown
            pagelen?: unknown
          }
        }
        output: PaginatedPipelines
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              query: { merge_defaults?: string; target_branch_to_create?: string }
            } & { json: Pipeline }
            output: Pipeline
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              query: { merge_defaults?: string; target_branch_to_create?: string }
            } & { json: Pipeline }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              query: { merge_defaults?: string; target_branch_to_create?: string }
            } & { json: Pipeline }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines-config/caches': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: PaginatedPipelineCaches
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; repo_slug: string } } & { query: { name: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & { query: { name: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid': {
      $delete:
        | {
            input: { param: { workspace: string; repo_slug: string; cache_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; repo_slug: string; cache_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines-config/caches/:cache_uuid/content-uri': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; cache_uuid: string } }
            output: PipelineCacheContentUri
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; cache_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines-config/runners': {
      $get: {
        input: { param: { workspace: string; repo_slug: string } }
        output: PaginatedPipelineRunners
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: PipelineRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines-config/runners/:runner_uuid': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; runner_uuid: string } }
            output: PipelineRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; runner_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { workspace: string; repo_slug: string; runner_uuid: string } }
            output: PipelineRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; runner_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; repo_slug: string; runner_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; repo_slug: string; runner_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; pipeline_uuid: string } }
            output: Pipeline
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; pipeline_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps': {
      $get: {
        input: { param: { workspace: string; repo_slug: string; pipeline_uuid: string } }
        output: PaginatedPipelineSteps
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid': {
      $get:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: PipelineStep
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/log': {
      $get:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 307
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 416
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/logs/:log_uuid': {
      $get:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
                log_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
                log_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 307
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
                log_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports': {
      $get:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases': {
      $get:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/steps/:step_uuid/test_reports/test_cases/:test_case_uuid/test_case_reasons': {
      $get:
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
                test_case_uuid: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                workspace: string
                repo_slug: string
                pipeline_uuid: string
                step_uuid: string
                test_case_uuid: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines/:pipeline_uuid/stopPipeline': {
      $post:
        | {
            input: { param: { workspace: string; repo_slug: string; pipeline_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; repo_slug: string; pipeline_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string; repo_slug: string; pipeline_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines_config': {
      $get: {
        input: { param: { workspace: string; repo_slug: string } }
        output: PipelinesConfig
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { workspace: string; repo_slug: string } } & { json: PipelinesConfig }
        output: PipelinesConfig
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines_config/build_number': {
      $put:
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: PipelineBuildNumber
            }
            output: PipelineBuildNumber
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: PipelineBuildNumber
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: PipelineBuildNumber
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules': {
      $post:
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: PipelineSchedulePostRequestBody
            }
            output: PipelineSchedule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: PipelineSchedulePostRequestBody
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: PipelineSchedulePostRequestBody
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: PipelineSchedulePostRequestBody
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: PaginatedPipelineSchedules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; schedule_uuid: string } }
            output: PipelineSchedule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; schedule_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { workspace: string; repo_slug: string; schedule_uuid: string } } & {
              json: PipelineSchedulePutRequestBody
            }
            output: PipelineSchedule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; schedule_uuid: string } } & {
              json: PipelineSchedulePutRequestBody
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; repo_slug: string; schedule_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; repo_slug: string; schedule_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines_config/schedules/:schedule_uuid/executions': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; schedule_uuid: string } }
            output: PaginatedPipelineScheduleExecutions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; schedule_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/key_pair': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: PipelineSshKeyPair
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: PipelineSshKeyPair
            }
            output: PipelineSshKeyPair
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & {
              json: PipelineSshKeyPair
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; repo_slug: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts': {
      $get: {
        input: { param: { workspace: string; repo_slug: string } }
        output: PaginatedPipelineKnownHosts
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { workspace: string; repo_slug: string } } & { json: PipelineKnownHost }
            output: PipelineKnownHost
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & { json: PipelineKnownHost }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & { json: PipelineKnownHost }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines_config/ssh/known_hosts/:known_host_uuid': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; known_host_uuid: string } }
            output: PipelineKnownHost
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; known_host_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { workspace: string; repo_slug: string; known_host_uuid: string } } & {
              json: PipelineKnownHost
            }
            output: PipelineKnownHost
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; known_host_uuid: string } } & {
              json: PipelineKnownHost
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; repo_slug: string; known_host_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; repo_slug: string; known_host_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines_config/variables': {
      $get: {
        input: { param: { workspace: string; repo_slug: string } }
        output: PaginatedPipelineVariables
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { workspace: string; repo_slug: string } } & { json: PipelineVariable }
            output: PipelineVariable
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & { json: PipelineVariable }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace: string; repo_slug: string } } & { json: PipelineVariable }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pipelines_config/variables/:variable_uuid': {
      $get:
        | {
            input: { param: { workspace: string; repo_slug: string; variable_uuid: string } }
            output: PipelineVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; variable_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { workspace: string; repo_slug: string; variable_uuid: string } } & {
              json: PipelineVariable
            }
            output: PipelineVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; repo_slug: string; variable_uuid: string } } & {
              json: PipelineVariable
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; repo_slug: string; variable_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; repo_slug: string; variable_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/properties/:app_key/:property_name': {
      $put: {
        input: {
          param: { workspace: string; repo_slug: string; app_key: string; property_name: string }
        } & { json: ApplicationProperty }
        output: {}
        outputFormat: string
        status: 204
      }
      $delete: {
        input: {
          param: { workspace: string; repo_slug: string; app_key: string; property_name: string }
        }
        output: {}
        outputFormat: string
        status: 204
      }
      $get: {
        input: {
          param: { workspace: string; repo_slug: string; app_key: string; property_name: string }
        }
        output: ApplicationProperty
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { state?: 'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED' }
            }
            output: PaginatedPullrequests
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { state?: 'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED' }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { state?: 'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED' }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Pullrequest }
            output: Pullrequest
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Pullrequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Pullrequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/activity': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id': {
      $get:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Pullrequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: Pullrequest
            }
            output: Pullrequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: Pullrequest
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: Pullrequest
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: Pullrequest
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/activity': {
      $get:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/approve': {
      $delete:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Participant
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments': {
      $get:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: PaginatedPullrequestComments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: PullrequestComment
            }
            output: PullrequestComment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: PullrequestComment
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: PullrequestComment
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id': {
      $delete:
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: PullrequestComment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            } & { json: PullrequestComment }
            output: PullrequestComment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            } & { json: PullrequestComment }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            } & { json: PullrequestComment }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/comments/:comment_id/resolve': {
      $delete:
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: CommentResolution
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: {
                comment_id: unknown
                pull_request_id: unknown
                repo_slug: string
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/commits': {
      $get:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/conflicts': {
      $get: {
        input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
        output: {}
        outputFormat: string
        status: 302
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/decline': {
      $post: {
        input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
        output: Pullrequest
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diff': {
      $get: {
        input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
        output: {}
        outputFormat: string
        status: 302
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/diffstat': {
      $get: {
        input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
        output: {}
        outputFormat: string
        status: 302
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge': {
      $post:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { async?: string }
            } & { json: PullrequestMergeParameters }
            output: Pullrequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { async?: string }
            } & { json: PullrequestMergeParameters }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { async?: string }
            } & { json: PullrequestMergeParameters }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { async?: string }
            } & { json: PullrequestMergeParameters }
            output: {}
            outputFormat: string
            status: 409
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { async?: string }
            } & { json: PullrequestMergeParameters }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/merge/task-status/:task_id': {
      $get:
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: string
                workspace: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: string
                workspace: string
              }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: string
                workspace: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: string
                workspace: string
              }
            }
            output: {}
            outputFormat: string
            status: 409
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/mergeability/checks': {
      $get:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string }
            }
            output: PullrequestMergeabilityChecks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string }
            }
            output: {}
            outputFormat: string
            status: 429
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/patch': {
      $get: {
        input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
        output: {}
        outputFormat: string
        status: 302
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/request-changes': {
      $delete:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Participant
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/statuses': {
      $get:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: PaginatedCommitstatuses
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks': {
      $get:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string; pagelen?: unknown }
            }
            output: PaginatedTasks
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string; pagelen?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: PullrequestTaskCreate
            }
            output: PullrequestCommentTask
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: PullrequestTaskCreate
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: PullrequestTaskCreate
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { pull_request_id: unknown; repo_slug: string; workspace: string } } & {
              json: PullrequestTaskCreate
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pull_request_id/tasks/:task_id': {
      $delete:
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: unknown
                workspace: string
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: unknown
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: unknown
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: unknown
                workspace: string
              }
            }
            output: PullrequestCommentTask
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: unknown
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: unknown
                workspace: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: unknown
                workspace: string
              }
            } & { json: PullrequestTaskUpdate }
            output: PullrequestCommentTask
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: unknown
                workspace: string
              }
            } & { json: PullrequestTaskUpdate }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: unknown
                workspace: string
              }
            } & { json: PullrequestTaskUpdate }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: {
                pull_request_id: unknown
                repo_slug: string
                task_id: unknown
                workspace: string
              }
            } & { json: PullrequestTaskUpdate }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/pullrequests/:pullrequest_id/properties/:app_key/:property_name': {
      $put: {
        input: {
          param: {
            workspace: string
            repo_slug: string
            pullrequest_id: string
            app_key: string
            property_name: string
          }
        } & { json: ApplicationProperty }
        output: {}
        outputFormat: string
        status: 204
      }
      $delete: {
        input: {
          param: {
            workspace: string
            repo_slug: string
            pullrequest_id: string
            app_key: string
            property_name: string
          }
        }
        output: {}
        outputFormat: string
        status: 204
      }
      $get: {
        input: {
          param: {
            workspace: string
            repo_slug: string
            pullrequest_id: string
            app_key: string
            property_name: string
          }
        }
        output: ApplicationProperty
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/repositories/:workspace/:repo_slug/refs': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: PaginatedRefs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/refs/branches': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: PaginatedBranches
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Branch
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/refs/branches/:name': {
      $delete:
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: Branch
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/refs/tags': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: PaginatedTags
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Tag }
            output: Tag
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & { json: Tag }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/refs/tags/:name': {
      $delete:
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: Tag
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string; repo_slug: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/src': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { format?: 'meta' }
            }
            output: PaginatedTreeentries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { format?: 'meta' }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: {
                message?: string
                author?: string
                parents?: string
                files?: string
                branch?: string
              }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: {
                message?: string
                author?: string
                parents?: string
                files?: string
                branch?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: {
                message?: string
                author?: string
                parents?: string
                files?: string
                branch?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/src/:commit/:path': {
      $get:
        | {
            input: {
              param: { commit: string; path: string; repo_slug: string; workspace: string }
            } & {
              query: {
                format?: 'meta' | 'rendered'
                q?: string
                sort?: string
                max_depth?: unknown
              }
            }
            output: PaginatedTreeentries
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { commit: string; path: string; repo_slug: string; workspace: string }
            } & {
              query: {
                format?: 'meta' | 'rendered'
                q?: string
                sort?: string
                max_depth?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/repositories/:workspace/:repo_slug/watchers': {
      $get: {
        input: { param: { repo_slug: string; workspace: string } }
        output: PaginatedAccounts
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/snippets': {
      $post:
        | { input: { json: Snippet }; output: Snippet; outputFormat: 'json'; status: 201 }
        | { input: { json: Snippet }; output: Error; outputFormat: 'json'; status: 401 }
    }
  } & {
    '/snippets/:workspace': {
      $get:
        | {
            input: { param: { workspace: string } } & {
              query: { role?: 'owner' | 'contributor' | 'member' }
            }
            output: PaginatedSnippets
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } } & {
              query: { role?: 'owner' | 'contributor' | 'member' }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { workspace: string } } & { json: Snippet }
            output: Snippet
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string } } & { json: Snippet }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace: string } } & { json: Snippet }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id': {
      $delete:
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Snippet
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 410
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 410
          }
      $put:
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Snippet
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/comments': {
      $get:
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: PaginatedSnippetComments
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { encoded_id: string; workspace: string } } & { json: SnippetComment }
            output: SnippetComment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { encoded_id: string; workspace: string } } & { json: SnippetComment }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; workspace: string } } & { json: SnippetComment }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/comments/:comment_id': {
      $delete:
        | {
            input: { param: { comment_id: unknown; encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { comment_id: unknown; encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { comment_id: unknown; encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { comment_id: unknown; encoded_id: string; workspace: string } }
            output: SnippetComment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { comment_id: unknown; encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { comment_id: unknown; encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { comment_id: unknown; encoded_id: string; workspace: string } } & {
              json: SnippetComment
            }
            output: SnippetComment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { comment_id: unknown; encoded_id: string; workspace: string } } & {
              json: SnippetComment
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { comment_id: unknown; encoded_id: string; workspace: string } } & {
              json: SnippetComment
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/commits': {
      $get:
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: PaginatedSnippetCommit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/commits/:revision': {
      $get:
        | {
            input: { param: { encoded_id: string; revision: string; workspace: string } }
            output: SnippetCommit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { encoded_id: string; revision: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; revision: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/files/:path': {
      $get:
        | {
            input: { param: { encoded_id: string; path: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { param: { encoded_id: string; path: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; path: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/watch': {
      $delete:
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/watchers': {
      $get:
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: PaginatedAccounts
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { encoded_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/:node_id': {
      $delete:
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 405
          }
      $get:
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Snippet
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Snippet
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 405
          }
        | {
            input: { param: { encoded_id: string; node_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 405
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/:node_id/files/:path': {
      $get:
        | {
            input: {
              param: { encoded_id: string; node_id: string; path: string; workspace: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { encoded_id: string; node_id: string; path: string; workspace: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { encoded_id: string; node_id: string; path: string; workspace: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/:revision/diff': {
      $get:
        | {
            input: { param: { encoded_id: string; revision: string; workspace: string } } & {
              query: { path?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { encoded_id: string; revision: string; workspace: string } } & {
              query: { path?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; revision: string; workspace: string } } & {
              query: { path?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/snippets/:workspace/:encoded_id/:revision/patch': {
      $get:
        | {
            input: { param: { encoded_id: string; revision: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { encoded_id: string; revision: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { encoded_id: string; revision: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/teams/:username/pipelines_config/variables': {
      $get: {
        input: { param: { username: string } }
        output: PaginatedPipelineVariables
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { username: string } } & { json: PipelineVariable }
            output: PipelineVariable
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { username: string } } & { json: PipelineVariable }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { username: string } } & { json: PipelineVariable }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/teams/:username/pipelines_config/variables/:variable_uuid': {
      $get:
        | {
            input: { param: { username: string; variable_uuid: string } }
            output: PipelineVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string; variable_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { username: string; variable_uuid: string } } & {
              json: PipelineVariable
            }
            output: PipelineVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string; variable_uuid: string } } & {
              json: PipelineVariable
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { username: string; variable_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { username: string; variable_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/user': {
      $get:
        | { input: {}; output: Account; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
    }
  } & {
    '/user/emails': { $get: { input: {}; output: Error; outputFormat: 'json'; status: 200 } }
  } & {
    '/user/emails/:email': {
      $get: {
        input: { param: { email: string } }
        output: Error
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/workspaces': {
      $get:
        | {
            input: { query: { sort?: string; administrator?: string } }
            output: PaginatedWorkspaceAccess
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { sort?: string; administrator?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { sort?: string; administrator?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/user/workspaces/:workspace/permission': {
      $get:
        | {
            input: { param: { workspace: string } }
            output: WorkspaceMembership
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/user/workspaces/:workspace/permissions/repositories': {
      $get:
        | {
            input: { param: { workspace: string } } & { query: { q?: string; sort?: string } }
            output: PaginatedRepositoryPermissions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } } & { query: { q?: string; sort?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string } } & { query: { q?: string; sort?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace: string } } & { query: { q?: string; sort?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/users/:selected_user': {
      $get:
        | {
            input: { param: { selected_user: string } }
            output: Account
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { selected_user: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/users/:selected_user/gpg-keys': {
      $get:
        | {
            input: { param: { selected_user: string } }
            output: PaginatedGpgUserKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { selected_user: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { selected_user: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { selected_user: string } } & { json: GPGAccountKey }
            output: GPGAccountKey
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { selected_user: string } } & { json: GPGAccountKey }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { selected_user: string } } & { json: GPGAccountKey }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { selected_user: string } } & { json: GPGAccountKey }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/users/:selected_user/gpg-keys/:fingerprint': {
      $delete:
        | {
            input: { param: { fingerprint: string; selected_user: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { fingerprint: string; selected_user: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { fingerprint: string; selected_user: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fingerprint: string; selected_user: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { fingerprint: string; selected_user: string } }
            output: GPGAccountKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { fingerprint: string; selected_user: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { fingerprint: string; selected_user: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/users/:selected_user/pipelines_config/variables': {
      $get: {
        input: { param: { selected_user: string } }
        output: PaginatedPipelineVariables
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { selected_user: string } } & { json: PipelineVariable }
            output: PipelineVariable
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { selected_user: string } } & { json: PipelineVariable }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { selected_user: string } } & { json: PipelineVariable }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/users/:selected_user/pipelines_config/variables/:variable_uuid': {
      $get:
        | {
            input: { param: { selected_user: string; variable_uuid: string } }
            output: PipelineVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { selected_user: string; variable_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { selected_user: string; variable_uuid: string } } & {
              json: PipelineVariable
            }
            output: PipelineVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { selected_user: string; variable_uuid: string } } & {
              json: PipelineVariable
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { selected_user: string; variable_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { selected_user: string; variable_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/users/:selected_user/properties/:app_key/:property_name': {
      $put: {
        input: { param: { selected_user: string; app_key: string; property_name: string } } & {
          json: ApplicationProperty
        }
        output: {}
        outputFormat: string
        status: 204
      }
      $delete: {
        input: { param: { selected_user: string; app_key: string; property_name: string } }
        output: {}
        outputFormat: string
        status: 204
      }
      $get: {
        input: { param: { selected_user: string; app_key: string; property_name: string } }
        output: ApplicationProperty
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/users/:selected_user/ssh-keys': {
      $get:
        | {
            input: { param: { selected_user: string } }
            output: PaginatedSshUserKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { selected_user: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { selected_user: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { selected_user: string } } & { query: { expires_on?: string } } & {
              json: SshAccountKey
            }
            output: SshAccountKey
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { selected_user: string } } & { query: { expires_on?: string } } & {
              json: SshAccountKey
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { selected_user: string } } & { query: { expires_on?: string } } & {
              json: SshAccountKey
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { selected_user: string } } & { query: { expires_on?: string } } & {
              json: SshAccountKey
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/users/:selected_user/ssh-keys/:key_id': {
      $delete:
        | {
            input: { param: { key_id: string; selected_user: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { key_id: string; selected_user: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key_id: string; selected_user: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { key_id: string; selected_user: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { key_id: string; selected_user: string } }
            output: SshAccountKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key_id: string; selected_user: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { key_id: string; selected_user: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { key_id: string; selected_user: string } } & { json: SshAccountKey }
            output: SshAccountKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key_id: string; selected_user: string } } & { json: SshAccountKey }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key_id: string; selected_user: string } } & { json: SshAccountKey }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { key_id: string; selected_user: string } } & { json: SshAccountKey }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace': {
      $get:
        | {
            input: { param: { workspace: string } }
            output: Workspace
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/codesearch': {
      $post:
        | { input: { param: { workspace: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 415
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/workspaces/:workspace/hooks': {
      $get:
        | {
            input: { param: { workspace: string } }
            output: PaginatedWebhookSubscriptions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { workspace: string } }
            output: WebhookSubscription
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/hooks/:uid': {
      $get:
        | {
            input: { param: { workspace: string; uid: string } }
            output: WebhookSubscription
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; uid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { workspace: string; uid: string } }
            output: WebhookSubscription
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; uid: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string; uid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; uid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; uid: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string; uid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/members': {
      $get:
        | {
            input: { param: { workspace: string } }
            output: PaginatedWorkspaceMemberships
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/workspaces/:workspace/members/:member': {
      $get:
        | {
            input: { param: { member: string; workspace: string } }
            output: WorkspaceMembership
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { member: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { member: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/permissions': {
      $get:
        | {
            input: { param: { workspace: string } } & { query: { q?: string } }
            output: PaginatedWorkspaceMemberships
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } } & { query: { q?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/workspaces/:workspace/permissions/repositories': {
      $get:
        | {
            input: { param: { workspace: string } } & { query: { q?: string; sort?: string } }
            output: PaginatedRepositoryPermissions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } } & { query: { q?: string; sort?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/workspaces/:workspace/permissions/repositories/:repo_slug': {
      $get:
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: PaginatedRepositoryPermissions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { repo_slug: string; workspace: string } } & {
              query: { q?: string; sort?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/workspaces/:workspace/pipelines-config/identity/oidc/.well-known/openid-configuration': {
      $get:
        | { input: { param: { workspace: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/pipelines-config/identity/oidc/keys.json': {
      $get:
        | { input: { param: { workspace: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/pipelines-config/runners': {
      $get: {
        input: { param: { workspace: string } }
        output: PaginatedPipelineRunners
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { workspace: string } }
            output: PipelineRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid': {
      $get:
        | {
            input: { param: { workspace: string; runner_uuid: string } }
            output: PipelineRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; runner_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { workspace: string; runner_uuid: string } }
            output: PipelineRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; runner_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; runner_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; runner_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/pipelines-config/variables': {
      $get: {
        input: { param: { workspace: string } }
        output: PaginatedPipelineVariables
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { workspace: string } } & { json: PipelineVariable }
            output: PipelineVariable
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string } } & { json: PipelineVariable }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { workspace: string } } & { json: PipelineVariable }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid': {
      $get:
        | {
            input: { param: { workspace: string; variable_uuid: string } }
            output: PipelineVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; variable_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { workspace: string; variable_uuid: string } } & {
              json: PipelineVariable
            }
            output: PipelineVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string; variable_uuid: string } } & {
              json: PipelineVariable
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { workspace: string; variable_uuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { workspace: string; variable_uuid: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects': {
      $get:
        | {
            input: { param: { workspace: string } }
            output: PaginatedProjects
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { workspace: string } } & { json: Project }
            output: Project
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workspace: string } } & { json: Project }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workspace: string } } & { json: Project }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string } } & { json: Project }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key': {
      $delete:
        | {
            input: { param: { project_key: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Project
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { project_key: string; workspace: string } } & { json: Project }
            output: Project
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; workspace: string } } & { json: Project }
            output: Project
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { project_key: string; workspace: string } } & { json: Project }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_key: string; workspace: string } } & { json: Project }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } } & { json: Project }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key/branching-model': {
      $get:
        | {
            input: { param: { project_key: string; workspace: string } }
            output: ProjectBranchingModel
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key/branching-model/settings': {
      $get:
        | {
            input: { param: { project_key: string; workspace: string } }
            output: BranchingModelSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { project_key: string; workspace: string } }
            output: BranchingModelSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key/default-reviewers': {
      $get:
        | {
            input: { param: { project_key: string; workspace: string } }
            output: PaginatedDefaultReviewerAndType
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user': {
      $delete:
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; selected_user: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key/deploy-keys': {
      $get:
        | {
            input: { param: { project_key: string; workspace: string } }
            output: PaginatedProjectDeployKeys
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $post:
        | {
            input: { param: { project_key: string; workspace: string } }
            output: ProjectDeployKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id': {
      $delete:
        | {
            input: { param: { key_id: string; project_key: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { key_id: string; project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key_id: string; project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { key_id: string; project_key: string; workspace: string } }
            output: ProjectDeployKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key_id: string; project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key_id: string; project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups': {
      $get:
        | {
            input: { param: { project_key: string; workspace: string } }
            output: PaginatedProjectGroupPermissions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug': {
      $delete:
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } }
            output: ProjectGroupPermission
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema
            }
            output: ProjectGroupPermission
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { group_slug: string; project_key: string; workspace: string } } & {
              json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key/permissions-config/users': {
      $get:
        | {
            input: { param: { project_key: string; workspace: string } }
            output: PaginatedProjectUserPermissions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id': {
      $delete:
        | {
            input: { param: { project_key: string; selected_user_id: string; workspace: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { project_key: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_key: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { project_key: string; selected_user_id: string; workspace: string } }
            output: ProjectUserPermission
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { project_key: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { project_key: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { project_key: string; selected_user_id: string; workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: {
              param: { project_key: string; selected_user_id: string; workspace: string }
            } & { json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema }
            output: ProjectUserPermission
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { project_key: string; selected_user_id: string; workspace: string }
            } & { json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { project_key: string; selected_user_id: string; workspace: string }
            } & { json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              param: { project_key: string; selected_user_id: string; workspace: string }
            } & { json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: {
              param: { project_key: string; selected_user_id: string; workspace: string }
            } & { json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { project_key: string; selected_user_id: string; workspace: string }
            } & { json: BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/pullrequests/:selected_user': {
      $get:
        | {
            input: { param: { selected_user: string; workspace: string } } & {
              query: { state?: 'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED' }
            }
            output: PaginatedPullrequests
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { selected_user: string; workspace: string } } & {
              query: { state?: 'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED' }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/workspaces/:workspace/settings/gpg/public-key': {
      $get:
        | { input: { param: { workspace: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { workspace: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  },
  '/'
>
export default routes
