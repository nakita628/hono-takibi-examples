type ActionWorkflowStep = {
  completed_at?: string
  conclusion?: string
  name?: string
  number?: bigint
  started_at?: string
  status?: string
}
type ActionWorkflowJob = {
  completed_at?: string
  conclusion?: string
  created_at?: string
  head_branch?: string
  head_sha?: string
  html_url?: string
  id?: bigint
  labels?: string[]
  name?: string
  run_attempt?: bigint
  run_id?: bigint
  run_url?: string
  runner_id?: bigint
  runner_name?: string
  started_at?: string
  status?: string
  steps?: ActionWorkflowStep[]
  url?: string
}
type ActionWorkflowJobsResponse = { jobs?: ActionWorkflowJob[]; total_count?: bigint }
type APIError = { message?: string; url?: string }
type ActionRunnerLabel = { id?: bigint; name?: string; type?: string }
type ActionRunner = {
  busy?: boolean
  disabled?: boolean
  ephemeral?: boolean
  id?: bigint
  labels?: ActionRunnerLabel[]
  name?: string
  status?: string
}
type ActionRunnersResponse = { runners?: ActionRunner[]; total_count?: bigint }
type EditActionRunnerOption = { disabled: boolean }
type UserTypeString = 'User' | 'Organization' | 'Bot'
type VisibilityString = 'public' | 'limited' | 'private'
type User = {
  active?: boolean
  avatar_url?: string
  created?: string
  description?: string
  email?: string
  followers_count?: bigint
  following_count?: bigint
  full_name?: string
  html_url?: string
  id?: bigint
  is_admin?: boolean
  language?: string
  last_login?: string
  location?: string
  login?: string
  login_name?: string
  prohibit_login?: boolean
  restricted?: boolean
  source_id?: bigint
  starred_repos_count?: bigint
  type?: UserTypeString
  visibility?: VisibilityString
  website?: string
}
type ExternalTracker = {
  external_tracker_format?: string
  external_tracker_regexp_pattern?: string
  external_tracker_style?: string
  external_tracker_url?: string
}
type ExternalWiki = { external_wiki_url?: string }
type InternalTracker = {
  allow_only_contributors_to_track_time?: boolean
  creation_restriction?: string
  enable_issue_dependencies?: boolean
  enable_time_tracker?: boolean
}
type ObjectFormatName = 'sha1' | 'sha256'
type Permission = { admin?: boolean; pull?: boolean; push?: boolean }
type Organization = {
  avatar_url?: string
  description?: string
  email?: string
  full_name?: string
  id?: bigint
  location?: string
  name?: string
  repo_admin_change_team_access?: boolean
  username?: string
  visibility?: VisibilityString
  website?: string
}
type AccessLevelName = 'none' | 'read' | 'write' | 'admin' | 'owner'
type TeamVisibility = 'public' | 'limited' | 'private'
type Team = {
  can_create_org_repo?: boolean
  description?: string
  id?: bigint
  includes_all_repositories?: boolean
  name?: string
  organization?: Organization
  permission?: AccessLevelName
  units?: string[]
  units_map?: { [key: string]: string }
  visibility?: TeamVisibility
}
type RepoTransfer = { doer?: User; recipient?: User; teams?: Team[] }
type Repository = {
  allow_fast_forward_only_merge?: boolean
  allow_manual_merge?: boolean
  allow_merge_commits?: boolean
  allow_merge_update?: boolean
  allow_rebase?: boolean
  allow_rebase_explicit?: boolean
  allow_rebase_update?: boolean
  allow_squash_merge?: boolean
  archived?: boolean
  archived_at?: string
  autodetect_manual_merge?: boolean
  avatar_url?: string
  branch_count?: bigint
  clone_url?: string
  created_at?: string
  default_allow_maintainer_edit?: boolean
  default_branch?: string
  default_delete_branch_after_merge?: boolean
  default_merge_style?: string
  default_target_branch?: string
  default_update_style?: string
  description?: string
  empty?: boolean
  external_tracker?: ExternalTracker
  external_wiki?: ExternalWiki
  fork?: boolean
  forks_count?: bigint
  full_name?: string
  has_actions?: boolean
  has_code?: boolean
  has_issues?: boolean
  has_packages?: boolean
  has_projects?: boolean
  has_pull_requests?: boolean
  has_releases?: boolean
  has_wiki?: boolean
  html_url?: string
  id?: bigint
  ignore_whitespace_conflicts?: boolean
  internal?: boolean
  internal_tracker?: InternalTracker
  issues_creation_restriction?: string
  language?: string
  languages_url?: string
  licenses?: string[]
  link?: string
  mirror?: boolean
  mirror_interval?: string
  mirror_last_sync_at?: string
  mirror_updated?: string
  name?: string
  object_format_name?: ObjectFormatName
  open_issues_count?: bigint
  open_pr_counter?: bigint
  original_url?: string
  owner?: User
  parent?: Repository
  permissions?: Permission
  private?: boolean
  projects_mode?: string
  pull_requests_creation_restriction?: string
  release_counter?: bigint
  repo_transfer?: RepoTransfer
  size?: bigint
  squash_merge_commit_message?: string
  ssh_url?: string
  stars_count?: bigint
  template?: boolean
  topics?: string[]
  updated_at?: string
  url?: string
  watchers_count?: bigint
  website?: string
}
type PullRequestMinimalHeadRepo = { id?: bigint; name?: string; url?: string }
type PullRequestMinimalHead = { ref?: string; repo?: PullRequestMinimalHeadRepo; sha?: string }
type PullRequestMinimal = {
  base?: PullRequestMinimalHead
  head?: PullRequestMinimalHead
  id?: bigint
  number?: bigint
  url?: string
}
type ActionWorkflowRun = {
  actor?: User
  artifacts_url?: string
  cancel_url?: string
  completed_at?: string
  conclusion?: string
  created_at?: string
  display_title?: string
  event?: string
  head_branch?: string
  head_repository?: Repository
  head_sha?: string
  html_url?: string
  id?: bigint
  jobs_url?: string
  logs_url?: string
  path?: string
  previous_attempt_url?: string
  pull_requests?: PullRequestMinimal[]
  repository?: Repository
  repository_id?: bigint
  rerun_url?: string
  run_attempt?: bigint
  run_number?: bigint
  started_at?: string
  status?: string
  trigger_actor?: User
  updated_at?: string
  url?: string
}
type ActionWorkflowRunsResponse = { total_count?: bigint; workflow_runs?: ActionWorkflowRun[] }
type ActionVariable = {
  data?: string
  description?: string
  name?: string
  owner_id?: bigint
  repo_id?: bigint
}
type CreateVariableOption = { description?: string; value: string }
type UpdateVariableOption = { description?: string; name?: string; value: string }
type Cron = { exec_times?: bigint; name?: string; next?: string; prev?: string; schedule?: string }
type Email = {
  email?: string
  primary?: boolean
  user_id?: bigint
  username?: string
  verified?: boolean
}
type Hook = {
  active?: boolean
  authorization_header?: string
  branch_filter?: string
  config?: { [key: string]: string }
  created_at?: string
  events?: string[]
  id?: bigint
  name?: string
  type?: string
  updated_at?: string
}
type CreateHookOptionConfig = { [key: string]: string }
type CreateHookOption = {
  active?: boolean
  authorization_header?: string
  branch_filter?: string
  config: CreateHookOptionConfig
  events?: string[]
  name?: string
  type:
    | 'dingtalk'
    | 'discord'
    | 'gitea'
    | 'gogs'
    | 'msteams'
    | 'slack'
    | 'telegram'
    | 'feishu'
    | 'wechatwork'
    | 'packagist'
}
type EditHookOption = {
  active?: boolean
  authorization_header?: string
  branch_filter?: string
  config?: { [key: string]: string }
  events?: string[]
  name?: string
}
type Package = {
  created_at?: string
  creator?: User
  html_url?: string
  id?: bigint
  name?: string
  owner?: User
  repository?: Repository
  type?: string
  version?: string
}
type CreateUserOption = {
  created_at?: string
  email: string
  full_name?: string
  login_name?: string
  must_change_password?: boolean
  password?: string
  restricted?: boolean
  send_notify?: boolean
  source_id?: bigint
  username: string
  visibility?: VisibilityString
}
type EditUserOption = {
  active?: boolean
  admin?: boolean
  allow_create_organization?: boolean
  allow_git_hook?: boolean
  allow_import_local?: boolean
  description?: string
  email?: string
  full_name?: string
  location?: string
  login_name?: string
  max_repo_creation?: bigint
  must_change_password?: boolean
  password?: string
  prohibit_login?: boolean
  restricted?: boolean
  source_id: bigint
  type?: UserTypeString
  visibility?: VisibilityString
  website?: string
}
type UserBadgeOption = { badge_slugs?: string[] }
type Badge = { description?: string; id?: bigint; image_url?: string; slug?: string }
type CreateKeyOption = { key: string; read_only?: boolean; title: string }
type PublicKey = {
  created_at?: string
  fingerprint?: string
  id?: bigint
  key?: string
  key_type?: string
  last_used_at?: string
  read_only?: boolean
  title?: string
  url?: string
  user?: User
}
type CreateOrgOption = {
  description?: string
  email?: string
  full_name?: string
  location?: string
  repo_admin_change_team_access?: boolean
  username: string
  visibility?: VisibilityString
  website?: string
}
type RenameUserOption = { new_username: string }
type CreateRepoOption = {
  auto_init?: boolean
  default_branch?: string
  description?: string
  gitignores?: string
  issue_labels?: string
  license?: string
  name: string
  object_format_name?: ObjectFormatName
  private?: boolean
  readme?: string
  template?: boolean
  trust_model?: 'default' | 'collaborator' | 'committer' | 'collaboratorcommitter'
}
type GitignoreTemplateInfo = { name?: string; source?: string }
type LabelTemplate = { color?: string; description?: string; exclusive?: boolean; name?: string }
type LicensesTemplateListEntry = { key?: string; name?: string; url?: string }
type LicenseTemplateInfo = {
  body?: string
  implementation?: string
  key?: string
  name?: string
  url?: string
}
type MarkdownOption = { Context?: string; Mode?: string; Text?: string; Wiki?: boolean }
type MarkupOption = {
  Context?: string
  FilePath?: string
  Mode?: string
  Text?: string
  Wiki?: boolean
}
type NotificationSubject = {
  html_url?: string
  latest_comment_html_url?: string
  latest_comment_url?: string
  state?: 'open' | 'closed' | 'merged'
  title?: string
  type?: 'Issue' | 'Pull' | 'Commit' | 'Repository'
  url?: string
}
type NotificationThread = {
  id?: bigint
  pinned?: boolean
  repository?: Repository
  subject?: NotificationSubject
  unread?: boolean
  updated_at?: string
  url?: string
}
type NotificationCount = { new?: bigint }
type EditOrgOption = {
  description?: string
  email?: string
  full_name?: string
  location?: string
  repo_admin_change_team_access?: boolean
  visibility?: VisibilityString
  website?: string
}
type Secret = { created_at?: string; description?: string; name?: string }
type CreateOrUpdateSecretOption = { data: string; description?: string }
type Attachment = {
  browser_download_url?: string
  created_at?: string
  digest?: string
  download_count?: bigint
  id?: bigint
  name?: string
  size?: bigint
  uuid?: string
}
type Comment = {
  assets?: Attachment[]
  body?: string
  created_at?: string
  html_url?: string
  id?: bigint
  issue_url?: string
  pull_request_url?: string
  updated_at?: string
  user?: User
}
type Activity = {
  act_user?: User
  act_user_id?: bigint
  comment?: Comment
  comment_id?: bigint
  content?: string
  created?: string
  id?: bigint
  is_private?: boolean
  op_type?:
    | 'create_repo'
    | 'rename_repo'
    | 'star_repo'
    | 'watch_repo'
    | 'commit_repo'
    | 'create_issue'
    | 'create_pull_request'
    | 'transfer_repo'
    | 'push_tag'
    | 'comment_issue'
    | 'merge_pull_request'
    | 'close_issue'
    | 'reopen_issue'
    | 'close_pull_request'
    | 'reopen_pull_request'
    | 'delete_tag'
    | 'delete_branch'
    | 'mirror_sync_push'
    | 'mirror_sync_create'
    | 'mirror_sync_delete'
    | 'approve_pull_request'
    | 'reject_pull_request'
    | 'comment_pull'
    | 'publish_release'
    | 'pull_review_dismissed'
    | 'pull_request_ready_for_review'
    | 'auto_merge_pull_request'
  ref_name?: string
  repo?: Repository
  repo_id?: bigint
  user_id?: bigint
}
type UpdateUserAvatarOption = { image?: string }
type Label = {
  color?: string
  description?: string
  exclusive?: boolean
  id?: bigint
  is_archived?: boolean
  name?: string
  url?: string
}
type CreateLabelOption = {
  color: string
  description?: string
  exclusive?: boolean
  is_archived?: boolean
  name: string
}
type EditLabelOption = {
  color?: string
  description?: string
  exclusive?: boolean
  is_archived?: boolean
  name?: string
}
type StateType = 'open' | 'closed'
type Project = {
  card_type?: string
  closed_at?: string
  created_at?: string
  creator?: User
  creator_id?: bigint
  description?: string
  html_url?: string
  id?: bigint
  is_closed?: boolean
  num_closed_issues?: bigint
  num_issues?: bigint
  num_open_issues?: bigint
  owner_id?: bigint
  repo_id?: bigint
  state?: StateType
  template_type?: string
  title?: string
  type?: string
  updated_at?: string
}
type CreateProjectOption = {
  card_type?: string
  description?: string
  template_type?: string
  title: string
}
type EditProjectOption = {
  card_type?: string
  description?: string
  state?: StateType
  title?: string
}
type ProjectColumn = {
  color?: string
  created_at?: string
  creator?: User
  default?: boolean
  id?: bigint
  project_id?: bigint
  sorting?: bigint
  title?: string
  updated_at?: string
}
type CreateProjectColumnOption = { color?: string; title: string }
type MoveProjectColumnsOption = { column_ids: bigint[] }
type EditProjectColumnOption = { color?: string; sorting?: bigint; title?: string }
type Milestone = {
  closed_at?: string
  closed_issues?: bigint
  created_at?: string
  description?: string
  due_on?: string
  id?: bigint
  open_issues?: bigint
  state?: StateType
  title?: string
  updated_at?: string
}
type PullRequestMeta = { draft?: boolean; html_url?: string; merged?: boolean; merged_at?: string }
type RepositoryMeta = { full_name?: string; id?: bigint; name?: string; owner?: string }
type Issue = {
  assets?: Attachment[]
  assignee?: User
  assignees?: User[]
  body?: string
  closed_at?: string
  comments?: bigint
  content_version?: bigint
  created_at?: string
  due_date?: string
  html_url?: string
  id?: bigint
  is_locked?: boolean
  labels?: Label[]
  milestone?: Milestone
  number?: bigint
  pin_order?: bigint
  projects?: Project[]
  pull_request?: PullRequestMeta
  ref?: string
  repository?: RepositoryMeta
  state?: StateType
  time_estimate?: bigint
  title?: string
  updated_at?: string
  url?: string
  user?: User
}
type MoveProjectIssueOption = { column_id: bigint; sorting?: bigint }
type ProjectWorkflowActions = {
  add_label_ids?: bigint[]
  column_id?: bigint
  issue_state?: string
  remove_label_ids?: bigint[]
}
type ProjectWorkflowFilters = {
  issue_type?: string
  label_ids?: bigint[]
  source_column_id?: bigint
  target_column_id?: bigint
}
type ProjectWorkflow = {
  actions?: ProjectWorkflowActions
  created_at?: string
  enabled?: boolean
  event?: string
  filters?: ProjectWorkflowFilters
  id?: bigint
  updated_at?: string
}
type CreateProjectWorkflowOption = {
  actions?: ProjectWorkflowActions
  enabled?: boolean
  event: string
  filters?: ProjectWorkflowFilters
}
type EditProjectWorkflowOption = {
  actions?: ProjectWorkflowActions
  enabled?: boolean
  filters?: ProjectWorkflowFilters
}
type RenameOrgOption = { new_name: string }
type RepoWritePermission = 'read' | 'write' | 'admin'
type CreateTeamOption = {
  can_create_org_repo?: boolean
  description?: string
  includes_all_repositories?: boolean
  name: string
  permission?: RepoWritePermission
  units?: string[]
  units_map?: { [key: string]: string }
  visibility?: TeamVisibility
}
type PackageFile = {
  id?: bigint
  md5?: string
  name?: string
  properties?: { [key: string]: string }
  sha1?: string
  sha256?: string
  sha512?: string
  size?: bigint
}
type MigrateRepoOptions = {
  auth_password?: string
  auth_token?: string
  auth_username?: string
  aws_access_key_id?: string
  aws_secret_access_key?: string
  clone_addr: string
  description?: string
  issues?: boolean
  labels?: boolean
  lfs?: boolean
  lfs_endpoint?: string
  milestones?: boolean
  mirror?: boolean
  mirror_interval?: string
  private?: boolean
  pull_requests?: boolean
  releases?: boolean
  repo_name: string
  repo_owner?: string
  service?:
    | 'git'
    | 'github'
    | 'gitea'
    | 'gitlab'
    | 'gogs'
    | 'onedev'
    | 'gitbucket'
    | 'codebase'
    | 'codecommit'
    | 'bitbucketserver'
    | 'forgejo'
    | 'bitbucket'
  uid?: bigint
  wiki?: boolean
}
type SearchResults = { data?: Repository[]; ok?: boolean }
type EditRepoOption = {
  allow_fast_forward_only_merge?: boolean
  allow_manual_merge?: boolean
  allow_merge_commits?: boolean
  allow_merge_update?: boolean
  allow_rebase?: boolean
  allow_rebase_explicit?: boolean
  allow_rebase_update?: boolean
  allow_squash_merge?: boolean
  archived?: boolean
  autodetect_manual_merge?: boolean
  default_allow_maintainer_edit?: boolean
  default_branch?: string
  default_delete_branch_after_merge?: boolean
  default_merge_style?: string
  default_update_style?: string
  description?: string
  enable_prune?: boolean
  external_tracker?: ExternalTracker
  external_wiki?: ExternalWiki
  has_actions?: boolean
  has_code?: boolean
  has_issues?: boolean
  has_packages?: boolean
  has_projects?: boolean
  has_pull_requests?: boolean
  has_releases?: boolean
  has_wiki?: boolean
  ignore_whitespace_conflicts?: boolean
  internal_tracker?: InternalTracker
  mirror_interval?: string
  mirror_password?: string
  mirror_token?: string
  mirror_username?: string
  name?: string
  private?: boolean
  projects_mode?: string
  pull_requests_creation_restriction?: string
  squash_merge_commit_message?: string
  template?: boolean
  website?: string
}
type ActionArtifact = {
  archive_download_url?: string
  created_at?: string
  expired?: boolean
  expires_at?: string
  id?: bigint
  name?: string
  size_in_bytes?: bigint
  updated_at?: string
  url?: string
  workflow_run?: ActionWorkflowRun
}
type ActionArtifactsResponse = { artifacts?: ActionArtifact[]; total_count?: bigint }
type ActionTask = {
  created_at?: string
  display_title?: string
  event?: string
  head_branch?: string
  head_sha?: string
  id?: bigint
  name?: string
  run_number?: bigint
  run_started_at?: string
  status?: string
  updated_at?: string
  url?: string
  workflow_id?: string
}
type ActionTaskResponse = { total_count?: bigint; workflow_runs?: ActionTask[] }
type ActionWorkflow = {
  badge_url?: string
  created_at?: string
  deleted_at?: string
  html_url?: string
  id?: string
  name?: string
  path?: string
  state?: string
  updated_at?: string
  url?: string
}
type ActionWorkflowResponse = { total_count?: bigint; workflows?: ActionWorkflow[] }
type CreateActionWorkflowDispatch = { inputs?: { [key: string]: string }; ref: string }
type RunDetails = { html_url?: string; run_url?: string; workflow_run_id?: bigint }
type UpdateRepoAvatarOption = { image?: string }
type MergeQueueGroupingStrategy = 'ALLGREEN' | 'HEADGREEN'
type MergeQueueMergeMethod = 'merge' | 'rebase' | 'rebase-merge' | 'squash'
type BranchProtectionMergeQueue = {
  check_response_timeout_minutes?: bigint
  grouping_strategy?: MergeQueueGroupingStrategy
  max_entries_to_build?: bigint
  max_entries_to_merge?: bigint
  merge_method?: MergeQueueMergeMethod
  min_entries_to_merge?: bigint
  min_entries_to_merge_wait_minutes?: bigint
}
type BranchProtection = {
  approvals_whitelist_teams?: string[]
  approvals_whitelist_username?: string[]
  block_admin_merge_override?: boolean
  block_on_codeowner_reviews?: boolean
  block_on_official_review_requests?: boolean
  block_on_outdated_branch?: boolean
  block_on_rejected_reviews?: boolean
  branch_name?: string
  bypass_allowlist_teams?: string[]
  bypass_allowlist_usernames?: string[]
  created_at?: string
  deletion_allowlist_teams?: string[]
  deletion_allowlist_usernames?: string[]
  dismiss_stale_approvals?: boolean
  enable_approvals_whitelist?: boolean
  enable_bypass_allowlist?: boolean
  enable_deletion?: boolean
  enable_deletion_allowlist?: boolean
  enable_force_push?: boolean
  enable_force_push_allowlist?: boolean
  enable_merge_whitelist?: boolean
  enable_push?: boolean
  enable_push_whitelist?: boolean
  enable_status_check?: boolean
  force_push_allowlist_deploy_keys?: boolean
  force_push_allowlist_teams?: string[]
  force_push_allowlist_usernames?: string[]
  ignore_stale_approvals?: boolean
  merge_queue?: BranchProtectionMergeQueue
  merge_whitelist_teams?: string[]
  merge_whitelist_usernames?: string[]
  priority?: bigint
  protected_file_patterns?: string
  push_whitelist_deploy_keys?: boolean
  push_whitelist_teams?: string[]
  push_whitelist_usernames?: string[]
  require_merge_queue?: boolean
  require_signed_commits?: boolean
  required_approvals?: bigint
  rule_name?: string
  status_check_contexts?: string[]
  unprotected_file_patterns?: string
  updated_at?: string
}
type BranchProtectionMergeQueueOption = {
  check_response_timeout_minutes?: bigint
  grouping_strategy?: MergeQueueGroupingStrategy
  max_entries_to_build?: bigint
  max_entries_to_merge?: bigint
  merge_method?: MergeQueueMergeMethod
  min_entries_to_merge?: bigint
  min_entries_to_merge_wait_minutes?: bigint
}
type CreateBranchProtectionOption = {
  approvals_whitelist_teams?: string[]
  approvals_whitelist_username?: string[]
  block_admin_merge_override?: boolean
  block_on_codeowner_reviews?: boolean
  block_on_official_review_requests?: boolean
  block_on_outdated_branch?: boolean
  block_on_rejected_reviews?: boolean
  branch_name?: string
  bypass_allowlist_teams?: string[]
  bypass_allowlist_usernames?: string[]
  deletion_allowlist_teams?: string[]
  deletion_allowlist_usernames?: string[]
  dismiss_stale_approvals?: boolean
  enable_approvals_whitelist?: boolean
  enable_bypass_allowlist?: boolean
  enable_deletion?: boolean
  enable_deletion_allowlist?: boolean
  enable_force_push?: boolean
  enable_force_push_allowlist?: boolean
  enable_merge_whitelist?: boolean
  enable_push?: boolean
  enable_push_whitelist?: boolean
  enable_status_check?: boolean
  force_push_allowlist_deploy_keys?: boolean
  force_push_allowlist_teams?: string[]
  force_push_allowlist_usernames?: string[]
  ignore_stale_approvals?: boolean
  merge_queue?: BranchProtectionMergeQueueOption
  merge_whitelist_teams?: string[]
  merge_whitelist_usernames?: string[]
  priority?: bigint
  protected_file_patterns?: string
  push_whitelist_deploy_keys?: boolean
  push_whitelist_teams?: string[]
  push_whitelist_usernames?: string[]
  require_merge_queue?: boolean
  require_signed_commits?: boolean
  required_approvals?: bigint
  rule_name?: string
  status_check_contexts?: string[]
  unprotected_file_patterns?: string
}
type UpdateBranchProtectionPriories = { ids?: bigint[] }
type EditBranchProtectionOption = {
  approvals_whitelist_teams?: string[]
  approvals_whitelist_username?: string[]
  block_admin_merge_override?: boolean
  block_on_codeowner_reviews?: boolean
  block_on_official_review_requests?: boolean
  block_on_outdated_branch?: boolean
  block_on_rejected_reviews?: boolean
  bypass_allowlist_teams?: string[]
  bypass_allowlist_usernames?: string[]
  deletion_allowlist_teams?: string[]
  deletion_allowlist_usernames?: string[]
  dismiss_stale_approvals?: boolean
  enable_approvals_whitelist?: boolean
  enable_bypass_allowlist?: boolean
  enable_deletion?: boolean
  enable_deletion_allowlist?: boolean
  enable_force_push?: boolean
  enable_force_push_allowlist?: boolean
  enable_merge_whitelist?: boolean
  enable_push?: boolean
  enable_push_whitelist?: boolean
  enable_status_check?: boolean
  force_push_allowlist_deploy_keys?: boolean
  force_push_allowlist_teams?: string[]
  force_push_allowlist_usernames?: string[]
  ignore_stale_approvals?: boolean
  merge_queue?: BranchProtectionMergeQueueOption
  merge_whitelist_teams?: string[]
  merge_whitelist_usernames?: string[]
  priority?: bigint
  protected_file_patterns?: string
  push_whitelist_deploy_keys?: boolean
  push_whitelist_teams?: string[]
  push_whitelist_usernames?: string[]
  require_merge_queue?: boolean
  require_signed_commits?: boolean
  required_approvals?: bigint
  status_check_contexts?: string[]
  unprotected_file_patterns?: string
}
type PayloadUser = { email?: string; name?: string; username?: string }
type PayloadCommitVerification = {
  payload?: string
  reason?: string
  signature?: string
  signer?: PayloadUser
  verified?: boolean
}
type PayloadCommit = {
  added?: string[]
  author?: PayloadUser
  committer?: PayloadUser
  id?: string
  message?: string
  modified?: string[]
  removed?: string[]
  timestamp?: string
  tree_id?: string
  url?: string
  verification?: PayloadCommitVerification
}
type Branch = {
  commit?: PayloadCommit
  effective_branch_protection_name?: string
  enable_status_check?: boolean
  name?: string
  protected?: boolean
  required_approvals?: bigint
  status_check_contexts?: string[]
  user_can_merge?: boolean
  user_can_push?: boolean
}
type CreateBranchRepoOption = {
  new_branch_name: string
  old_branch_name?: string
  old_ref_name?: string
}
type RenameBranchRepoOption = { name: string }
type UpdateBranchRepoOption = { force?: boolean; new_commit_id: string; old_commit_id?: string }
type CodeSearchTextMatchTerm = { indices?: bigint[]; text?: string }
type CodeSearchTextMatch = {
  fragment?: string
  matches?: CodeSearchTextMatchTerm[]
  object_type?: string
  object_url?: string
  property?: string
}
type CodeSearchResultItem = {
  html_url?: string
  language?: string
  name?: string
  path?: string
  repository?: Repository
  text_matches?: CodeSearchTextMatch[]
  url?: string
}
type CodeSearchResults = {
  incomplete_results?: boolean
  items?: CodeSearchResultItem[]
  total_count?: bigint
}
type AddCollaboratorOption = { permission?: RepoWritePermission }
type RepoCollaboratorPermission = { permission?: AccessLevelName; role_name?: string; user?: User }
type CommitUser = { date?: string; email?: string; name?: string }
type CommitMeta = { created?: string; sha?: string; url?: string }
type RepoCommit = {
  author?: CommitUser
  committer?: CommitUser
  message?: string
  tree?: CommitMeta
  url?: string
  verification?: PayloadCommitVerification
}
type CommitAffectedFiles = { filename?: string; status?: string }
type CommitStats = { additions?: bigint; deletions?: bigint; total?: bigint }
type Commit = {
  author?: User
  commit?: RepoCommit
  committer?: User
  created?: string
  files?: CommitAffectedFiles[]
  html_url?: string
  parents?: CommitMeta[]
  sha?: string
  stats?: CommitStats
  url?: string
}
type CommitStatusState =
  | 'pending'
  | 'running'
  | 'success'
  | 'error'
  | 'failure'
  | 'warning'
  | 'skipped'
type CommitStatus = {
  context?: string
  created_at?: string
  creator?: User
  description?: string
  id?: bigint
  status?: CommitStatusState
  target_url?: string
  updated_at?: string
  url?: string
}
type CombinedStatus = {
  commit_url?: string
  repository?: Repository
  sha?: string
  state?: CommitStatusState
  statuses?: CommitStatus[]
  total_count?: bigint
  url?: string
}
type PullRequestAutoMerge = {
  commit_message?: string
  commit_title?: string
  enabled_by?: User
  merge_method?: string
}
type PRBranchInfo = {
  label?: string
  ref?: string
  repo?: Repository
  repo_id?: bigint
  sha?: string
}
type PullRequest = {
  additions?: bigint
  allow_maintainer_edit?: boolean
  assignee?: User
  assignees?: User[]
  auto_merge?: PullRequestAutoMerge
  base?: PRBranchInfo
  body?: string
  changed_files?: bigint
  closed_at?: string
  comments?: bigint
  content_version?: bigint
  created_at?: string
  deletions?: bigint
  diff_url?: string
  draft?: boolean
  due_date?: string
  head?: PRBranchInfo
  html_url?: string
  id?: bigint
  is_locked?: boolean
  labels?: Label[]
  merge_base?: string
  merge_commit_sha?: string
  mergeable?: boolean
  merged?: boolean
  merged_at?: string
  merged_by?: User
  milestone?: Milestone
  number?: bigint
  patch_url?: string
  pin_order?: bigint
  requested_reviewers?: User[]
  requested_reviewers_teams?: Team[]
  review_comments?: bigint
  state?: StateType
  title?: string
  updated_at?: string
  url?: string
  user?: User
}
type Compare = { commits?: Commit[]; merge_base_commit?: Commit; total_commits?: bigint }
type FileLinksResponse = { git?: string; html?: string; self?: string }
type ContentsResponse = {
  _links?: FileLinksResponse
  content?: string
  download_url?: string
  encoding?: string
  git_url?: string
  html_url?: string
  last_author_date?: string
  last_commit_message?: string
  last_commit_sha?: string
  last_committer_date?: string
  lfs_oid?: string
  lfs_size?: bigint
  mode?: string
  name?: string
  path?: string
  sha?: string
  size?: bigint
  submodule_git_url?: string
  target?: string
  type?: string
  url?: string
}
type Identity = { email?: string; name?: string }
type CommitDateOptions = { author?: string; committer?: string }
type ChangeFileOperation = {
  content?: string
  from_path?: string
  operation: 'create' | 'update' | 'upload' | 'rename' | 'delete'
  path: string
  sha?: string
}
type ChangeFilesOptions = {
  author?: Identity
  branch?: string
  committer?: Identity
  dates?: CommitDateOptions
  files: ChangeFileOperation[]
  force_push?: boolean
  message?: string
  new_branch?: string
  signoff?: boolean
}
type FileCommitResponse = {
  author?: CommitUser
  committer?: CommitUser
  created?: string
  html_url?: string
  message?: string
  parents?: CommitMeta[]
  sha?: string
  tree?: CommitMeta
  url?: string
}
type FilesResponse = {
  commit?: FileCommitResponse
  files?: ContentsResponse[]
  verification?: PayloadCommitVerification
}
type ContentsExtResponse = { dir_contents?: ContentsResponse[]; file_contents?: ContentsResponse }
type DeleteFileOptions = {
  author?: Identity
  branch?: string
  committer?: Identity
  dates?: CommitDateOptions
  force_push?: boolean
  message?: string
  new_branch?: string
  sha: string
  signoff?: boolean
}
type FileDeleteResponse = {
  commit?: FileCommitResponse
  content?: any
  verification?: PayloadCommitVerification
}
type CreateFileOptions = {
  author?: Identity
  branch?: string
  committer?: Identity
  content: string
  dates?: CommitDateOptions
  force_push?: boolean
  message?: string
  new_branch?: string
  signoff?: boolean
}
type FileResponse = {
  commit?: FileCommitResponse
  content?: ContentsResponse
  verification?: PayloadCommitVerification
}
type UpdateFileOptions = {
  author?: Identity
  branch?: string
  committer?: Identity
  content: string
  dates?: CommitDateOptions
  force_push?: boolean
  from_path?: string
  message?: string
  new_branch?: string
  sha?: string
  signoff?: boolean
}
type ApplyDiffPatchFileOptions = {
  author?: Identity
  branch?: string
  committer?: Identity
  content: string
  dates?: CommitDateOptions
  force_push?: boolean
  message?: string
  new_branch?: string
  signoff?: boolean
}
type GetFilesOptions = { files?: string[] }
type CreateForkOption = { name?: string; organization?: string }
type GitBlobResponse = {
  content?: string
  encoding?: string
  lfs_oid?: string
  lfs_size?: bigint
  sha?: string
  size?: bigint
  url?: string
}
type Note = { commit?: Commit; message?: string }
type GitObject = { sha?: string; type?: string; url?: string }
type Reference = { object?: GitObject; ref?: string; url?: string }
type AnnotatedTagObject = { sha?: string; type?: string; url?: string }
type AnnotatedTag = {
  message?: string
  object?: AnnotatedTagObject
  sha?: string
  tag?: string
  tagger?: CommitUser
  url?: string
  verification?: PayloadCommitVerification
}
type GitEntry = {
  mode?: string
  path?: string
  sha?: string
  size?: bigint
  type?: string
  url?: string
}
type GitTreeResponse = {
  page?: bigint
  sha?: string
  total_count?: bigint
  tree?: GitEntry[]
  truncated?: boolean
  url?: string
}
type GitHook = { content?: string; is_active?: boolean; name?: string }
type EditGitHookOption = { content?: string }
type HookDeliveryRequest = {
  body?: string
  headers?: { [key: string]: string }
  http_method?: string
  url?: string
}
type HookDeliveryResponse = { body?: string; headers?: { [key: string]: string }; status?: bigint }
type HookDelivery = {
  delivered_at?: string
  event_type?: string
  is_delivered?: boolean
  is_succeeded?: boolean
  request?: HookDeliveryRequest
  response?: HookDeliveryResponse
  uuid?: string
}
type IssueConfigContactLink = { about?: string; name?: string; url?: string }
type IssueConfig = { blank_issues_enabled?: boolean; contact_links?: IssueConfigContactLink[] }
type IssueConfigValidation = { message?: string; valid?: boolean }
type IssueTemplateStringSlice = string[]
type IssueFormField = {
  attributes?: { [key: string]: any }
  id?: string
  type?: 'markdown' | 'textarea' | 'input' | 'dropdown' | 'checkboxes'
  validations?: { [key: string]: any }
  visible?: ('form' | 'content')[]
}
type IssueTemplate = {
  about?: string
  assignees?: IssueTemplateStringSlice
  body?: IssueFormField[]
  content?: string
  file_name?: string
  labels?: IssueTemplateStringSlice
  name?: string
  ref?: string
  title?: string
}
type CreateIssueOption = {
  assignee?: string
  assignees?: string[]
  body?: string
  closed?: boolean
  due_date?: string
  labels?: bigint[]
  milestone?: bigint
  projects?: bigint[]
  ref?: string
  title: string
}
type EditIssueCommentOption = { body: string }
type EditAttachmentOptions = { name?: string }
type EditReactionOption = { content?: string }
type Reaction = { content?: string; created_at?: string; user?: User }
type EditIssueOption = {
  assignee?: string
  assignees?: string[]
  body?: string
  content_version?: bigint
  due_date?: string
  milestone?: bigint
  projects?: bigint[]
  ref?: string
  state?: string
  title?: string
  unset_due_date?: boolean
}
type IssueAssigneesOption = { assignees?: string[] }
type IssueMeta = { index?: bigint; owner?: string; repo?: string }
type CreateIssueCommentOption = { body: string }
type EditDeadlineOption = { due_date?: string }
type IssueDeadline = { due_date?: string }
type IssueLabelsOption = { labels?: any[] }
type LockIssueOption = { lock_reason?: string }
type WatchInfo = {
  created_at?: string
  ignored?: boolean
  reason?: any
  repository_url?: string
  subscribed?: boolean
  url?: string
}
type TrackedTime = {
  created?: string
  id?: bigint
  issue?: Issue
  issue_id?: bigint
  time?: bigint
  user_id?: bigint
  user_name?: string
}
type TimelineComment = {
  assignee?: User
  assignee_team?: Team
  body?: string
  created_at?: string
  dependent_issue?: Issue
  html_url?: string
  id?: bigint
  issue_url?: string
  label?: Label
  milestone?: Milestone
  new_ref?: string
  new_title?: string
  old_milestone?: Milestone
  old_project_id?: bigint
  old_ref?: string
  old_title?: string
  project_id?: bigint
  pull_request_url?: string
  ref_action?: string
  ref_comment?: Comment
  ref_commit_sha?: string
  ref_issue?: Issue
  removed_assignee?: boolean
  resolve_doer?: User
  review_id?: bigint
  tracked_time?: TrackedTime
  type?: string
  updated_at?: string
  user?: User
}
type AddTimeOption = { created?: string; time: bigint; user_name?: string }
type DeployKey = {
  created_at?: string
  fingerprint?: string
  id?: bigint
  key?: string
  key_id?: bigint
  key_type?: 'ssh' | 'token'
  read_only?: boolean
  repository?: Repository
  title?: string
  token?: string
  url?: string
}
type CreateDeployKeyTokenOption = { read_only?: boolean; title: string }
type MergeQueueEntry = {
  base_branch?: string
  enqueued_at?: string
  enqueuer?: User
  head_sha?: string
  jump?: boolean
  merge_group_head_ref?: string
  merge_group_head_sha?: string
  position?: bigint
  pull_request_index?: bigint
  state?: 'queued' | 'awaiting_checks' | 'mergeable' | 'unmergeable'
}
type MergeUpstreamRequest = { branch?: string; ff_only?: boolean }
type MergeUpstreamResponse = { merge_type?: string }
type CreateMilestoneOption = {
  description?: string
  due_on?: string
  state?: StateType
  title?: string
}
type EditMilestoneOption = {
  description?: string
  due_on?: string
  state?: StateType
  title?: string
}
type NewIssuePinsAllowed = { issues?: boolean; pull_requests?: boolean }
type CreatePullRequestOption = {
  allow_maintainer_edit?: boolean
  assignee?: string
  assignees?: string[]
  base?: string
  body?: string
  due_date?: string
  head?: string
  labels?: bigint[]
  milestone?: bigint
  reviewers?: string[]
  team_reviewers?: string[]
  title?: string
}
type EditPullRequestOption = {
  allow_maintainer_edit?: boolean
  assignee?: string
  assignees?: string[]
  base?: string
  body?: string
  content_version?: bigint
  due_date?: string
  labels?: bigint[]
  milestone?: bigint
  state?: string
  title?: string
  unset_due_date?: boolean
}
type CreatePullReviewCommentReplyOptions = { body?: string }
type PullReviewComment = {
  body?: string
  commit_id?: string
  created_at?: string
  diff_hunk?: string
  html_url?: string
  id?: bigint
  original_commit_id?: string
  original_position?: bigint
  path?: string
  position?: bigint
  pull_request_review_id?: bigint
  pull_request_url?: string
  resolver?: User
  updated_at?: string
  user?: User
}
type ChangedFile = {
  additions?: bigint
  changes?: bigint
  contents_url?: string
  deletions?: bigint
  filename?: string
  html_url?: string
  previous_filename?: string
  raw_url?: string
  status?: string
}
type MergePullRequestOption = {
  delete_branch_after_merge?: boolean
  do: 'merge' | 'rebase' | 'rebase-merge' | 'squash' | 'fast-forward-only' | 'manually-merged'
  force_merge?: boolean
  head_commit_id?: string
  merge_commit_id?: string
  merge_message_field?: string
  merge_title_field?: string
  merge_when_checks_succeed?: boolean
}
type AddToMergeQueueOption = { head_commit_id?: string; jump?: boolean }
type PullReviewRequestOptions = { reviewers?: string[]; team_reviewers?: string[] }
type ReviewStateType = 'APPROVED' | 'PENDING' | 'COMMENT' | 'REQUEST_CHANGES' | 'REQUEST_REVIEW'
type PullReview = {
  body?: string
  comments_count?: bigint
  commit_id?: string
  dismissed?: boolean
  html_url?: string
  id?: bigint
  official?: boolean
  pull_request_url?: string
  stale?: boolean
  state?: ReviewStateType
  submitted_at?: string
  team?: Team
  updated_at?: string
  user?: User
}
type CreatePullReviewComment = {
  body?: string
  new_position?: bigint
  old_position?: bigint
  path: string
}
type CreatePullReviewOptions = {
  body?: string
  comments?: CreatePullReviewComment[]
  commit_id?: string
  event?: ReviewStateType
}
type SubmitPullReviewOptions = { body?: string; event?: ReviewStateType }
type UpdatePullReviewOptions = { body: string }
type DismissPullReviewOptions = { message?: string; priors?: boolean }
type PushMirror = {
  created?: string
  interval?: string
  last_error?: string
  last_update?: string
  remote_address?: string
  remote_name?: string
  repo_name?: string
  sync_on_commit?: boolean
}
type CreatePushMirrorOption = {
  interval?: string
  remote_address?: string
  remote_password?: string
  remote_username?: string
  sync_on_commit?: boolean
}
type Release = {
  assets?: Attachment[]
  author?: User
  body?: string
  created_at?: string
  draft?: boolean
  html_url?: string
  id?: bigint
  name?: string
  prerelease?: boolean
  published_at?: string
  tag_name?: string
  tarball_url?: string
  target_commitish?: string
  upload_url?: string
  url?: string
  zipball_url?: string
}
type MakeLatest = 'true' | 'false' | 'legacy'
type CreateReleaseOption = {
  body?: string
  draft?: boolean
  make_latest?: MakeLatest
  name?: string
  prerelease?: boolean
  tag_message?: string
  tag_name: string
  target_commitish?: string
}
type EditReleaseOption = {
  body?: string
  draft?: boolean
  make_latest?: MakeLatest
  name?: string
  prerelease?: boolean
  tag_name?: string
  target_commitish?: string
}
type CreateStatusOption = {
  context?: string
  description?: string
  state?: CommitStatusState
  target_url?: string
}
type TagProtection = {
  created_at?: string
  id?: bigint
  name_pattern?: string
  updated_at?: string
  whitelist_teams?: string[]
  whitelist_usernames?: string[]
}
type CreateTagProtectionOption = {
  name_pattern?: string
  whitelist_teams?: string[]
  whitelist_usernames?: string[]
}
type EditTagProtectionOption = {
  name_pattern?: string
  whitelist_teams?: string[]
  whitelist_usernames?: string[]
}
type Tag = {
  commit?: CommitMeta
  id?: string
  message?: string
  name?: string
  tarball_url?: string
  zipball_url?: string
}
type CreateTagOption = { message?: string; tag_name: string; target?: string }
type TopicName = { topics?: string[] }
type RepoTopicOptions = { topics?: string[] }
type TransferRepoOption = { new_owner: string; team_ids?: bigint[] }
type CreateWikiPageOptions = { content_base64?: string; message?: string; title?: string }
type WikiCommit = { author?: CommitUser; commiter?: CommitUser; message?: string; sha?: string }
type WikiPage = {
  commit_count?: bigint
  content_base64?: string
  footer?: string
  html_url?: string
  last_commit?: WikiCommit
  sidebar?: string
  sub_url?: string
  title?: string
}
type WikiPageMetaData = {
  html_url?: string
  last_commit?: WikiCommit
  sub_url?: string
  title?: string
}
type WikiCommitList = { commits?: WikiCommit[]; count?: bigint }
type GenerateRepoOption = {
  avatar?: boolean
  default_branch?: string
  description?: string
  git_content?: boolean
  git_hooks?: boolean
  labels?: boolean
  name: string
  owner: string
  private?: boolean
  protected_branch?: boolean
  topics?: boolean
  webhooks?: boolean
}
type GeneralAPISettings = {
  default_git_trees_per_page?: bigint
  default_max_blob_size?: bigint
  default_max_response_size?: bigint
  default_paging_num?: bigint
  max_response_items?: bigint
}
type GeneralAttachmentSettings = {
  allowed_types?: string
  enabled?: boolean
  max_files?: bigint
  max_size?: bigint
}
type GeneralRepoSettings = {
  http_git_disabled?: boolean
  lfs_disabled?: boolean
  migrations_disabled?: boolean
  mirrors_disabled?: boolean
  stars_disabled?: boolean
  time_tracking_disabled?: boolean
}
type GeneralUISettings = {
  allowed_reactions?: string[]
  custom_emojis?: string[]
  default_theme?: string
}
type EditTeamOption = {
  can_create_org_repo?: boolean
  description?: string
  includes_all_repositories?: boolean
  name: string
  permission?: RepoWritePermission
  units?: string[]
  units_map?: { [key: string]: string }
  visibility?: TeamVisibility
}
type UserMeta = { id?: bigint; login?: string }
type CurrentAccessToken = {
  created_at?: string
  id?: bigint
  last_used_at?: string
  name?: string
  scopes?: string[]
  user?: UserMeta
}
type TopicResponse = {
  created?: string
  id?: bigint
  repo_count?: bigint
  topic_name?: string
  updated?: string
}
type TopicListResponse = { topics?: TopicResponse[] }
type OAuth2Application = {
  client_id?: string
  client_secret?: string
  confidential_client?: boolean
  created?: string
  enable_device_flow?: boolean
  id?: bigint
  name?: string
  redirect_uris?: string[]
  skip_secondary_authorization?: boolean
}
type CreateOAuth2ApplicationOptions = {
  confidential_client?: boolean
  enable_device_flow?: boolean
  name?: string
  redirect_uris?: string[]
  skip_secondary_authorization?: boolean
}
type DeleteEmailOption = { emails?: string[] }
type CreateEmailOption = { emails?: string[] }
type GPGKeyEmail = { email?: string; verified?: boolean }
type GPGKey = {
  can_certify?: boolean
  can_encrypt_comms?: boolean
  can_encrypt_storage?: boolean
  can_sign?: boolean
  created_at?: string
  emails?: GPGKeyEmail[]
  expires_at?: string
  id?: bigint
  key_id?: string
  primary_key_id?: string
  public_key?: string
  subkeys?: GPGKey[]
  verified?: boolean
}
type CreateGPGKeyOption = { armored_public_key: string; armored_signature?: string }
type UserSettings = {
  description?: string
  diff_view_style?: string
  full_name?: string
  hide_activity?: boolean
  hide_email?: boolean
  language?: string
  location?: string
  theme?: string
  website?: string
}
type UserSettingsOptions = {
  description?: string
  diff_view_style?: string
  full_name?: string
  hide_activity?: boolean
  hide_email?: boolean
  language?: string
  location?: string
  theme?: string
  website?: string
}
type StopWatch = {
  created?: string
  duration?: string
  issue_index?: bigint
  issue_title?: string
  repo_name?: string
  repo_owner_name?: string
  seconds?: bigint
}
type TimeStamp = bigint
type UserHeatmapData = { contributions?: bigint; timestamp?: TimeStamp }
type OrganizationPermissions = {
  can_create_repository?: boolean
  can_read?: boolean
  can_write?: boolean
  is_admin?: boolean
  is_owner?: boolean
}
type AccessToken = {
  created_at?: string
  id?: bigint
  last_used_at?: string
  name?: string
  scopes?: string[]
  sha1?: string
  token_last_eight?: string
}
type CreateAccessTokenOption = { name: string; scopes?: string[] }
type ServerVersion = { version?: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/admin/actions/jobs': {
      $get:
        | {
            input: {
              query: {
                status?: string
                page?: unknown
                limit?: unknown
                sort?: string
                order?: string
              }
            }
            output: ActionWorkflowJobsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                status?: string
                page?: unknown
                limit?: unknown
                sort?: string
                order?: string
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/actions/runners': {
      $get:
        | {
            input: { query: { disabled?: string } }
            output: ActionRunnersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { disabled?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/actions/runners/registration-token': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/admin/actions/runners/:runner_id': {
      $delete:
        | { input: { param: { runner_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { runner_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { runner_id: string } }
            output: ActionRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { runner_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { runner_id: string } } & { json: EditActionRunnerOption }
            output: ActionRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { runner_id: string } } & { json: EditActionRunnerOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/actions/runs': {
      $get:
        | {
            input: {
              query: {
                event?: string
                branch?: string
                status?: string
                actor?: string
                head_sha?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: ActionWorkflowRunsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                event?: string
                branch?: string
                status?: string
                actor?: string
                head_sha?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/actions/variables': {
      $get:
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: ActionVariable[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/actions/variables/:variablename': {
      $delete:
        | {
            input: { param: { variablename: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { variablename: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { variablename: string } }
            output: ActionVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { variablename: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { variablename: string } } & { json: CreateVariableOption }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { variablename: string } } & { json: CreateVariableOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { variablename: string } } & { json: UpdateVariableOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { variablename: string } } & { json: UpdateVariableOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/cron': {
      $get:
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: Cron[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/cron/:task': {
      $post:
        | { input: { param: { task: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { task: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/emails': {
      $get:
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: Email[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/emails/search': {
      $get:
        | {
            input: { query: { q?: string; page?: unknown; limit?: unknown } }
            output: Email[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { q?: string; page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/hooks': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown; type?: 'system' | 'default' | 'all' } }
        output: Hook[]
        outputFormat: 'json'
        status: 200
      }
      $post: { input: { json: CreateHookOption }; output: Hook; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/admin/hooks/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
      $get: { input: { param: { id: unknown } }; output: Hook; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { param: { id: unknown } } & { json: EditHookOption }
        output: Hook
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/admin/orgs': {
      $get:
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: Organization[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/packages': {
      $get:
        | {
            input: {
              query: {
                page?: unknown
                limit?: unknown
                type?:
                  | 'alpine'
                  | 'arch'
                  | 'cargo'
                  | 'chef'
                  | 'composer'
                  | 'conan'
                  | 'conda'
                  | 'container'
                  | 'cran'
                  | 'debian'
                  | 'generic'
                  | 'go'
                  | 'helm'
                  | 'maven'
                  | 'npm'
                  | 'nuget'
                  | 'pub'
                  | 'pypi'
                  | 'rpm'
                  | 'rubygems'
                  | 'swift'
                  | 'terraform'
                  | 'terraform-module'
                  | 'vagrant'
                q?: string
              }
            }
            output: Package[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page?: unknown
                limit?: unknown
                type?:
                  | 'alpine'
                  | 'arch'
                  | 'cargo'
                  | 'chef'
                  | 'composer'
                  | 'conan'
                  | 'conda'
                  | 'container'
                  | 'cran'
                  | 'debian'
                  | 'generic'
                  | 'go'
                  | 'helm'
                  | 'maven'
                  | 'npm'
                  | 'nuget'
                  | 'pub'
                  | 'pypi'
                  | 'rpm'
                  | 'rubygems'
                  | 'swift'
                  | 'terraform'
                  | 'terraform-module'
                  | 'vagrant'
                q?: string
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/users': {
      $get:
        | {
            input: {
              query: {
                source_id?: unknown
                login_name?: string
                page?: unknown
                limit?: unknown
                sort?: string
                order?: string
                q?: string
                visibility?: string
                is_active?: string
                is_admin?: string
                is_restricted?: string
                is_2fa_enabled?: string
                is_prohibit_login?: string
              }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                source_id?: unknown
                login_name?: string
                page?: unknown
                limit?: unknown
                sort?: string
                order?: string
                q?: string
                visibility?: string
                is_active?: string
                is_admin?: string
                is_restricted?: string
                is_2fa_enabled?: string
                is_prohibit_login?: string
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | { input: { json: CreateUserOption }; output: User; outputFormat: 'json'; status: 201 }
        | { input: { json: CreateUserOption }; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/admin/users/:username': {
      $delete:
        | {
            input: { param: { username: string } } & { query: { purge?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { username: string } } & { query: { purge?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { username: string } } & { json: EditUserOption }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { json: EditUserOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/users/:username/badges': {
      $delete:
        | {
            input: { param: { username: string } } & { json: UserBadgeOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { username: string } } & { json: UserBadgeOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { username: string } }
            output: Badge[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { username: string } } & { json: UserBadgeOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { username: string } } & { json: UserBadgeOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/users/:username/keys': {
      $post:
        | {
            input: { param: { username: string } } & { json: CreateKeyOption }
            output: PublicKey
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { username: string } } & { json: CreateKeyOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/users/:username/keys/:id': {
      $delete:
        | {
            input: { param: { username: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { username: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/users/:username/orgs': {
      $post:
        | {
            input: { param: { username: string } } & { json: CreateOrgOption }
            output: Organization
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { username: string } } & { json: CreateOrgOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/users/:username/rename': {
      $post:
        | {
            input: { param: { username: string } } & { json: RenameUserOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { username: string } } & { json: RenameUserOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/admin/users/:username/repos': {
      $post:
        | {
            input: { param: { username: string } } & { json: CreateRepoOption }
            output: Repository
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { username: string } } & { json: CreateRepoOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/gitignore/templates': {
      $get: { input: {}; output: string[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/gitignore/templates/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: GitignoreTemplateInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/label/templates': { $get: { input: {}; output: string[]; outputFormat: 'json'; status: 200 } }
  } & {
    '/label/templates/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: LabelTemplate[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/licenses': {
      $get: { input: {}; output: LicensesTemplateListEntry[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/licenses/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: LicenseTemplateInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/markdown': {
      $post:
        | { input: { json: MarkdownOption }; output: string; outputFormat: 'json'; status: 200 }
        | { input: { json: MarkdownOption }; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/markdown/raw': {
      $post:
        | { input: {}; output: string; outputFormat: 'json'; status: 200 }
        | { input: {}; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/markup': {
      $post:
        | { input: { json: MarkupOption }; output: string; outputFormat: 'json'; status: 200 }
        | { input: { json: MarkupOption }; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/notifications': {
      $get: {
        input: {
          query: {
            all?: string
            'status-types'?: unknown
            'subject-type'?: unknown
            since?: string
            before?: string
            page?: unknown
            limit?: unknown
          }
        }
        output: NotificationThread[]
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: {
          query: {
            last_read_at?: string
            all?: string
            'status-types'?: unknown
            'to-status'?: string
          }
        }
        output: NotificationThread[]
        outputFormat: 'json'
        status: 205
      }
    }
  } & {
    '/notifications/new': {
      $get: { input: {}; output: NotificationCount; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/notifications/threads/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: NotificationThread
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: APIError; outputFormat: 'json'; status: 200 }
      $patch:
        | {
            input: { param: { id: string } } & { query: { 'to-status'?: string } }
            output: NotificationThread
            outputFormat: 'json'
            status: 205
          }
        | {
            input: { param: { id: string } } & { query: { 'to-status'?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/org/:org/repos': {
      $post:
        | {
            input: { param: { org: string } } & { json: CreateRepoOption }
            output: Repository
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { org: string } } & { json: CreateRepoOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown } }
        output: Organization[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { json: CreateOrgOption }
            output: Organization
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: CreateOrgOption }; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/orgs/:org': {
      $delete:
        | { input: { param: { org: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { org: string } }; output: APIError; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { org: string } }
            output: Organization
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { org: string } }; output: APIError; outputFormat: 'json'; status: 200 }
      $patch:
        | {
            input: { param: { org: string } } & { json: EditOrgOption }
            output: Organization
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & { json: EditOrgOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/actions/jobs': {
      $get:
        | {
            input: { param: { org: string } } & {
              query: { status?: string; page?: unknown; limit?: unknown }
            }
            output: ActionWorkflowJobsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & {
              query: { status?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/actions/runners': {
      $get:
        | {
            input: { param: { org: string } } & { query: { disabled?: string } }
            output: ActionRunnersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & { query: { disabled?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/actions/runners/registration-token': {
      $post: { input: { param: { org: string } }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/orgs/:org/actions/runners/:runner_id': {
      $delete:
        | {
            input: { param: { org: string; runner_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; runner_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { org: string; runner_id: string } }
            output: ActionRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; runner_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { org: string; runner_id: string } } & { json: EditActionRunnerOption }
            output: ActionRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; runner_id: string } } & { json: EditActionRunnerOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/actions/runs': {
      $get:
        | {
            input: { param: { org: string } } & {
              query: {
                event?: string
                branch?: string
                status?: string
                actor?: string
                head_sha?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: ActionWorkflowRunsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & {
              query: {
                event?: string
                branch?: string
                status?: string
                actor?: string
                head_sha?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/actions/secrets': {
      $get:
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: Secret[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/actions/secrets/:secretname': {
      $delete:
        | {
            input: { param: { org: string; secretname: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; secretname: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { org: string; secretname: string } } & {
              json: CreateOrUpdateSecretOption
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { org: string; secretname: string } } & {
              json: CreateOrUpdateSecretOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; secretname: string } } & {
              json: CreateOrUpdateSecretOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/actions/variables': {
      $get:
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: ActionVariable[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/actions/variables/:variablename': {
      $delete:
        | {
            input: { param: { org: string; variablename: string } }
            output: ActionVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; variablename: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { org: string; variablename: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; variablename: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { org: string; variablename: string } }
            output: ActionVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; variablename: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { org: string; variablename: string } } & { json: CreateVariableOption }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { org: string; variablename: string } } & { json: CreateVariableOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { org: string; variablename: string } } & { json: UpdateVariableOption }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { org: string; variablename: string } } & { json: UpdateVariableOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; variablename: string } } & { json: UpdateVariableOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/activities/feeds': {
      $get:
        | {
            input: { param: { org: string } } & {
              query: { date?: string; page?: unknown; limit?: unknown }
            }
            output: Activity[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & {
              query: { date?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/avatar': {
      $delete:
        | { input: { param: { org: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { org: string } }; output: APIError; outputFormat: 'json'; status: 200 }
      $post:
        | {
            input: { param: { org: string } } & { json: UpdateUserAvatarOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string } } & { json: UpdateUserAvatarOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/blocks': {
      $get: {
        input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
        output: User[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/orgs/:org/blocks/:username': {
      $delete:
        | {
            input: { param: { org: string; username: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { org: string; username: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { org: string; username: string } } & { query: { note?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; username: string } } & { query: { note?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/hooks': {
      $get:
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: Hook[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { org: string } } & { json: CreateHookOption }
            output: Hook
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { org: string } } & { json: CreateHookOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/hooks/:id': {
      $delete:
        | {
            input: { param: { org: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { org: string; id: unknown } }
            output: Hook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { org: string; id: unknown } } & { json: EditHookOption }
            output: Hook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown } } & { json: EditHookOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/labels': {
      $get:
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: Label[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { org: string } } & { json: CreateLabelOption }
            output: Label
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { org: string } } & { json: CreateLabelOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/labels/:id': {
      $delete:
        | {
            input: { param: { org: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { org: string; id: string } }
            output: Label
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { org: string; id: string } } & { json: EditLabelOption }
            output: Label
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: string } } & { json: EditLabelOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/members': {
      $get:
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/members/:username': {
      $delete:
        | {
            input: { param: { org: string; username: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { org: string; username: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; username: string } }
            output: {}
            outputFormat: string
            status: 303
          }
        | {
            input: { param: { org: string; username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects': {
      $get:
        | {
            input: { param: { org: string } } & {
              query: { state?: 'open' | 'closed' | 'all'; page?: unknown; limit?: unknown }
            }
            output: Project[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & {
              query: { state?: 'open' | 'closed' | 'all'; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { org: string } } & { json: CreateProjectOption }
            output: Project
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { org: string } } & { json: CreateProjectOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects/:id': {
      $delete:
        | {
            input: { param: { org: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { org: string; id: unknown } }
            output: Project
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { org: string; id: unknown } } & { json: EditProjectOption }
            output: Project
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown } } & { json: EditProjectOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects/:id/columns': {
      $get:
        | {
            input: { param: { org: string; id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: ProjectColumn[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { org: string; id: unknown } } & { json: CreateProjectColumnOption }
            output: ProjectColumn
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { org: string; id: unknown } } & { json: CreateProjectColumnOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects/:id/columns/move': {
      $post:
        | {
            input: { param: { org: string; id: unknown } } & { json: MoveProjectColumnsOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; id: unknown } } & { json: MoveProjectColumnsOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects/:id/columns/:column_id': {
      $delete:
        | {
            input: { param: { org: string; id: unknown; column_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; id: unknown; column_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { org: string; id: unknown; column_id: unknown } }
            output: ProjectColumn
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown; column_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { org: string; id: unknown; column_id: unknown } } & {
              json: EditProjectColumnOption
            }
            output: ProjectColumn
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown; column_id: unknown } } & {
              json: EditProjectColumnOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects/:id/columns/:column_id/default': {
      $post:
        | {
            input: { param: { org: string; id: unknown; column_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; id: unknown; column_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects/:id/columns/:column_id/issues': {
      $get:
        | {
            input: { param: { org: string; id: unknown; column_id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Issue[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown; column_id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id': {
      $delete:
        | {
            input: { param: { org: string; id: unknown; column_id: unknown; issue_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; id: unknown; column_id: unknown; issue_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { org: string; id: unknown; column_id: unknown; issue_id: unknown } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { org: string; id: unknown; column_id: unknown; issue_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects/:id/issues/:issue_id/move': {
      $post:
        | {
            input: { param: { org: string; id: unknown; issue_id: unknown } } & {
              json: MoveProjectIssueOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; id: unknown; issue_id: unknown } } & {
              json: MoveProjectIssueOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects/:id/workflows': {
      $get:
        | {
            input: { param: { org: string; id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: ProjectWorkflow[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { org: string; id: unknown } } & { json: CreateProjectWorkflowOption }
            output: ProjectWorkflow
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { org: string; id: unknown } } & { json: CreateProjectWorkflowOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/projects/:id/workflows/:workflow_id': {
      $delete:
        | {
            input: { param: { org: string; id: unknown; workflow_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; id: unknown; workflow_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { org: string; id: unknown; workflow_id: unknown } }
            output: ProjectWorkflow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown; workflow_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { org: string; id: unknown; workflow_id: unknown } } & {
              json: EditProjectWorkflowOption
            }
            output: ProjectWorkflow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string; id: unknown; workflow_id: unknown } } & {
              json: EditProjectWorkflowOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/public_members': {
      $get:
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/public_members/:username': {
      $delete:
        | {
            input: { param: { org: string; username: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { org: string; username: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { org: string; username: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string; username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/rename': {
      $post:
        | {
            input: { param: { org: string } } & { json: RenameOrgOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { org: string } } & { json: RenameOrgOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/repos': {
      $delete:
        | { input: { param: { org: string } }; output: {}; outputFormat: string; status: 202 }
        | { input: { param: { org: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { org: string } }; output: APIError; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: Repository[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { org: string } } & { json: CreateRepoOption }
            output: Repository
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { org: string } } & { json: CreateRepoOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/teams': {
      $get:
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: Team[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { org: string } } & { json: CreateTeamOption }
            output: Team
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { org: string } } & { json: CreateTeamOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/orgs/:org/teams/search': {
      $get:
        | {
            input: { param: { org: string } } & {
              query: { q?: string; include_desc?: string; page?: unknown; limit?: unknown }
            }
            output: { data?: Team[]; ok?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org: string } } & {
              query: { q?: string; include_desc?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/packages/:owner': {
      $get:
        | {
            input: { param: { owner: string } } & {
              query: {
                page?: unknown
                limit?: unknown
                type?:
                  | 'alpine'
                  | 'arch'
                  | 'cargo'
                  | 'chef'
                  | 'composer'
                  | 'conan'
                  | 'conda'
                  | 'container'
                  | 'cran'
                  | 'debian'
                  | 'generic'
                  | 'go'
                  | 'helm'
                  | 'maven'
                  | 'npm'
                  | 'nuget'
                  | 'pub'
                  | 'pypi'
                  | 'rpm'
                  | 'rubygems'
                  | 'swift'
                  | 'terraform'
                  | 'terraform-module'
                  | 'vagrant'
                q?: string
              }
            }
            output: Package[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string } } & {
              query: {
                page?: unknown
                limit?: unknown
                type?:
                  | 'alpine'
                  | 'arch'
                  | 'cargo'
                  | 'chef'
                  | 'composer'
                  | 'conan'
                  | 'conda'
                  | 'container'
                  | 'cran'
                  | 'debian'
                  | 'generic'
                  | 'go'
                  | 'helm'
                  | 'maven'
                  | 'npm'
                  | 'nuget'
                  | 'pub'
                  | 'pypi'
                  | 'rpm'
                  | 'rubygems'
                  | 'swift'
                  | 'terraform'
                  | 'terraform-module'
                  | 'vagrant'
                q?: string
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/packages/:owner/:type/:name': {
      $delete:
        | {
            input: { param: { owner: string; type: string; name: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; type: string; name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; type: string; name: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Package[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; type: string; name: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/packages/:owner/:type/:name/-/latest': {
      $get:
        | {
            input: { param: { owner: string; type: string; name: string } }
            output: Package
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; type: string; name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/packages/:owner/:type/:name/-/link/:repo_name': {
      $post:
        | {
            input: { param: { owner: string; type: string; name: string; repo_name: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; type: string; name: string; repo_name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/packages/:owner/:type/:name/-/unlink': {
      $post:
        | {
            input: { param: { owner: string; type: string; name: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; type: string; name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/packages/:owner/:type/:name/:version': {
      $delete:
        | {
            input: { param: { owner: string; type: string; name: string; version: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; type: string; name: string; version: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; type: string; name: string; version: string } }
            output: Package
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; type: string; name: string; version: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/packages/:owner/:type/:name/:version/files': {
      $get:
        | {
            input: { param: { owner: string; type: string; name: string; version: string } }
            output: PackageFile[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; type: string; name: string; version: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/issues/search': {
      $get:
        | {
            input: {
              query: {
                state?: 'open' | 'closed' | 'all'
                labels?: string
                milestones?: string
                q?: string
                type?: 'issues' | 'pulls'
                since?: string
                before?: string
                assigned?: string
                created?: string
                mentioned?: string
                review_requested?: string
                reviewed?: string
                owner?: string
                created_by?: string
                team?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: Issue[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                state?: 'open' | 'closed' | 'all'
                labels?: string
                milestones?: string
                q?: string
                type?: 'issues' | 'pulls'
                since?: string
                before?: string
                assigned?: string
                created?: string
                mentioned?: string
                review_requested?: string
                reviewed?: string
                owner?: string
                created_by?: string
                team?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/migrate': {
      $post:
        | {
            input: { json: MigrateRepoOptions }
            output: Repository
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: MigrateRepoOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/search': {
      $get:
        | {
            input: {
              query: {
                q?: string
                topic?: string
                includeDesc?: string
                uid?: unknown
                priority_owner_id?: unknown
                team_id?: unknown
                starredBy?: unknown
                private?: string
                is_private?: string
                template?: string
                archived?: string
                mode?: string
                exclusive?: string
                sort?: string
                order?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: SearchResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                q?: string
                topic?: string
                includeDesc?: string
                uid?: unknown
                priority_owner_id?: unknown
                team_id?: unknown
                starredBy?: unknown
                private?: string
                is_private?: string
                template?: string
                archived?: string
                mode?: string
                exclusive?: string
                sort?: string
                order?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo': {
      $delete:
        | {
            input: { param: { owner: string; repo: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: Repository
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string } } & { json: EditRepoOption }
            output: Repository
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: EditRepoOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/artifacts': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & { query: { name?: string } }
            output: ActionArtifactsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & { query: { name?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/artifacts/:artifact_id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; artifact_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; artifact_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; artifact_id: string } }
            output: ActionArtifact
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; artifact_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/artifacts/:artifact_id/zip': {
      $get:
        | {
            input: { param: { owner: string; repo: string; artifact_id: string } }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { param: { owner: string; repo: string; artifact_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/jobs': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                status?: string
                page?: unknown
                limit?: unknown
                sort?: string
                order?: string
              }
            }
            output: ActionWorkflowJobsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                status?: string
                page?: unknown
                limit?: unknown
                sort?: string
                order?: string
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/jobs/:job_id': {
      $get:
        | {
            input: { param: { owner: string; repo: string; job_id: string } }
            output: ActionWorkflowJob
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; job_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/jobs/:job_id/logs': {
      $get:
        | {
            input: { param: { owner: string; repo: string; job_id: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; job_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runners': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & { query: { disabled?: string } }
            output: ActionRunnersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & { query: { disabled?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runners/registration-token': {
      $post: {
        input: { param: { owner: string; repo: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/repos/:owner/:repo/actions/runners/:runner_id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; runner_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; runner_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; runner_id: string } }
            output: ActionRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; runner_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; runner_id: string } } & {
              json: EditActionRunnerOption
            }
            output: ActionRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; runner_id: string } } & {
              json: EditActionRunnerOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                event?: string
                branch?: string
                status?: string
                actor?: string
                head_sha?: string
                exclude_pull_requests?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: ActionWorkflowRunsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                event?: string
                branch?: string
                status?: string
                actor?: string
                head_sha?: string
                exclude_pull_requests?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: ActionWorkflowRun
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/approve': {
      $post:
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: ActionWorkflowRun
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/artifacts': {
      $get:
        | {
            input: { param: { owner: string; repo: string; run: unknown } } & {
              query: { name?: string }
            }
            output: ActionArtifactsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown } } & {
              query: { name?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt': {
      $get:
        | {
            input: { param: { owner: string; repo: string; run: unknown; attempt: unknown } }
            output: ActionWorkflowRun
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown; attempt: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/attempts/:attempt/jobs': {
      $get:
        | {
            input: { param: { owner: string; repo: string; run: unknown; attempt: unknown } } & {
              query: { status?: string; page?: unknown; limit?: unknown }
            }
            output: ActionWorkflowJobsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown; attempt: unknown } } & {
              query: { status?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/cancel': {
      $post:
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: ActionWorkflowRun
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/force-cancel': {
      $post:
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: ActionWorkflowRun
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/jobs': {
      $get:
        | {
            input: { param: { owner: string; repo: string; run: unknown } } & {
              query: {
                status?: string
                page?: unknown
                limit?: unknown
                sort?: string
                order?: string
              }
            }
            output: ActionWorkflowJobsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown } } & {
              query: {
                status?: string
                page?: unknown
                limit?: unknown
                sort?: string
                order?: string
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/jobs/:job_id/rerun': {
      $post:
        | {
            input: { param: { owner: string; repo: string; run: unknown; job_id: unknown } }
            output: ActionWorkflowJob
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown; job_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/logs': {
      $get:
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/rerun': {
      $post:
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: ActionWorkflowRun
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/runs/:run/rerun-failed-jobs': {
      $post:
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; run: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/secrets': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Secret[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/secrets/:secretname': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; secretname: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; secretname: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; secretname: string } } & {
              json: CreateOrUpdateSecretOption
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; secretname: string } } & {
              json: CreateOrUpdateSecretOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; secretname: string } } & {
              json: CreateOrUpdateSecretOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/tasks': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: ActionTaskResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/variables': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: ActionVariable[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/variables/:variablename': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; variablename: string } }
            output: ActionVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; variablename: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; variablename: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; variablename: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; variablename: string } }
            output: ActionVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; variablename: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; variablename: string } } & {
              json: CreateVariableOption
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; variablename: string } } & {
              json: CreateVariableOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; variablename: string } } & {
              json: UpdateVariableOption
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; variablename: string } } & {
              json: UpdateVariableOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; variablename: string } } & {
              json: UpdateVariableOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/workflows': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: ActionWorkflowResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/workflows/:workflow_id': {
      $get:
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } }
            output: ActionWorkflow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/workflows/:workflow_id/disable': {
      $put:
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/workflows/:workflow_id/dispatches': {
      $post:
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } } & {
              query: { return_run_details?: string; scoped_workflow_source_repo_id?: unknown }
            } & { json: CreateActionWorkflowDispatch }
            output: RunDetails
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } } & {
              query: { return_run_details?: string; scoped_workflow_source_repo_id?: unknown }
            } & { json: CreateActionWorkflowDispatch }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } } & {
              query: { return_run_details?: string; scoped_workflow_source_repo_id?: unknown }
            } & { json: CreateActionWorkflowDispatch }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/workflows/:workflow_id/enable': {
      $put:
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/actions/workflows/:workflow_id/runs': {
      $get:
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } } & {
              query: {
                event?: string
                branch?: string
                status?: string
                actor?: string
                head_sha?: string
                exclude_pull_requests?: string
                scoped_workflow_source_repo_id?: unknown
                page?: unknown
                limit?: unknown
              }
            }
            output: ActionWorkflowRunsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; workflow_id: string } } & {
              query: {
                event?: string
                branch?: string
                status?: string
                actor?: string
                head_sha?: string
                exclude_pull_requests?: string
                scoped_workflow_source_repo_id?: unknown
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/activities/feeds': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { date?: string; page?: unknown; limit?: unknown }
            }
            output: Activity[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { date?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/archive/:archive': {
      $get:
        | {
            input: { param: { owner: string; repo: string; archive: string } } & {
              query: { path?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; archive: string } } & {
              query: { path?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/assignees': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/assignees/:assignee': {
      $get:
        | {
            input: { param: { owner: string; repo: string; assignee: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; assignee: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/avatar': {
      $delete:
        | {
            input: { param: { owner: string; repo: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: UpdateRepoAvatarOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: UpdateRepoAvatarOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/branch_protections': {
      $get: {
        input: { param: { owner: string; repo: string } }
        output: BranchProtection[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & {
              json: CreateBranchProtectionOption
            }
            output: BranchProtection
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              json: CreateBranchProtectionOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/branch_protections/priority': {
      $post:
        | {
            input: { param: { owner: string; repo: string } } & {
              json: UpdateBranchProtectionPriories
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              json: UpdateBranchProtectionPriories
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/branch_protections/:name': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; name: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; name: string } }
            output: BranchProtection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; name: string } } & {
              json: EditBranchProtectionOption
            }
            output: BranchProtection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; name: string } } & {
              json: EditBranchProtectionOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/branches': {
      $get: {
        input: { param: { owner: string; repo: string } } & {
          query: { page?: unknown; limit?: unknown; q?: string }
        }
        output: Branch[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateBranchRepoOption }
            output: Branch
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateBranchRepoOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/branches/:branch': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; branch: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; branch: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; branch: string } }
            output: Branch
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; branch: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; branch: string } } & {
              json: RenameBranchRepoOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; branch: string } } & {
              json: RenameBranchRepoOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; branch: string } } & {
              json: UpdateBranchRepoOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; branch: string } } & {
              json: UpdateBranchRepoOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/code/search': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { q: string; ref?: string; page?: unknown; limit?: unknown }
            }
            output: CodeSearchResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { q: string; ref?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/collaborators': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/collaborators/:collaborator': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; collaborator: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; collaborator: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; collaborator: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; collaborator: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; collaborator: string } } & {
              json: AddCollaboratorOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; collaborator: string } } & {
              json: AddCollaboratorOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/collaborators/:collaborator/permission': {
      $get:
        | {
            input: { param: { owner: string; repo: string; collaborator: string } }
            output: RepoCollaboratorPermission
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; collaborator: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/commits': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                sha?: string
                path?: string
                since?: string
                until?: string
                stat?: string
                verification?: string
                files?: string
                page?: unknown
                limit?: unknown
                not?: string
              }
            }
            output: Commit[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                sha?: string
                path?: string
                since?: string
                until?: string
                stat?: string
                verification?: string
                files?: string
                page?: unknown
                limit?: unknown
                not?: string
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/commits/:ref/status': {
      $get:
        | {
            input: { param: { owner: string; repo: string; ref: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: CombinedStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; ref: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/commits/:ref/statuses': {
      $get:
        | {
            input: { param: { owner: string; repo: string; ref: string } } & {
              query: {
                sort?: 'oldest' | 'recentupdate' | 'leastupdate' | 'leastindex' | 'highestindex'
                state?: 'pending' | 'success' | 'error' | 'failure' | 'warning'
                page?: unknown
                limit?: unknown
              }
            }
            output: CommitStatus[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; ref: string } } & {
              query: {
                sort?: 'oldest' | 'recentupdate' | 'leastupdate' | 'leastindex' | 'highestindex'
                state?: 'pending' | 'success' | 'error' | 'failure' | 'warning'
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/commits/:sha/pull': {
      $get:
        | {
            input: { param: { owner: string; repo: string; sha: string } }
            output: PullRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; sha: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/compare/:basehead': {
      $get:
        | {
            input: { param: { owner: string; repo: string; basehead: string } } & {
              query: { output?: 'diff' | 'patch'; verification?: string; files?: string }
            }
            output: Compare
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; basehead: string } } & {
              query: { output?: 'diff' | 'patch'; verification?: string; files?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/contents': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & { query: { ref?: string } }
            output: ContentsResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & { query: { ref?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: ChangeFilesOptions }
            output: FilesResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: ChangeFilesOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/contents-ext/:filepath': {
      $get:
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              query: { ref?: string; includes?: string }
            }
            output: ContentsExtResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              query: { ref?: string; includes?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/contents/:filepath': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              json: DeleteFileOptions
            }
            output: FileDeleteResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              json: DeleteFileOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              query: { ref?: string }
            }
            output: ContentsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              query: { ref?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              json: CreateFileOptions
            }
            output: FileResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              json: CreateFileOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              json: UpdateFileOptions
            }
            output: FileResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              json: UpdateFileOptions
            }
            output: FileResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              json: UpdateFileOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/diffpatch': {
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: ApplyDiffPatchFileOptions }
            output: FileResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: ApplyDiffPatchFileOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/editorconfig/:filepath': {
      $get:
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              query: { ref?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              query: { ref?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/file-contents': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { ref?: string; body: string }
            }
            output: ContentsResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { ref?: string; body: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { query: { ref?: string } } & {
              json: GetFilesOptions
            }
            output: ContentsResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & { query: { ref?: string } } & {
              json: GetFilesOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/forks': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Repository[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateForkOption }
            output: Repository
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateForkOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/git/blobs/:sha': {
      $get:
        | {
            input: { param: { owner: string; repo: string; sha: string } }
            output: GitBlobResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; sha: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/git/commits/:sha': {
      $get:
        | {
            input: { param: { owner: string; repo: string; sha: string } } & {
              query: { stat?: string; verification?: string; files?: string }
            }
            output: Commit
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; sha: string } } & {
              query: { stat?: string; verification?: string; files?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/git/commits/:sha.{diffType}': {
      $get:
        | {
            input: {
              param: { owner: string; repo: string; sha: string; diffType: 'diff' | 'patch' }
            }
            output: string
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { owner: string; repo: string; sha: string; diffType: 'diff' | 'patch' }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/git/notes/:sha': {
      $get:
        | {
            input: { param: { owner: string; repo: string; sha: string } } & {
              query: { verification?: string; files?: string }
            }
            output: Note
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; sha: string } } & {
              query: { verification?: string; files?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/git/refs': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: Reference[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/git/refs/:ref': {
      $get:
        | {
            input: { param: { owner: string; repo: string; ref: string } }
            output: Reference[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; ref: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/git/tags/:sha': {
      $get:
        | {
            input: { param: { owner: string; repo: string; sha: string } }
            output: AnnotatedTag
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; sha: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/git/trees/:sha': {
      $get:
        | {
            input: { param: { owner: string; repo: string; sha: string } } & {
              query: { recursive?: string; page?: unknown; per_page?: unknown }
            }
            output: GitTreeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; sha: string } } & {
              query: { recursive?: string; page?: unknown; per_page?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/hooks': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Hook[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateHookOption }
            output: Hook
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateHookOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/hooks/git': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: GitHook[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/hooks/git/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: GitHook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; id: string } } & {
              json: EditGitHookOption
            }
            output: GitHook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: string } } & {
              json: EditGitHookOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/hooks/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: Hook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditHookOption
            }
            output: Hook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditHookOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/hooks/:id/deliveries': {
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: HookDelivery[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/hooks/:id/deliveries/:uuid': {
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown; uuid: string } }
            output: HookDelivery
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; uuid: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/hooks/:id/tests': {
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { ref?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { ref?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issue_config': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: IssueConfig
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issue_config/validate': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: IssueConfigValidation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issue_templates': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: IssueTemplate[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                state?: 'closed' | 'open' | 'all'
                labels?: string
                q?: string
                type?: 'issues' | 'pulls'
                milestones?: string
                since?: string
                before?: string
                created_by?: string
                assigned_by?: string
                mentioned_by?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: Issue[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                state?: 'closed' | 'open' | 'all'
                labels?: string
                q?: string
                type?: 'issues' | 'pulls'
                milestones?: string
                since?: string
                before?: string
                created_by?: string
                assigned_by?: string
                mentioned_by?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateIssueOption }
            output: Issue
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateIssueOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/comments': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { since?: string; before?: string; page?: unknown; limit?: unknown }
            }
            output: Comment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { since?: string; before?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/comments/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: Comment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditIssueCommentOption
            }
            output: Comment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditIssueCommentOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditIssueCommentOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/comments/:id/assets': {
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: Attachment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { name?: string }
            } & { form: { attachment: File } }
            output: Attachment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { name?: string }
            } & { form: { attachment: File } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/comments/:id/assets/:attachment_id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown; attachment_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; attachment_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown; attachment_id: unknown } }
            output: Attachment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; attachment_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: {
              param: { owner: string; repo: string; id: unknown; attachment_id: unknown }
            } & { json: EditAttachmentOptions }
            output: Attachment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: { owner: string; repo: string; id: unknown; attachment_id: unknown }
            } & { json: EditAttachmentOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/comments/:id/reactions': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditReactionOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditReactionOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: Reaction[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditReactionOption
            }
            output: Reaction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditReactionOption
            }
            output: Reaction
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditReactionOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/pinned': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: Issue[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: Issue
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditIssueOption
            }
            output: Issue
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditIssueOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/assets': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: Attachment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { name?: string }
            } & { form: { attachment: File } }
            output: Attachment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { name?: string }
            } & { form: { attachment: File } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/assets/:attachment_id': {
      $delete:
        | {
            input: {
              param: { owner: string; repo: string; index: unknown; attachment_id: unknown }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: { owner: string; repo: string; index: unknown; attachment_id: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: {
              param: { owner: string; repo: string; index: unknown; attachment_id: unknown }
            }
            output: Attachment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { owner: string; repo: string; index: unknown; attachment_id: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: {
              param: { owner: string; repo: string; index: unknown; attachment_id: unknown }
            } & { json: EditAttachmentOptions }
            output: Attachment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: { owner: string; repo: string; index: unknown; attachment_id: unknown }
            } & { json: EditAttachmentOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/assignees': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: IssueAssigneesOption
            }
            output: Issue
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: IssueAssigneesOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: IssueAssigneesOption
            }
            output: Issue
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: IssueAssigneesOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/assignees/:assignee': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown; assignee: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; assignee: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/blocks': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: string } } & { json: IssueMeta }
            output: Issue
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: string } } & { json: IssueMeta }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; index: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Issue[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: string } } & { json: IssueMeta }
            output: Issue
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: string } } & { json: IssueMeta }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/comments': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { since?: string; before?: string }
            }
            output: Comment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { since?: string; before?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: CreateIssueCommentOption
            }
            output: Comment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: CreateIssueCommentOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/comments/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: EditIssueCommentOption
            }
            output: Comment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: EditIssueCommentOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: EditIssueCommentOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/deadline': {
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditDeadlineOption
            }
            output: IssueDeadline
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditDeadlineOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/dependencies': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: string } } & { json: IssueMeta }
            output: Issue
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: string } } & { json: IssueMeta }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; index: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Issue[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: string } } & { json: IssueMeta }
            output: Issue
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: string } } & { json: IssueMeta }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/labels': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: Label[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: IssueLabelsOption
            }
            output: Label[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: IssueLabelsOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: IssueLabelsOption
            }
            output: Label[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: IssueLabelsOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/labels/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/lock': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: LockIssueOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: LockIssueOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/pin': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/pin/:position': {
      $patch:
        | {
            input: { param: { owner: string; repo: string; index: unknown; position: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; position: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/reactions': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditReactionOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditReactionOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Reaction[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditReactionOption
            }
            output: Reaction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditReactionOption
            }
            output: Reaction
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditReactionOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/stopwatch/delete': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/stopwatch/start': {
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/stopwatch/stop': {
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/subscriptions': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/subscriptions/check': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: WatchInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/subscriptions/:user': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown; user: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; user: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; user: string } }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; user: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; index: unknown; user: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; user: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; user: string } }
            output: {}
            outputFormat: string
            status: 304
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; user: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/timeline': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { since?: string; page?: unknown; limit?: unknown; before?: string }
            }
            output: TimelineComment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { since?: string; page?: unknown; limit?: unknown; before?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/times': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: {
                user?: string
                since?: string
                before?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: TrackedTime[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: {
                user?: string
                since?: string
                before?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: AddTimeOption
            }
            output: TrackedTime
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: AddTimeOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/issues/:index/times/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/keys': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { key_id?: unknown; fingerprint?: string; page?: unknown; limit?: unknown }
            }
            output: DeployKey[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { key_id?: unknown; fingerprint?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateKeyOption }
            output: DeployKey
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateKeyOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/keys/tokens': {
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateDeployKeyTokenOption }
            output: DeployKey
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateDeployKeyTokenOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/keys/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: DeployKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/labels': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Label[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateLabelOption }
            output: Label
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateLabelOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/labels/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: Label
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; id: string } } & {
              json: EditLabelOption
            }
            output: Label
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: string } } & {
              json: EditLabelOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/languages': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: { [key: string]: bigint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/licenses': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: string[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/media/:filepath': {
      $get:
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              query: { ref?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              query: { ref?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/merge-queue/:branch': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; branch: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; branch: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; branch: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: MergeQueueEntry[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; branch: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/merge-upstream': {
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: MergeUpstreamRequest }
            output: MergeUpstreamResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: MergeUpstreamRequest }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/milestones': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { state?: string; name?: string; page?: unknown; limit?: unknown }
            }
            output: Milestone[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { state?: string; name?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateMilestoneOption }
            output: Milestone
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateMilestoneOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/milestones/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: Milestone
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; id: string } } & {
              json: EditMilestoneOption
            }
            output: Milestone
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: string } } & {
              json: EditMilestoneOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/mirror-sync': {
      $post:
        | {
            input: { param: { owner: string; repo: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/new_pin_allowed': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: NewIssuePinsAllowed
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/notifications': {
      $get: {
        input: { param: { owner: string; repo: string } } & {
          query: {
            all?: string
            'status-types'?: unknown
            'subject-type'?: unknown
            since?: string
            before?: string
            page?: unknown
            limit?: unknown
          }
        }
        output: NotificationThread[]
        outputFormat: 'json'
        status: 200
      }
      $put: {
        input: { param: { owner: string; repo: string } } & {
          query: {
            all?: string
            'status-types'?: unknown
            'to-status'?: string
            last_read_at?: string
          }
        }
        output: NotificationThread[]
        outputFormat: 'json'
        status: 205
      }
    }
  } & {
    '/repos/:owner/:repo/projects': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { state?: 'open' | 'closed' | 'all'; page?: unknown; limit?: unknown }
            }
            output: Project[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { state?: 'open' | 'closed' | 'all'; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateProjectOption }
            output: Project
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateProjectOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/projects/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: Project
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditProjectOption
            }
            output: Project
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditProjectOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/projects/:id/columns': {
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: ProjectColumn[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: CreateProjectColumnOption
            }
            output: ProjectColumn
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: CreateProjectColumnOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/projects/:id/columns/move': {
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: MoveProjectColumnsOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: MoveProjectColumnsOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/projects/:id/columns/:column_id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown; column_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; column_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown; column_id: unknown } }
            output: ProjectColumn
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; column_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; id: unknown; column_id: unknown } } & {
              json: EditProjectColumnOption
            }
            output: ProjectColumn
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; column_id: unknown } } & {
              json: EditProjectColumnOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/projects/:id/columns/:column_id/default': {
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown; column_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; column_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues': {
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown; column_id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Issue[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; column_id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/projects/:id/columns/:column_id/issues/:issue_id': {
      $delete:
        | {
            input: {
              param: {
                owner: string
                repo: string
                id: unknown
                column_id: unknown
                issue_id: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: {
              param: {
                owner: string
                repo: string
                id: unknown
                column_id: unknown
                issue_id: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: {
              param: {
                owner: string
                repo: string
                id: unknown
                column_id: unknown
                issue_id: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: {
              param: {
                owner: string
                repo: string
                id: unknown
                column_id: unknown
                issue_id: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/projects/:id/issues/:issue_id/move': {
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown; issue_id: unknown } } & {
              json: MoveProjectIssueOption
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; issue_id: unknown } } & {
              json: MoveProjectIssueOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/projects/:id/workflows': {
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: ProjectWorkflow[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: CreateProjectWorkflowOption
            }
            output: ProjectWorkflow
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: CreateProjectWorkflowOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/projects/:id/workflows/:workflow_id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown; workflow_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; workflow_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown; workflow_id: unknown } }
            output: ProjectWorkflow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; workflow_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; id: unknown; workflow_id: unknown } } & {
              json: EditProjectWorkflowOption
            }
            output: ProjectWorkflow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; workflow_id: unknown } } & {
              json: EditProjectWorkflowOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                base_branch?: string
                state?: 'open' | 'closed' | 'all'
                sort?:
                  | 'oldest'
                  | 'recentupdate'
                  | 'recentclose'
                  | 'leastupdate'
                  | 'mostcomment'
                  | 'leastcomment'
                  | 'priority'
                milestone?: unknown
                labels?: unknown
                poster?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: PullRequest[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                base_branch?: string
                state?: 'open' | 'closed' | 'all'
                sort?:
                  | 'oldest'
                  | 'recentupdate'
                  | 'recentclose'
                  | 'leastupdate'
                  | 'mostcomment'
                  | 'leastcomment'
                  | 'priority'
                milestone?: unknown
                labels?: unknown
                poster?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreatePullRequestOption }
            output: PullRequest
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreatePullRequestOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/comments/:id/resolve': {
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/comments/:id/unresolve': {
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/pinned': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: PullRequest[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:base/:head': {
      $get:
        | {
            input: { param: { owner: string; repo: string; base: string; head: string } }
            output: PullRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; base: string; head: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: PullRequest
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditPullRequestOption
            }
            output: PullRequest
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: EditPullRequestOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index.{diffType}': {
      $get:
        | {
            input: {
              param: { owner: string; repo: string; index: unknown; diffType: 'diff' | 'patch' }
            } & { query: { binary?: string } }
            output: string
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { owner: string; repo: string; index: unknown; diffType: 'diff' | 'patch' }
            } & { query: { binary?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/comments/:id/replies': {
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: CreatePullReviewCommentReplyOptions
            }
            output: PullReviewComment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: CreatePullReviewCommentReplyOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/commits': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { page?: unknown; limit?: unknown; verification?: string; files?: string }
            }
            output: Commit[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { page?: unknown; limit?: unknown; verification?: string; files?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/files': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: {
                'skip-to'?: string
                whitespace?: 'ignore-all' | 'ignore-change' | 'ignore-eol' | 'show-all'
                page?: unknown
                limit?: unknown
              }
            }
            output: ChangedFile[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: {
                'skip-to'?: string
                whitespace?: 'ignore-all' | 'ignore-change' | 'ignore-eol' | 'show-all'
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/merge': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: MergePullRequestOption
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: MergePullRequestOption
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: MergePullRequestOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/merge-queue': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: MergeQueueEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: AddToMergeQueueOption
            }
            output: MergeQueueEntry
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: AddToMergeQueueOption
            }
            output: MergeQueueEntry
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: AddToMergeQueueOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/requested_reviewers': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: PullReviewRequestOptions
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: PullReviewRequestOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: PullReviewRequestOptions
            }
            output: PullReview[]
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: PullReviewRequestOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/reviews': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: PullReview[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: CreatePullReviewOptions
            }
            output: PullReview
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              json: CreatePullReviewOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/reviews/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: PullReview
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: SubmitPullReviewOptions
            }
            output: PullReview
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: SubmitPullReviewOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: UpdatePullReviewOptions
            }
            output: PullReview
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: UpdatePullReviewOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/reviews/:id/comments': {
      $get:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: PullReviewComment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/reviews/:id/dismissals': {
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: DismissPullReviewOptions
            }
            output: PullReview
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } } & {
              json: DismissPullReviewOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/reviews/:id/undismissals': {
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: PullReview
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/pulls/:index/update': {
      $post:
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { style?: 'merge' | 'rebase' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; index: unknown } } & {
              query: { style?: 'merge' | 'rebase' }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/push_mirrors': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: PushMirror[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreatePushMirrorOption }
            output: PushMirror
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreatePushMirrorOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/push_mirrors-sync': {
      $post:
        | {
            input: { param: { owner: string; repo: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/push_mirrors/:name': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; name: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; name: string } }
            output: PushMirror
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; name: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/raw/:filepath': {
      $get:
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              query: { ref?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; filepath: string } } & {
              query: { ref?: string }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/releases': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                draft?: string
                'pre-release'?: string
                tag_filter?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: Release[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                draft?: string
                'pre-release'?: string
                tag_filter?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateReleaseOption }
            output: Release
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateReleaseOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/releases/latest': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: Release
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/releases/tags/:tag': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; tag: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; tag: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; tag: string } }
            output: Release
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; tag: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/releases/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: Release
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditReleaseOption
            }
            output: Release
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditReleaseOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/releases/:id/assets': {
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: Attachment[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { name?: string }
            } & { form: { attachment?: File } }
            output: Attachment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              query: { name?: string }
            } & { form: { attachment?: File } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/releases/:id/assets/:attachment_id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown; attachment_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; attachment_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown; attachment_id: unknown } }
            output: Attachment
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown; attachment_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: {
              param: { owner: string; repo: string; id: unknown; attachment_id: unknown }
            } & { json: EditAttachmentOptions }
            output: Attachment
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              param: { owner: string; repo: string; id: unknown; attachment_id: unknown }
            } & { json: EditAttachmentOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/reviewers': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/signing-key.gpg': {
      $get: {
        input: { param: { owner: string; repo: string } }
        output: string
        outputFormat: 'text'
        status: 200
      }
    }
  } & {
    '/repos/:owner/:repo/signing-key.pub': {
      $get: {
        input: { param: { owner: string; repo: string } }
        output: string
        outputFormat: 'text'
        status: 200
      }
    }
  } & {
    '/repos/:owner/:repo/stargazers': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/statuses/:sha': {
      $get:
        | {
            input: { param: { owner: string; repo: string; sha: string } } & {
              query: {
                sort?: 'oldest' | 'recentupdate' | 'leastupdate' | 'leastindex' | 'highestindex'
                state?: 'pending' | 'success' | 'error' | 'failure' | 'warning'
                page?: unknown
                limit?: unknown
              }
            }
            output: CommitStatus[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; sha: string } } & {
              query: {
                sort?: 'oldest' | 'recentupdate' | 'leastupdate' | 'leastindex' | 'highestindex'
                state?: 'pending' | 'success' | 'error' | 'failure' | 'warning'
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string; sha: string } } & {
              json: CreateStatusOption
            }
            output: CommitStatus
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string; sha: string } } & {
              json: CreateStatusOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/subscribers': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/subscription': {
      $delete:
        | {
            input: { param: { owner: string; repo: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: WatchInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string } }
            output: WatchInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/tag_protections': {
      $get: {
        input: { param: { owner: string; repo: string } }
        output: TagProtection[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateTagProtectionOption }
            output: TagProtection
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateTagProtectionOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/tag_protections/:id': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: TagProtection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditTagProtectionOption
            }
            output: TagProtection
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; id: unknown } } & {
              json: EditTagProtectionOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/tags': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Tag[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateTagOption }
            output: Tag
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateTagOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/tags/:tag': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; tag: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; tag: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; tag: string } }
            output: Tag
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; tag: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/teams': {
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: Team[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/teams/:team': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; team: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; team: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; team: string } }
            output: Team
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; team: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; team: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; team: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/times': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                user?: string
                since?: string
                before?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: TrackedTime[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: {
                user?: string
                since?: string
                before?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/times/:user': {
      $get:
        | {
            input: { param: { owner: string; repo: string; user: string } }
            output: TrackedTime[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; user: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/topics': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: TopicName
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string } } & { json: RepoTopicOptions }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: RepoTopicOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/topics/:topic': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; topic: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; topic: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string; topic: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; topic: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/transfer': {
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: TransferRepoOption }
            output: Repository
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: TransferRepoOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/transfer/accept': {
      $post:
        | {
            input: { param: { owner: string; repo: string } }
            output: Repository
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/transfer/reject': {
      $post:
        | {
            input: { param: { owner: string; repo: string } }
            output: Repository
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/wiki/new': {
      $post:
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateWikiPageOptions }
            output: WikiPage
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { owner: string; repo: string } } & { json: CreateWikiPageOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/wiki/page/:pageName': {
      $delete:
        | {
            input: { param: { owner: string; repo: string; pageName: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string; pageName: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string; pageName: string } }
            output: WikiPage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; pageName: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { owner: string; repo: string; pageName: string } } & {
              json: CreateWikiPageOptions
            }
            output: WikiPage
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; pageName: string } } & {
              json: CreateWikiPageOptions
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/wiki/pages': {
      $get:
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: WikiPageMetaData[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:owner/:repo/wiki/revisions/:pageName': {
      $get:
        | {
            input: { param: { owner: string; repo: string; pageName: string } } & {
              query: { page?: unknown }
            }
            output: WikiCommitList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { owner: string; repo: string; pageName: string } } & {
              query: { page?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repos/:template_owner/:template_repo/generate': {
      $post:
        | {
            input: { param: { template_owner: string; template_repo: string } } & {
              json: GenerateRepoOption
            }
            output: Repository
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { template_owner: string; template_repo: string } } & {
              json: GenerateRepoOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/repositories/:id': {
      $get:
        | {
            input: { param: { id: unknown } }
            output: Repository
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/search/code': {
      $get:
        | {
            input: { query: { q: string; page?: unknown; limit?: unknown } }
            output: CodeSearchResults
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { q: string; page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/settings/api': {
      $get: { input: {}; output: GeneralAPISettings; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/attachment': {
      $get: { input: {}; output: GeneralAttachmentSettings; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/repository': {
      $get: { input: {}; output: GeneralRepoSettings; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/settings/ui': {
      $get: { input: {}; output: GeneralUISettings; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/signing-key.gpg': { $get: { input: {}; output: string; outputFormat: 'text'; status: 200 } }
  } & {
    '/signing-key.pub': { $get: { input: {}; output: string; outputFormat: 'text'; status: 200 } }
  } & {
    '/teams/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
      $get:
        | { input: { param: { id: unknown } }; output: Team; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
      $patch:
        | {
            input: { param: { id: unknown } } & { json: EditTeamOption }
            output: Team
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: EditTeamOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/teams/:id/activities/feeds': {
      $get:
        | {
            input: { param: { id: unknown } } & {
              query: { date?: string; page?: unknown; limit?: unknown }
            }
            output: Activity[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & {
              query: { date?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/teams/:id/members': {
      $get:
        | {
            input: { param: { id: unknown } } & { query: { page?: unknown; limit?: unknown } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/teams/:id/members/:username': {
      $delete:
        | {
            input: { param: { id: unknown; username: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown; username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { id: unknown; username: string } }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { id: unknown; username: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown; username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/teams/:id/repos': {
      $get:
        | {
            input: { param: { id: unknown } } & { query: { page?: unknown; limit?: unknown } }
            output: Repository[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/teams/:id/repos/:org/:repo': {
      $delete:
        | {
            input: { param: { id: unknown; org: string; repo: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown; org: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { id: unknown; org: string; repo: string } }
            output: Repository
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; org: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { id: unknown; org: string; repo: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown; org: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/token': {
      $delete: { input: {}; output: {}; outputFormat: string; status: 204 }
      $get: { input: {}; output: CurrentAccessToken; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/topics/search': {
      $get:
        | {
            input: { query: { q: string; page?: unknown; limit?: unknown } }
            output: TopicListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { q: string; page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & { '/user': { $get: { input: {}; output: User; outputFormat: 'json'; status: 200 } } } & {
    '/user/actions/jobs': {
      $get:
        | {
            input: {
              query: {
                status?: string
                page?: unknown
                limit?: unknown
                sort?: string
                order?: string
              }
            }
            output: ActionWorkflowJobsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                status?: string
                page?: unknown
                limit?: unknown
                sort?: string
                order?: string
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/actions/runners': {
      $get:
        | {
            input: { query: { disabled?: string } }
            output: ActionRunnersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { disabled?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/actions/runners/registration-token': {
      $post: { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/user/actions/runners/:runner_id': {
      $delete:
        | { input: { param: { runner_id: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { runner_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { runner_id: string } }
            output: ActionRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { runner_id: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { runner_id: string } } & { json: EditActionRunnerOption }
            output: ActionRunner
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { runner_id: string } } & { json: EditActionRunnerOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/actions/runs': {
      $get:
        | {
            input: {
              query: {
                event?: string
                branch?: string
                status?: string
                actor?: string
                head_sha?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: ActionWorkflowRunsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                event?: string
                branch?: string
                status?: string
                actor?: string
                head_sha?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/actions/secrets/:secretname': {
      $delete:
        | {
            input: { param: { secretname: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { secretname: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { secretname: string } } & { json: CreateOrUpdateSecretOption }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { secretname: string } } & { json: CreateOrUpdateSecretOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { secretname: string } } & { json: CreateOrUpdateSecretOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/actions/variables': {
      $get:
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: ActionVariable[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/actions/variables/:variablename': {
      $delete:
        | {
            input: { param: { variablename: string } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { variablename: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { variablename: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { variablename: string } }
            output: ActionVariable
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { variablename: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { variablename: string } } & { json: CreateVariableOption }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { variablename: string } } & { json: CreateVariableOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { variablename: string } } & { json: UpdateVariableOption }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { variablename: string } } & { json: UpdateVariableOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { variablename: string } } & { json: UpdateVariableOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/applications/oauth2': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown } }
        output: OAuth2Application[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { json: CreateOAuth2ApplicationOptions }
            output: OAuth2Application
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateOAuth2ApplicationOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/applications/oauth2/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: OAuth2Application
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
      $patch:
        | {
            input: { param: { id: unknown } } & { json: CreateOAuth2ApplicationOptions }
            output: OAuth2Application
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: CreateOAuth2ApplicationOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/avatar': {
      $delete: { input: {}; output: {}; outputFormat: string; status: 204 }
      $post: {
        input: { json: UpdateUserAvatarOption }
        output: {}
        outputFormat: string
        status: 204
      }
    }
  } & {
    '/user/blocks': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown } }
        output: User[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/blocks/:username': {
      $delete:
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { username: string } } & { query: { note?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { username: string } } & { query: { note?: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/emails': {
      $delete:
        | { input: { json: DeleteEmailOption }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { json: DeleteEmailOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get: { input: {}; output: Email[]; outputFormat: 'json'; status: 200 }
      $post:
        | { input: { json: CreateEmailOption }; output: Email[]; outputFormat: 'json'; status: 201 }
        | {
            input: { json: CreateEmailOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/followers': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown } }
        output: User[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/following': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown } }
        output: User[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/following/:username': {
      $delete:
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | { input: { param: { username: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/gpg_key_token': {
      $get:
        | { input: {}; output: string; outputFormat: 'json'; status: 200 }
        | { input: {}; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/gpg_key_verify': {
      $post:
        | { input: {}; output: GPGKey; outputFormat: 'json'; status: 201 }
        | { input: {}; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/gpg_keys': {
      $get:
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: GPGKey[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | { input: { json: CreateGPGKeyOption }; output: GPGKey; outputFormat: 'json'; status: 201 }
        | {
            input: { json: CreateGPGKeyOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/gpg_keys/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
      $get:
        | { input: { param: { id: unknown } }; output: GPGKey; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/hooks': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown } }
        output: Hook[]
        outputFormat: 'json'
        status: 200
      }
      $post: { input: { json: CreateHookOption }; output: Hook; outputFormat: 'json'; status: 201 }
    }
  } & {
    '/user/hooks/:id': {
      $delete: { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
      $get: { input: { param: { id: unknown } }; output: Hook; outputFormat: 'json'; status: 200 }
      $patch: {
        input: { param: { id: unknown } } & { json: EditHookOption }
        output: Hook
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/keys': {
      $get:
        | {
            input: { query: { fingerprint?: string; page?: unknown; limit?: unknown } }
            output: PublicKey[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { fingerprint?: string; page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | { input: { json: CreateKeyOption }; output: PublicKey; outputFormat: 'json'; status: 201 }
        | { input: { json: CreateKeyOption }; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/keys/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
      $get:
        | {
            input: { param: { id: unknown } }
            output: PublicKey
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/orgs': {
      $get:
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: Organization[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects': {
      $get: {
        input: { query: { state?: 'open' | 'closed' | 'all'; page?: unknown; limit?: unknown } }
        output: Project[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { json: CreateProjectOption }
            output: Project
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateProjectOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects/:id': {
      $delete:
        | { input: { param: { id: unknown } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
      $get:
        | { input: { param: { id: unknown } }; output: Project; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: unknown } }; output: APIError; outputFormat: 'json'; status: 200 }
      $patch:
        | {
            input: { param: { id: unknown } } & { json: EditProjectOption }
            output: Project
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: EditProjectOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects/:id/columns': {
      $get:
        | {
            input: { param: { id: unknown } } & { query: { page?: unknown; limit?: unknown } }
            output: ProjectColumn[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { id: unknown } } & { json: CreateProjectColumnOption }
            output: ProjectColumn
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: CreateProjectColumnOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects/:id/columns/move': {
      $post:
        | {
            input: { param: { id: unknown } } & { json: MoveProjectColumnsOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown } } & { json: MoveProjectColumnsOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects/:id/columns/:column_id': {
      $delete:
        | {
            input: { param: { id: unknown; column_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown; column_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { id: unknown; column_id: unknown } }
            output: ProjectColumn
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; column_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { id: unknown; column_id: unknown } } & {
              json: EditProjectColumnOption
            }
            output: ProjectColumn
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; column_id: unknown } } & {
              json: EditProjectColumnOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects/:id/columns/:column_id/default': {
      $post:
        | {
            input: { param: { id: unknown; column_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown; column_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects/:id/columns/:column_id/issues': {
      $get:
        | {
            input: { param: { id: unknown; column_id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: Issue[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; column_id: unknown } } & {
              query: { page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects/:id/columns/:column_id/issues/:issue_id': {
      $delete:
        | {
            input: { param: { id: unknown; column_id: unknown; issue_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown; column_id: unknown; issue_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { id: unknown; column_id: unknown; issue_id: unknown } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { id: unknown; column_id: unknown; issue_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects/:id/issues/:issue_id/move': {
      $post:
        | {
            input: { param: { id: unknown; issue_id: unknown } } & { json: MoveProjectIssueOption }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown; issue_id: unknown } } & { json: MoveProjectIssueOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects/:id/workflows': {
      $get:
        | {
            input: { param: { id: unknown } } & { query: { page?: unknown; limit?: unknown } }
            output: ProjectWorkflow[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { id: unknown } } & { json: CreateProjectWorkflowOption }
            output: ProjectWorkflow
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { id: unknown } } & { json: CreateProjectWorkflowOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/projects/:id/workflows/:workflow_id': {
      $delete:
        | {
            input: { param: { id: unknown; workflow_id: unknown } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { id: unknown; workflow_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { id: unknown; workflow_id: unknown } }
            output: ProjectWorkflow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; workflow_id: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $patch:
        | {
            input: { param: { id: unknown; workflow_id: unknown } } & {
              json: EditProjectWorkflowOption
            }
            output: ProjectWorkflow
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown; workflow_id: unknown } } & {
              json: EditProjectWorkflowOption
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/repos': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown } }
        output: Repository[]
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: { json: CreateRepoOption }
            output: Repository
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: CreateRepoOption }; output: APIError; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/user/settings': {
      $get: { input: {}; output: UserSettings; outputFormat: 'json'; status: 200 }
      $patch:
        | {
            input: { json: UserSettingsOptions }
            output: UserSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UserSettingsOptions }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/starred': {
      $get:
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: Repository[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/starred/:owner/:repo': {
      $delete:
        | {
            input: { param: { owner: string; repo: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $get:
        | {
            input: { param: { owner: string; repo: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $put:
        | {
            input: { param: { owner: string; repo: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { owner: string; repo: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/user/stopwatches': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown } }
        output: StopWatch[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/subscriptions': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown } }
        output: Repository[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/teams': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown } }
        output: Team[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/user/times': {
      $get: {
        input: { query: { page?: unknown; limit?: unknown; since?: string; before?: string } }
        output: TrackedTime[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/users/search': {
      $get: {
        input: { query: { q?: string; uid?: unknown; page?: unknown; limit?: unknown } }
        output: { data?: User[]; ok?: boolean }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/users/:username': {
      $get:
        | {
            input: { param: { username: string } }
            output: User
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/activities/feeds': {
      $get:
        | {
            input: { param: { username: string } } & {
              query: {
                'only-performed-by'?: string
                date?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: Activity[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & {
              query: {
                'only-performed-by'?: string
                date?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/followers': {
      $get:
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/following': {
      $get:
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: User[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/following/:target': {
      $get:
        | {
            input: { param: { username: string; target: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { username: string; target: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/gpg_keys': {
      $get:
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: GPGKey[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/heatmap': {
      $get:
        | {
            input: { param: { username: string } }
            output: UserHeatmapData[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/keys': {
      $get:
        | {
            input: { param: { username: string } } & {
              query: { fingerprint?: string; page?: unknown; limit?: unknown }
            }
            output: PublicKey[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & {
              query: { fingerprint?: string; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/orgs': {
      $get:
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: Organization[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/orgs/:org/permissions': {
      $get:
        | {
            input: { param: { username: string; org: string } }
            output: OrganizationPermissions
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string; org: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/projects': {
      $get:
        | {
            input: { param: { username: string } } & {
              query: { state?: 'open' | 'closed' | 'all'; page?: unknown; limit?: unknown }
            }
            output: Project[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & {
              query: { state?: 'open' | 'closed' | 'all'; page?: unknown; limit?: unknown }
            }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/repos': {
      $get:
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: Repository[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/starred': {
      $get:
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: Repository[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/subscriptions': {
      $get:
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: Repository[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/tokens': {
      $get:
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: AccessToken[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { username: string } } & { query: { page?: unknown; limit?: unknown } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
      $post:
        | {
            input: { param: { username: string } } & { json: CreateAccessTokenOption }
            output: AccessToken
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { username: string } } & { json: CreateAccessTokenOption }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/users/:username/tokens/:token': {
      $delete:
        | {
            input: { param: { username: string; token: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { username: string; token: string } }
            output: APIError
            outputFormat: 'json'
            status: 200
          }
    }
  } & {
    '/version': { $get: { input: {}; output: ServerVersion; outputFormat: 'json'; status: 200 } }
  },
  '/'
>
export default routes
