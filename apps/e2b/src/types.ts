type Error = { code: number; error_code?: string; message: string }
type TeamMetric = {
  timestamp: string
  timestampUnix: bigint
  concurrentSandboxes: number
  sandboxStartRate: number
}
type MaxTeamMetric = { timestamp: string; timestampUnix: bigint; value: number }
type TeamStatusResponse = { isBanned: boolean; isBlocked: boolean; blockedReason: string | null }
type TeamLimits = {
  maxLengthHours: bigint
  concurrentSandboxes: bigint
  concurrentTemplateBuilds: bigint
  maxVcpu: bigint
  maxRamMb: bigint
  diskMb: bigint
  eventsTtlDays: bigint
  defaultFreeDiskSizeMb: bigint
  maxFreeDiskSizeMb: bigint
  apiTeamRpsList: bigint
  apiTeamRpsDelete: bigint
  maxSecrets: bigint
}
type TeamLimitsResponse = { limits: TeamLimits }
type CPUCount = number
type MemoryMB = number
type DiskSizeMB = number
type SandboxMetadata = { [key: string]: string }
type SandboxState = 'running' | 'paused'
type EnvdVersion = string
type EnvdUnresponsiveAtPause = boolean
type SandboxVolumeMount = { name: string; path: string }
type ListedSandbox = {
  templateID: string
  alias?: string
  sandboxID: string
  clientID: string
  startedAt: string
  endAt: string
  cpuCount: CPUCount
  memoryMB: MemoryMB
  diskSizeMB: DiskSizeMB
  metadata?: SandboxMetadata
  state: SandboxState
  envdVersion: EnvdVersion
  envdUnresponsiveAtPause?: EnvdUnresponsiveAtPause
  pausedRetentionSeconds: bigint | null
  expiresAt: string | null
  volumeMounts?: SandboxVolumeMount[]
}
type SandboxAutoResumeEnabled = boolean
type SandboxAutoResumeConfig = { enabled: SandboxAutoResumeEnabled }
type SandboxEgressProxyTLSConfig = { enabled: boolean; serverName?: string; caCert?: string } | null
type SandboxEgressProxyConfig = {
  address: string
  username?: string
  password?: string
  tls?: SandboxEgressProxyTLSConfig
} | null
type SandboxNetworkTransform = { headers?: { [key: string]: string } }
type SandboxNetworkRule = { transform?: SandboxNetworkTransform }
type SandboxNetworkConfig = {
  allowPublicTraffic?: boolean | null
  exposeLocalhostPorts?: boolean | null
  allowOut?: string[]
  denyOut?: string[]
  dnsServers?: string[]
  egressProxy?: SandboxEgressProxyConfig
  maskRequestHost?: string
  httpsPorts?: number[]
  rules?: { [key: string]: SandboxNetworkRule[] }
}
type EnvVars = { [key: string]: string }
type Mcp = { [key: string]: any } | null
type SandboxIamToken = { audience: string; tokenType: string }
type SandboxIamTokens = { [key: string]: SandboxIamToken }
type SandboxIam = { tokens?: SandboxIamTokens }
type NewSandbox = {
  templateID: string
  timeout?: number
  cpuCount?: CPUCount
  memoryMB?: MemoryMB
  autoPause?: boolean
  autoPauseMemory?: boolean
  autoResume?: SandboxAutoResumeConfig
  secure?: boolean
  allow_internet_access?: boolean
  network?: SandboxNetworkConfig
  metadata?: SandboxMetadata
  envVars?: EnvVars
  mcp?: Mcp
  iam?: SandboxIam
  volumeMounts?: SandboxVolumeMount[]
}
type Sandbox = {
  templateID: string
  sandboxID: string
  alias?: string
  clientID: string
  envdVersion: EnvdVersion
  envdAccessToken?: string
  trafficAccessToken?: string | null
  domain?: string | null
  cpuCount?: CPUCount
  memoryMB?: MemoryMB
}
type SandboxPausedRetentionSeconds = bigint | null
type NewSandboxV2 = {
  templateID: string
  timeout?: number
  cpuCount?: CPUCount
  memoryMB?: MemoryMB
  autoPause?: boolean
  autoPauseMemory?: boolean
  autoResume?: SandboxAutoResumeConfig
  pausedRetentionSeconds?: SandboxPausedRetentionSeconds
  allow_internet_access?: boolean
  network?: SandboxNetworkConfig
  metadata?: SandboxMetadata
  envVars?: EnvVars
  mcp?: Mcp
  iam?: SandboxIam
  volumeMounts?: SandboxVolumeMount[]
}
type OrderDirection = 'asc' | 'desc'
type SandboxMetric = {
  timestamp: string
  timestampUnix: bigint
  cpuCount: number
  cpuUsedPct: number
  memUsed: bigint
  memTotal: bigint
  memCache: bigint
  diskUsed: bigint
  diskTotal: bigint
}
type SandboxesWithMetrics = { sandboxes: { [key: string]: SandboxMetric } }
type SandboxLog = { timestamp: string; line: string }
type LogLevel = 'debug' | 'info' | 'warn' | 'error'
type SandboxLogEntry = {
  timestamp: string
  message: string
  level: LogLevel
  fields: { [key: string]: string }
}
type SandboxLogs = { logs: SandboxLog[]; logEntries: SandboxLogEntry[] }
type LogsDirection = 'forward' | 'backward'
type SandboxLogsV2Response = { logs: SandboxLogEntry[] }
type SandboxOnTimeout = 'kill' | 'pause'
type SandboxLifecycle = { autoResume: boolean; onTimeout: SandboxOnTimeout }
type SandboxPauseMode = 'full' | 'filesystem'
type SandboxDetail = {
  templateID: string
  alias?: string
  sandboxID: string
  clientID: string
  startedAt: string
  endAt: string
  envdVersion: EnvdVersion
  envdUnresponsiveAtPause?: EnvdUnresponsiveAtPause
  envdAccessToken?: string
  allowInternetAccess?: boolean | null
  domain?: string | null
  cpuCount: CPUCount
  memoryMB: MemoryMB
  diskSizeMB: DiskSizeMB
  metadata?: SandboxMetadata
  state: SandboxState
  network?: SandboxNetworkConfig
  lifecycle?: SandboxLifecycle
  pauseMode?: SandboxPauseMode
  pausedRetentionSeconds: bigint | null
  expiresAt: string | null
  volumeMounts?: SandboxVolumeMount[]
}
type SandboxRecord = {
  templateID: string
  alias?: string
  sandboxID: string
  startedAt: string
  stoppedAt?: string | null
  domain?: string | null
  cpuCount: CPUCount
  memoryMB: MemoryMB
  diskSizeMB: DiskSizeMB
  retentionExpired: boolean
  eventsRetentionExpired: boolean
}
type SandboxPauseRequest = { memory?: boolean; requireHealthyGuest?: boolean }
type ResumedSandbox = {
  timeout?: number
  cpuCount?: CPUCount
  memoryMB?: MemoryMB
  autoPause?: boolean
  memory?: boolean
}
type SandboxForkRequest = { timeout?: number; count?: number }
type SandboxForkResult = { sandbox?: Sandbox; error?: Error }
type ConnectSandbox = { timeout: number; memory?: boolean }
type ConnectSandboxV2 = {
  timeout?: number
  memory?: boolean
  memoryMB?: MemoryMB
  cpuCount?: CPUCount
}
type SandboxTimeoutRequest = { timeout: number }
type SandboxPausedRetentionRequest = { pausedRetentionSeconds: SandboxPausedRetentionSeconds }
type SandboxNetworkUpdateConfig = {
  allowOut?: string[]
  denyOut?: string[]
  dnsServers?: string[]
  egressProxy?: SandboxEgressProxyConfig
  rules?: { [key: string]: SandboxNetworkRule[] }
  allow_internet_access?: boolean
}
type SandboxRefreshRequest = { duration?: number }
type SandboxSnapshotRequest = { name?: string; memory?: boolean }
type SnapshotInfo = { snapshotID: string; names: string[] }
type MinFreeDiskMb = number
type TemplateBuildRequestV3 = {
  name?: string
  tags?: string[]
  alias?: string
  teamID?: string
  cpuCount?: CPUCount
  maxCpuCount?: CPUCount
  memoryMB?: MemoryMB
  maxMemoryMB?: MemoryMB
  minFreeDiskMb?: MinFreeDiskMb
}
type TemplateRequestResponseV3 = {
  templateID: string
  buildID: string
  public: boolean
  names: string[]
  tags: string[]
  aliases: string[]
}
type TeamUser = { id: string; email: string | null }
type TemplateBuildStatus = 'building' | 'waiting' | 'ready' | 'error'
type Template = {
  templateID: string
  buildID: string
  cpuCount: CPUCount
  maxCpuCount?: CPUCount
  memoryMB: MemoryMB
  maxMemoryMB?: MemoryMB
  diskSizeMB: DiskSizeMB
  public: boolean
  aliases: string[]
  names: string[]
  createdAt: string
  updatedAt: string
  createdBy: TeamUser | null
  lastSpawnedAt: string | null
  spawnCount: bigint
  buildCount: number
  envdVersion: EnvdVersion
  buildStatus: TemplateBuildStatus
  isDefault?: boolean
  description?: string
}
type TemplateBuildFileUpload = {
  present: boolean
  url?: string
  headers?: { [key: string]: string }
}
type TemplateSearchResponse = { data: Template[]; nextCursor: string | null }
type BuildStatus = 'building' | 'failed' | 'success'
type ListedBuild = {
  id: string
  template: string
  templateId: string
  status: BuildStatus
  statusMessage: string | null
  createdAt: string
  finishedAt: string | null
  cpuCount: bigint
  memoryMB: bigint
  diskSizeMB: bigint | null
  envdVersion: string | null
}
type BuildsListResponse = { data: ListedBuild[]; nextCursor: string | null }
type BuildStatusItem = {
  id: string
  status: BuildStatus
  finishedAt: string | null
  statusMessage: string | null
}
type BuildsStatusesResponse = { buildStatuses: BuildStatusItem[] }
type BuildInfo = {
  names?: string[] | null
  createdAt: string
  finishedAt: string | null
  status: BuildStatus
  statusMessage: string | null
}
type TemplateBuild = {
  buildID: string
  status: TemplateBuildStatus
  createdAt: string
  updatedAt: string
  finishedAt?: string
  cpuCount: CPUCount
  maxCpuCount?: CPUCount
  memoryMB: MemoryMB
  maxMemoryMB?: MemoryMB
  diskSizeMB?: DiskSizeMB
  envdVersion?: EnvdVersion
}
type TemplateWithBuilds = Template & { builds: TemplateBuild[] }
type TemplateUpdateRequest = { public?: boolean }
type TemplateBuildWithTags = TemplateBuild & { tags: string[] }
type AWSRegistry = {
  type: 'aws'
  awsAccessKeyId: string
  awsSecretAccessKey: string
  awsRegion: string
}
type GCPRegistry = { type: 'gcp'; serviceAccountJson: string }
type GeneralRegistry = { type: 'registry'; username: string; password: string }
type FromImageRegistry = AWSRegistry | GCPRegistry | GeneralRegistry
type TemplateStep = { type: string; args?: string[]; filesHash?: string; force?: boolean }
type TemplateBuildStartV2 = {
  fromImage?: string
  fromTemplate?: string
  fromImageRegistry?: FromImageRegistry
  force?: boolean
  steps?: TemplateStep[]
  startCmd?: string
  readyCmd?: string
}
type TemplateV2 = {
  templateID: string
  names: string[]
  public: boolean
  createdAt: string
  updatedAt: string
  createdBy: TeamUser | null
  lastSpawnedAt: string | null
  spawnCount: bigint
  buildCount: number
  isDefault: boolean
  description?: string
  buildStatus: TemplateBuildStatus
  defaultBuild?: TemplateBuild
}
type TemplateUpdateResponse = { names: string[] }
type BuildLogEntry = { timestamp: string; message: string; level: LogLevel; step?: string }
type BuildStatusReason = { message: string; step?: string; logEntries?: BuildLogEntry[] }
type TemplateBuildInfo = {
  logs: string[]
  logEntries: BuildLogEntry[]
  templateID: string
  buildID: string
  status: TemplateBuildStatus
  reason?: BuildStatusReason
}
type LogsSource = 'temporary' | 'persistent'
type TemplateBuildLogsResponse = { logs: BuildLogEntry[] }
type AssignTemplateTagsRequest = { target: string; tags: string[] }
type AssignedTemplateTags = { tags: string[]; buildID: string }
type DeleteTemplateTagsRequest = { name: string; tags: string[] }
type TemplateTag = { tag: string; buildID: string; createdAt: string }
type TemplateTagAssignment = {
  assignmentId: string
  buildId: string
  assignedAt: string
  buildCreatedAt: string
  buildFinishedAt: string | null
}
type TemplateTagGroup = { tag: string; assignments: TemplateTagAssignment[]; hasMore: boolean }
type TemplateTagGroupsResponse = { tags: TemplateTagGroup[]; nextCursor: string | null }
type TemplateTagsCountResponse = { total: bigint }
type TemplateTagExistsResponse = { exists: boolean; normalizedTag: string }
type TemplateTagAssignmentsResponse = { data: TemplateTagAssignment[]; nextCursor: string | null }
type TemplateAliasResponse = { templateID: string; public: boolean }
type MachineInfo = {
  cpuFamily: string
  cpuModel: string
  cpuModelName: string
  cpuArchitecture: string
}
type NodeStatus =
  | 'ready'
  | 'draining'
  | 'connecting'
  | 'unhealthy'
  | 'standby'
  | 'shutting_down'
  | 'not_ready'
type DiskMetrics = {
  mountPoint: string
  device: string
  filesystemType: string
  usedBytes: bigint
  totalBytes: bigint
}
type NodeMetrics = {
  allocatedCPU: number
  cpuPercent: number
  cpuCount: number
  allocatedMemoryBytes: bigint
  memoryUsedBytes: bigint
  memoryTotalBytes: bigint
  hugePagesTotal: bigint
  hugePagesUsed: bigint
  hugePagesReserved: bigint
  hugePageSizeBytes: bigint
  disks: DiskMetrics[]
}
type Node = {
  version: string
  commit: string
  id: string
  serviceInstanceID: string
  clusterID: string
  machineInfo: MachineInfo
  status: NodeStatus
  statusChangedAt: string
  statusOwner?: string
  capabilities?: string[]
  sandboxCount: number
  maxSandboxes: bigint
  outstandingWork: bigint
  metrics: NodeMetrics
  createSuccesses: bigint
  createFails: bigint
  sandboxStartingCount: number
}
type NodeDetail = {
  clusterID: string
  version: string
  commit: string
  id: string
  serviceInstanceID: string
  machineInfo: MachineInfo
  status: NodeStatus
  statusChangedAt: string
  statusOwner?: string
  capabilities?: string[]
  sandboxCount: number
  maxSandboxes: bigint
  outstandingWork: bigint
  metrics: NodeMetrics
  createSuccesses: bigint
  createFails: bigint
}
type NodeStatusChange = { clusterID?: string; status: NodeStatus; owner?: string; force?: boolean }
type NodeSandbox = {
  teamID: string
  sandboxID: string
  executionID: string
  lifecycleHoldUntil?: string
  networkMode: string
  volumesAttached: boolean
}
type NodeSandboxes = { nodeID: string; observedAt: string; items: NodeSandbox[] }
type AdminSandboxKillResult = { killedCount: number; failedCount: number }
type AdminTeamRunningSandboxCounts = { [key: string]: bigint }
type AdminSandboxState = 'running' | 'paused' | 'killed'
type AdminSandbox = { sandboxID: string; teamID: string; state: AdminSandboxState }
type AdminSandboxOverviewTeam = { id: string; name: string | null; email: string | null }
type AdminSandboxPauseKind = 'memory' | 'filesystem'
type AdminSandboxLastPause = {
  kind: AdminSandboxPauseKind
  autoPause: boolean
  autoPauseKind: AdminSandboxPauseKind
}
type AdminSandboxBuildStatusGroup = 'pending' | 'in_progress' | 'ready' | 'failed'
type AdminSandboxOverviewBuild = {
  buildId: string
  templateId: string
  tag: string
  status: string
  statusGroup: AdminSandboxBuildStatusGroup | null
  clusterNodeId: string | null
  assignedAt: string
  isCurrent: boolean
  restorable: boolean
}
type AdminSandboxOverview = {
  sandboxId: string
  team: AdminSandboxOverviewTeam
  snapshotTemplateId: string | null
  lastPause: AdminSandboxLastPause | null
  latestBuild: AdminSandboxOverviewBuild | null
  buildCount: bigint
}
type AdminSandboxBuild = {
  buildID: string
  templateID: string
  tag: string
  status: string
  statusGroup: AdminSandboxBuildStatusGroup
  clusterNodeID: string | null
  assignedAt: string
  isCurrent: boolean
  restorable: boolean
}
type AdminSandboxBuildList = {
  items: AdminSandboxBuild[]
  total: bigint
  snapshotTemplateID: string | null
}
type AdminSandboxBuildRestoreRequest = { buildID: string }
type AdminSandboxBuildRestoreResult = {
  sandboxID: string
  templateID: string
  buildID: string
  assignedAt: string
  previousBuildID: string | null
}
type AdminBuildCancelResult = { cancelledCount: number; failedCount: number }
type IdentifierMaskingDetails = {
  prefix: string
  valueLength: number
  maskedValuePrefix: string
  maskedValueSuffix: string
}
type TeamAPIKey = {
  id: string
  name: string
  mask: IdentifierMaskingDetails
  createdAt: string
  createdBy?: TeamUser | null
  lastUsed?: string | null
}
type NewTeamAPIKey = { name: string }
type CreatedTeamAPIKey = {
  id: string
  key: string
  mask: IdentifierMaskingDetails
  name: string
  createdAt: string
  createdBy?: TeamUser | null
  lastUsed?: string | null
}
type TelemetryTeamName = { name: string; clusterId?: string }
type TelemetryClusterName = { id: string; name: string; clientId?: string }
type TelemetryNames = {
  teams: { [key: string]: TelemetryTeamName }
  clusters: TelemetryClusterName[]
}
type ManagementClusterProjects = { project_ids: string[] }
type ManagementProjectUpsertRequest = {
  cluster_id?: string
  name: string
  slug: string
  email: string
}
type ManagementProject = ManagementProjectUpsertRequest & { id: string }
type ManagementProjectMemberIdentity = { issuer: string; subject: string }
type ManagementProjectMemberApplyRequest = {
  revision: bigint
  present: boolean
  is_default?: boolean
  role?: 'owner' | 'member' | 'viewer'
  identities?: ManagementProjectMemberIdentity[]
}
type ManagementProjectLimits = unknown | unknown
type SandboxSettings = {
  defaultAllowPublicTraffic?: boolean
  defaultExposeLocalhostPorts?: boolean
}
type ProjectSettings = { sandboxSettings: SandboxSettings }
type ManagementProjectSettingsRequest = { revision: bigint; settings: ProjectSettings }
type ManagementDecidedAt = string
type ManagementProjectBlockRequest = {
  revision: bigint
  blocked: boolean
  reason?: string
  decided_at?: ManagementDecidedAt
}
type ManagementProjectBanRequest = {
  revision: bigint
  banned: boolean
  decided_at?: ManagementDecidedAt
}
type AdminTeamListSortField = 'name' | 'email' | 'createdAt' | 'runningSandboxes'
type AdminTeamListRequest = {
  projectIds?: string[]
  search?: string
  hideBanned?: boolean
  hideBlocked?: boolean
  createdAfter?: string
  createdBefore?: string
  sortBy?: AdminTeamListSortField
  sortOrder?: OrderDirection
  limit?: number
  offset?: number
}
type AdminTeamListItem = {
  id: string
  email: string
  name: string
  isBanned: boolean
  isBlocked: boolean
  createdAt: string
  memberCount: bigint
  runningSandboxCount?: bigint
}
type AdminTeamList = { items: AdminTeamListItem[]; total: bigint }
type AdminTeamsBanRequest = { teamIDs: string[] }
type AdminTeamBanResult = {
  teamID: string
  sandboxesKilled: number
  sandboxesFailedToKill: number
  sandboxKillError?: string
  buildsCancelled: number
  buildsFailedToCancel: number
  buildCancelError?: string
}
type AdminTeamBanFailure = { teamID: string; error: string }
type AdminTeamsBanResult = {
  banned: AdminTeamBanResult[]
  notFound: string[]
  failed: AdminTeamBanFailure[]
}
type AdminTeam = {
  id: string
  email: string
  name: string
  slug: string
  createdAt: string
  isBlocked: boolean
  isBanned: boolean
  blockedReason?: string | null
  sandboxSchedulingLabels: string[]
  clusterId?: string | null
  clusterName?: string | null
}
type AdminTeamSchedulingLabels = { labels: string[] }
type ClusterTeamCount = { clusterId: string; teamCount: bigint }
type ClusterTeamCountList = { items: ClusterTeamCount[] }
type ClusterTeamListItem = {
  id: string
  email: string
  name?: string | null
  slug?: string | null
  isBanned: boolean
  createdAt: string
}
type ClusterTeamListResponse = { items: ClusterTeamListItem[]; total: bigint }
type AdminTemplateTeam = { id: string; name: string; email: string }
type AdminTemplateAlias = {
  id: string
  templateID: string
  alias: string
  namespace: string | null
  isRenamable: boolean
}
type AdminTemplateAliases = {
  templateID: string
  public: boolean
  team: AdminTemplateTeam
  aliases: AdminTemplateAlias[]
}
type AdminTemplateAliasCreateRequest = { templateID: string; alias: string }
type AdminTemplateAliasResolveRequest = { namespace: string; names: string[] }
type AdminResolvedTemplateAlias = { alias: string; namespace: string | null }
type AdminResolvedTemplate = {
  templateID: string
  public: boolean
  aliases?: AdminResolvedTemplateAlias[]
}
type AdminTemplateAliasResolution = {
  name: string
  naked: AdminResolvedTemplate | null
  namespaced: AdminResolvedTemplate | null
}
type AdminTemplateAliasResolveResponse = { results: AdminTemplateAliasResolution[] }
type AdminTemplateAliasDeleted = { aliasID: string; templateID: string; alias: string }
type AdminDefaultTemplateCreateRequest = { templateID: string; description?: string | null }
type AdminDefaultTemplate = { templateID: string; description: string | null }
type AdminDefaultTemplateUpdateRequest = { description: string | null }
type AdminTemplateLookup = {
  templateID: string
  team: AdminTemplateTeam
  names: string[]
  aliases: AdminTemplateAlias[]
  public: boolean
  createdAt: string
  lastSpawnedAt: string | null
  spawnCount: bigint
  isSnapshot: boolean
  snapshotSandboxID: string | null
  matchedBuildID: string | null
  builds: TemplateBuild[]
}
type UpdateTeamAPIKey = { name: string }
type Volume = { volumeID: string; name: string }
type NewVolume = { name: string }
type VolumeAndToken = { volumeID: string; name: string; token: string; domain?: string }
type SecretMetadata = { [key: string]: string }
type Secret = {
  secretID: string
  name: string
  currentVersion: bigint
  metadata: SecretMetadata
  createdAt: string
  updatedAt: string
}
type NewSecret = { name: string; value: string; metadata?: SecretMetadata }
type SecretUpdate = { value: string; metadata?: SecretMetadata }
type Rig = {
  id: string
  provider: string
  resourceID: string
  capacityDesired: number
  capacityMin?: number
  capacityMax?: number
  capacityCurrent: number
}
type RigCapacityChange = { desired: number }
type RigInstance = { id: string; createdAt?: string; transitioning: boolean; terminating: boolean }
type RigError = {
  timestamp: string
  code: string
  message: string
  instance?: string
  action?: string
}
type SandboxEvent = {
  id: string
  version: string
  type: string
  eventCategory?: string
  eventLabel?: string
  eventData?: { [key: string]: unknown } | null
  timestamp: string
  sandboxId: string
  sandboxExecutionId: string
  sandboxTemplateId: string
  sandboxBuildId: string
  sandboxTeamId: string
}
type WebhookCreate = {
  name: string
  url: string
  events: string[]
  enabled?: boolean
  signatureSecret: string
}
type WebhookCreation = {
  id: string
  name: string
  createdAt: string
  teamId: string
  url: string
  enabled: boolean
  events: string[]
}
type WebhookDetail = {
  id: string
  teamId: string
  name: string
  createdAt: string
  url: string
  enabled: boolean
  events: string[]
}
type WebhookConfiguration = {
  enabled?: boolean
  name?: string
  url?: string
  events?: string[]
  signatureSecret?: string
}
type WebhookDelivery = {
  id: string
  teamId: string
  webhookId: string
  eventId: string
  sandboxId: string
  eventType: string
  status: 'success' | 'failed'
  durationMs: number
  requestBody: string
  requestHeaders: string
  requestUrl: string
  responseBody?: string | null
  responseHeaders?: string | null
  responseHttpStatusCode?: number | null
  errorClass:
    | 'http_error'
    | 'dns_error'
    | 'timeout'
    | 'transport_error'
    | 'request_error'
    | 'signature_error'
    | 'canceled'
    | null
  errorMessage?: string | null
  timestamp: string
}
type WebhookDeliveryGroup = {
  eventId: string
  eventType: string
  sandboxId: string
  attempts: WebhookDelivery[]
}
type WebhookDeliveriesListPayload = { data: WebhookDeliveryGroup[]; nextCursor: string | null }
type WebhookDeliveryDurationStats = { minimum: number; average: number; maximum: number }
type WebhookDeliveryStatsBucket = {
  timestamp: string
  total: bigint
  failed: bigint
  durationMs: WebhookDeliveryDurationStats
}
type WebhookDeliveryStats = {
  buckets: WebhookDeliveryStatsBucket[]
  total: bigint
  failed: bigint
  durationMs: WebhookDeliveryDurationStats
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/health': {
      $get:
        | { input: {}; output: string; outputFormat: 'text'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 429 }
        | { input: {}; output: string; outputFormat: 'text'; status: 503 }
    }
  } & {
    '/teams/:teamID/metrics': {
      $get:
        | {
            input: { param: { teamID: string } } & { query: { start?: unknown; end?: unknown } }
            output: TeamMetric[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamID: string } } & { query: { start?: unknown; end?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamID: string } } & { query: { start?: unknown; end?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamID: string } } & { query: { start?: unknown; end?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamID: string } } & { query: { start?: unknown; end?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { teamID: string } } & { query: { start?: unknown; end?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:teamID/metrics/max': {
      $get:
        | {
            input: { param: { teamID: string } } & {
              query: {
                start?: unknown
                end?: unknown
                metric: 'concurrent_sandboxes' | 'sandbox_start_rate'
              }
            }
            output: MaxTeamMetric
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamID: string } } & {
              query: {
                start?: unknown
                end?: unknown
                metric: 'concurrent_sandboxes' | 'sandbox_start_rate'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamID: string } } & {
              query: {
                start?: unknown
                end?: unknown
                metric: 'concurrent_sandboxes' | 'sandbox_start_rate'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamID: string } } & {
              query: {
                start?: unknown
                end?: unknown
                metric: 'concurrent_sandboxes' | 'sandbox_start_rate'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamID: string } } & {
              query: {
                start?: unknown
                end?: unknown
                metric: 'concurrent_sandboxes' | 'sandbox_start_rate'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { teamID: string } } & {
              query: {
                start?: unknown
                end?: unknown
                metric: 'concurrent_sandboxes' | 'sandbox_start_rate'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/teams/:teamID/status': {
      $get:
        | {
            input: { param: { teamID: string } }
            output: TeamStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/unstable/teams/:teamID/limits': {
      $get:
        | {
            input: { param: { teamID: string } }
            output: TeamLimitsResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/sandboxes': {
      $get:
        | {
            input: { query: { metadata?: string } }
            output: ListedSandbox[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { metadata?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { metadata?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { metadata?: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { metadata?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | { input: { json: NewSandbox }; output: Sandbox; outputFormat: 'json'; status: 201 }
        | { input: { json: NewSandbox }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: NewSandbox }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { json: NewSandbox }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { json: NewSandbox }; output: Error; outputFormat: 'json'; status: 500 }
        | { input: { json: NewSandbox }; output: Error; outputFormat: 'json'; status: 503 }
        | { input: { json: NewSandbox }; output: Error; outputFormat: 'json'; status: 504 }
    }
  } & {
    '/v2/sandboxes': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Sandbox
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $get:
        | {
            input: {
              query: {
                metadata?: string
                state?: unknown
                order?: OrderDirection
                startedAfter?: string
                template?: string
                nextToken?: string
                limit?: unknown
              }
            }
            output: ListedSandbox[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                metadata?: string
                state?: unknown
                order?: OrderDirection
                startedAfter?: string
                template?: string
                nextToken?: string
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                metadata?: string
                state?: unknown
                order?: OrderDirection
                startedAfter?: string
                template?: string
                nextToken?: string
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                metadata?: string
                state?: unknown
                order?: OrderDirection
                startedAfter?: string
                template?: string
                nextToken?: string
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: {
                metadata?: string
                state?: unknown
                order?: OrderDirection
                startedAfter?: string
                template?: string
                nextToken?: string
                limit?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sandboxes/metrics': {
      $get:
        | {
            input: { query: { sandbox_ids: unknown } }
            output: SandboxesWithMetrics
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { sandbox_ids: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { sandbox_ids: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { sandbox_ids: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { sandbox_ids: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sandboxes/:sandboxID/logs': {
      $get:
        | {
            input: { param: { sandboxID: string } } & {
              query: { start?: unknown; limit?: unknown }
            }
            output: SandboxLogs
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: { start?: unknown; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: { start?: unknown; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: { start?: unknown; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: { start?: unknown; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/sandboxes/:sandboxID/logs': {
      $get:
        | {
            input: { param: { sandboxID: string } } & {
              query: {
                cursor?: unknown
                limit?: unknown
                direction?: LogsDirection
                level?: LogLevel
                search?: string
              }
            }
            output: SandboxLogsV2Response
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: {
                cursor?: unknown
                limit?: unknown
                direction?: LogsDirection
                level?: LogLevel
                search?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: {
                cursor?: unknown
                limit?: unknown
                direction?: LogsDirection
                level?: LogLevel
                search?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: {
                cursor?: unknown
                limit?: unknown
                direction?: LogsDirection
                level?: LogLevel
                search?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: {
                cursor?: unknown
                limit?: unknown
                direction?: LogsDirection
                level?: LogLevel
                search?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sandboxes/:sandboxID': {
      $get:
        | {
            input: { param: { sandboxID: string } }
            output: SandboxDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { sandboxID: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sandboxes/:sandboxID/metrics': {
      $get:
        | {
            input: { param: { sandboxID: string } } & { query: { start?: unknown; end?: unknown } }
            output: SandboxMetric[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } } & { query: { start?: unknown; end?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } } & { query: { start?: unknown; end?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { query: { start?: unknown; end?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { query: { start?: unknown; end?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { query: { start?: unknown; end?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/sandboxes/:sandboxID/record': {
      $get:
        | {
            input: { param: { sandboxID: string } }
            output: SandboxRecord
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sandboxes/:sandboxID/pause': {
      $post:
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPauseRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPauseRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPauseRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPauseRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPauseRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPauseRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPauseRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPauseRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/sandboxes/:sandboxID/resume': {
      $post:
        | {
            input: { param: { sandboxID: string } } & { json: ResumedSandbox }
            output: Sandbox
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { sandboxID: string } } & { json: ResumedSandbox }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } } & { json: ResumedSandbox }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { json: ResumedSandbox }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { json: ResumedSandbox }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { sandboxID: string } } & { json: ResumedSandbox }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { json: ResumedSandbox }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { sandboxID: string } } & { json: ResumedSandbox }
            output: Error
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { sandboxID: string } } & { json: ResumedSandbox }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/sandboxes/:sandboxID/fork': {
      $post:
        | {
            input: { param: { sandboxID: string } } & { json: SandboxForkRequest }
            output: SandboxForkResult[]
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxForkRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxForkRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxForkRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxForkRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxForkRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxForkRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/sandboxes/:sandboxID/connect': {
      $post:
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandbox }
            output: Sandbox
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandbox }
            output: Sandbox
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandbox }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandbox }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandbox }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandbox }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandbox }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandbox }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandbox }
            output: Error
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandbox }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v2/sandboxes/:sandboxID/connect': {
      $post:
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandboxV2 }
            output: Sandbox
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandboxV2 }
            output: Sandbox
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { sandboxID: string } } & { json: ConnectSandboxV2 }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/sandboxes/:sandboxID/timeout': {
      $post:
        | {
            input: { param: { sandboxID: string } } & { json: SandboxTimeoutRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxTimeoutRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxTimeoutRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxTimeoutRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxTimeoutRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sandboxes/:sandboxID/paused-retention': {
      $put:
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPausedRetentionRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPausedRetentionRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPausedRetentionRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPausedRetentionRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPausedRetentionRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPausedRetentionRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxPausedRetentionRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sandboxes/:sandboxID/network': {
      $put:
        | {
            input: { param: { sandboxID: string } } & { json: SandboxNetworkUpdateConfig }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxNetworkUpdateConfig }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxNetworkUpdateConfig }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxNetworkUpdateConfig }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxNetworkUpdateConfig }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxNetworkUpdateConfig }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sandboxes/:sandboxID/refreshes': {
      $post:
        | {
            input: { param: { sandboxID: string } } & { json: SandboxRefreshRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxRefreshRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxRefreshRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { json: SandboxRefreshRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/sandboxes/:sandboxID/snapshots': {
      $post:
        | {
            input: { param: { sandboxID: string } } & { header: { 'Idempotency-Key'?: string } } & {
              json: SandboxSnapshotRequest
            }
            output: SnapshotInfo
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { sandboxID: string } } & { header: { 'Idempotency-Key'?: string } } & {
              json: SandboxSnapshotRequest
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } } & { header: { 'Idempotency-Key'?: string } } & {
              json: SandboxSnapshotRequest
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { header: { 'Idempotency-Key'?: string } } & {
              json: SandboxSnapshotRequest
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { header: { 'Idempotency-Key'?: string } } & {
              json: SandboxSnapshotRequest
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { sandboxID: string } } & { header: { 'Idempotency-Key'?: string } } & {
              json: SandboxSnapshotRequest
            }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { sandboxID: string } } & { header: { 'Idempotency-Key'?: string } } & {
              json: SandboxSnapshotRequest
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { header: { 'Idempotency-Key'?: string } } & {
              json: SandboxSnapshotRequest
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { sandboxID: string } } & { header: { 'Idempotency-Key'?: string } } & {
              json: SandboxSnapshotRequest
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/snapshots': {
      $get:
        | {
            input: {
              query: { sandboxID?: string; name?: string; limit?: unknown; nextToken?: string }
            }
            output: SnapshotInfo[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { sandboxID?: string; name?: string; limit?: unknown; nextToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { sandboxID?: string; name?: string; limit?: unknown; nextToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: { sandboxID?: string; name?: string; limit?: unknown; nextToken?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v3/templates': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TemplateBuildRequestV3 }
            output: TemplateRequestResponseV3
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TemplateBuildRequestV3 }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TemplateBuildRequestV3 }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TemplateBuildRequestV3 }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TemplateBuildRequestV3 }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TemplateBuildRequestV3 }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TemplateBuildRequestV3 }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TemplateBuildRequestV3 }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: TemplateBuildRequestV3 }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/templates': {
      $get:
        | {
            input: { query: { teamID?: string; nextToken?: string; limit?: unknown } }
            output: Template[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { teamID?: string; nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { teamID?: string; nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { teamID?: string; nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { teamID?: string; nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { teamID?: string; nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/:templateID/files/:hash': {
      $get:
        | {
            input: { param: { templateID: string; hash: string } }
            output: TemplateBuildFileUpload
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { templateID: string; hash: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateID: string; hash: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string; hash: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string; hash: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string; hash: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates': {
      $get:
        | {
            input: { query: { teamID?: string } }
            output: Template[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { teamID?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { teamID?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { teamID?: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { teamID?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/default-templates': {
      $get:
        | { input: {}; output: Template[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 429 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/unstable/templates/search': {
      $get:
        | {
            input: {
              query: {
                search?: string
                sort?: 'created_at_desc' | 'created_at_asc' | 'updated_at_desc' | 'updated_at_asc'
                public?: string
                limit?: unknown
                cursor?: string
              }
            }
            output: TemplateSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                search?: string
                sort?: 'created_at_desc' | 'created_at_asc' | 'updated_at_desc' | 'updated_at_asc'
                public?: string
                limit?: unknown
                cursor?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                search?: string
                sort?: 'created_at_desc' | 'created_at_asc' | 'updated_at_desc' | 'updated_at_asc'
                public?: string
                limit?: unknown
                cursor?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                search?: string
                sort?: 'created_at_desc' | 'created_at_asc' | 'updated_at_desc' | 'updated_at_asc'
                public?: string
                limit?: unknown
                cursor?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: {
                search?: string
                sort?: 'created_at_desc' | 'created_at_asc' | 'updated_at_desc' | 'updated_at_asc'
                public?: string
                limit?: unknown
                cursor?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/builds': {
      $get:
        | {
            input: {
              query: {
                build_id_or_template?: string
                statuses?: unknown
                limit?: unknown
                cursor?: string
              }
            }
            output: BuildsListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                build_id_or_template?: string
                statuses?: unknown
                limit?: unknown
                cursor?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                build_id_or_template?: string
                statuses?: unknown
                limit?: unknown
                cursor?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                build_id_or_template?: string
                statuses?: unknown
                limit?: unknown
                cursor?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                build_id_or_template?: string
                statuses?: unknown
                limit?: unknown
                cursor?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: {
                build_id_or_template?: string
                statuses?: unknown
                limit?: unknown
                cursor?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/builds/statuses': {
      $get:
        | {
            input: { query: { build_ids: unknown } }
            output: BuildsStatusesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { build_ids: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { build_ids: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { build_ids: unknown } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { build_ids: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { build_ids: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/builds/:buildID': {
      $get:
        | {
            input: { param: { buildID: string } }
            output: BuildInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { buildID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { buildID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { buildID: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { buildID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { buildID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { buildID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/:templateID': {
      $get:
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown }
            }
            output: TemplateWithBuilds
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { templateID: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { templateID: string } } & { json: TemplateUpdateRequest }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { templateID: string } } & { json: TemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateID: string } } & { json: TemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } } & { json: TemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string } } & { json: TemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/:templateID/builds': {
      $get:
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown; statuses?: unknown; tags?: unknown }
            }
            output: TemplateBuildWithTags[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown; statuses?: unknown; tags?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown; statuses?: unknown; tags?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown; statuses?: unknown; tags?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown; statuses?: unknown; tags?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown; statuses?: unknown; tags?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string } } & {
              query: { nextToken?: string; limit?: unknown; statuses?: unknown; tags?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/templates/:templateID/builds/:buildID': {
      $post:
        | {
            input: { param: { templateID: string; buildID: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TemplateBuildStartV2 }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TemplateBuildStartV2 }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TemplateBuildStartV2 }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TemplateBuildStartV2 }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TemplateBuildStartV2 }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TemplateBuildStartV2 }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TemplateBuildStartV2 }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TemplateBuildStartV2 }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TemplateBuildStartV2 }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              header: { 'Idempotency-Key'?: string }
            } & { json: TemplateBuildStartV2 }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/templates/:templateID': {
      $get:
        | {
            input: { param: { templateID: string } }
            output: TemplateV2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { templateID: string } } & { json: TemplateUpdateRequest }
            output: TemplateUpdateResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string } } & { json: TemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateID: string } } & { json: TemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } } & { json: TemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string } } & { json: TemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/:templateID/builds/:buildID/status': {
      $get:
        | {
            input: { param: { templateID: string; buildID: string } } & {
              query: { logsOffset?: unknown; limit?: unknown; level?: LogLevel }
            }
            output: TemplateBuildInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              query: { logsOffset?: unknown; limit?: unknown; level?: LogLevel }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              query: { logsOffset?: unknown; limit?: unknown; level?: LogLevel }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              query: { logsOffset?: unknown; limit?: unknown; level?: LogLevel }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              query: { logsOffset?: unknown; limit?: unknown; level?: LogLevel }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/:templateID/builds/:buildID/logs': {
      $get:
        | {
            input: { param: { templateID: string; buildID: string } } & {
              query: {
                cursor?: unknown
                limit?: unknown
                direction?: LogsDirection
                level?: LogLevel
                source?: LogsSource
              }
            }
            output: TemplateBuildLogsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              query: {
                cursor?: unknown
                limit?: unknown
                direction?: LogsDirection
                level?: LogLevel
                source?: LogsSource
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              query: {
                cursor?: unknown
                limit?: unknown
                direction?: LogsDirection
                level?: LogLevel
                source?: LogsSource
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              query: {
                cursor?: unknown
                limit?: unknown
                direction?: LogsDirection
                level?: LogLevel
                source?: LogsSource
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string; buildID: string } } & {
              query: {
                cursor?: unknown
                limit?: unknown
                direction?: LogsDirection
                level?: LogLevel
                source?: LogsSource
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/tags': {
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: AssignedTemplateTags
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 408
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: string
            outputFormat: 'text'
            status: 413
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: AssignTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $delete:
        | {
            input: { json: DeleteTemplateTagsRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { json: DeleteTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: DeleteTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: DeleteTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: DeleteTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: DeleteTemplateTagsRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/:templateID/tags': {
      $get:
        | {
            input: { param: { templateID: string } }
            output: TemplateTag[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/:templateID/tags/groups': {
      $get:
        | {
            input: { param: { templateID: string } } & {
              query: {
                assignmentLimit?: unknown
                tagsLimit?: unknown
                tagsCursor?: string
                search?: string
                sort?: 'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'
              }
            }
            output: TemplateTagGroupsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string } } & {
              query: {
                assignmentLimit?: unknown
                tagsLimit?: unknown
                tagsCursor?: string
                search?: string
                sort?: 'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateID: string } } & {
              query: {
                assignmentLimit?: unknown
                tagsLimit?: unknown
                tagsCursor?: string
                search?: string
                sort?: 'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } } & {
              query: {
                assignmentLimit?: unknown
                tagsLimit?: unknown
                tagsCursor?: string
                search?: string
                sort?: 'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { templateID: string } } & {
              query: {
                assignmentLimit?: unknown
                tagsLimit?: unknown
                tagsCursor?: string
                search?: string
                sort?: 'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string } } & {
              query: {
                assignmentLimit?: unknown
                tagsLimit?: unknown
                tagsCursor?: string
                search?: string
                sort?: 'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string } } & {
              query: {
                assignmentLimit?: unknown
                tagsLimit?: unknown
                tagsCursor?: string
                search?: string
                sort?: 'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/:templateID/tags/count': {
      $get:
        | {
            input: { param: { templateID: string } }
            output: TemplateTagsCountResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/:templateID/tags/exists': {
      $get:
        | {
            input: { param: { templateID: string } } & { query: { tag: string } }
            output: TemplateTagExistsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string } } & { query: { tag: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateID: string } } & { query: { tag: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } } & { query: { tag: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { templateID: string } } & { query: { tag: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string } } & { query: { tag: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string } } & { query: { tag: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/:templateID/tags/:tag/assignments': {
      $get:
        | {
            input: { param: { templateID: string; tag: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: TemplateTagAssignmentsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string; tag: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateID: string; tag: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string; tag: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { templateID: string; tag: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string; tag: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { templateID: string; tag: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/templates/aliases/:alias': {
      $get:
        | {
            input: { param: { alias: string } }
            output: TemplateAliasResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { alias: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { alias: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { alias: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { alias: string } }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { param: { alias: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/nodes': {
      $get:
        | {
            input: { query: { clusterID?: string } }
            output: Node[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/nodes/:nodeID': {
      $get:
        | {
            input: { param: { nodeID: string } } & { query: { clusterID?: string } }
            output: NodeDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nodeID: string } } & { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { nodeID: string } } & { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { nodeID: string } } & { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { nodeID: string } } & { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { nodeID: string } } & { json: NodeStatusChange }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { nodeID: string } } & { json: NodeStatusChange }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { nodeID: string } } & { json: NodeStatusChange }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { nodeID: string } } & { json: NodeStatusChange }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { nodeID: string } } & { json: NodeStatusChange }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { nodeID: string } } & { json: NodeStatusChange }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { nodeID: string } } & { json: NodeStatusChange }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/nodes/:nodeID/sandboxes': {
      $get:
        | {
            input: { param: { nodeID: string } } & { query: { clusterID?: string } }
            output: NodeSandboxes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { nodeID: string } } & { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { nodeID: string } } & { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { nodeID: string } } & { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { nodeID: string } } & { query: { clusterID?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/teams/:teamID/sandboxes/kill': {
      $post:
        | {
            input: { param: { teamID: string } }
            output: AdminSandboxKillResult
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/sandboxes/running-counts': {
      $get:
        | { input: {}; output: AdminTeamRunningSandboxCounts; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 429 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/sandboxes/:sandboxID': {
      $get:
        | {
            input: { param: { sandboxID: string } }
            output: AdminSandbox
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/sandboxes/:sandboxID/overview': {
      $get:
        | {
            input: { param: { sandboxID: string } }
            output: AdminSandboxOverview
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/sandboxes/:sandboxID/builds': {
      $get:
        | {
            input: { param: { sandboxID: string } } & {
              query: {
                statusGroup?: unknown
                tag?: string
                order?: OrderDirection
                limit?: unknown
                offset?: unknown
              }
            }
            output: AdminSandboxBuildList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: {
                statusGroup?: unknown
                tag?: string
                order?: OrderDirection
                limit?: unknown
                offset?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: {
                statusGroup?: unknown
                tag?: string
                order?: OrderDirection
                limit?: unknown
                offset?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: {
                statusGroup?: unknown
                tag?: string
                order?: OrderDirection
                limit?: unknown
                offset?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: {
                statusGroup?: unknown
                tag?: string
                order?: OrderDirection
                limit?: unknown
                offset?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/sandboxes/:sandboxID/builds/restore': {
      $post:
        | {
            input: { param: { sandboxID: string } } & { json: AdminSandboxBuildRestoreRequest }
            output: AdminSandboxBuildRestoreResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } } & { json: AdminSandboxBuildRestoreRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } } & { json: AdminSandboxBuildRestoreRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & { json: AdminSandboxBuildRestoreRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & { json: AdminSandboxBuildRestoreRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { sandboxID: string } } & { json: AdminSandboxBuildRestoreRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { sandboxID: string } } & { json: AdminSandboxBuildRestoreRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/teams/:teamID/builds/cancel': {
      $post:
        | {
            input: { param: { teamID: string } }
            output: AdminBuildCancelResult
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/teams/:teamID/api-keys': {
      $get:
        | {
            input: { param: { teamID: string } }
            output: TeamAPIKey[]
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { param: { teamID: string } } & { json: NewTeamAPIKey }
            output: CreatedTeamAPIKey
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { teamID: string } } & { json: NewTeamAPIKey }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamID: string } } & { json: NewTeamAPIKey }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamID: string } } & { json: NewTeamAPIKey }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamID: string } } & { json: NewTeamAPIKey }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamID: string } } & { json: NewTeamAPIKey }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { teamID: string } } & { json: NewTeamAPIKey }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/teams/:teamID/api-keys/:apiKeyID': {
      $delete:
        | {
            input: { param: { teamID: string; apiKeyID: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { teamID: string; apiKeyID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamID: string; apiKeyID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamID: string; apiKeyID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamID: string; apiKeyID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { teamID: string; apiKeyID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/management/telemetry/names': {
      $get:
        | { input: {}; output: TelemetryNames; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/unstable/management/clusters/:clusterID': {
      $delete:
        | { input: { param: { clusterID: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/unstable/management/clusters/:clusterID/registration': {
      $delete:
        | { input: { param: { clusterID: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/management/clusters/:clusterID/projects': {
      $get:
        | {
            input: { param: { clusterID: string } }
            output: ManagementClusterProjects
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/management/clusters/:clusterID/deletion': {
      $put:
        | { input: { param: { clusterID: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/unstable/management/clusters/:clusterID/destroy-readiness': {
      $get:
        | { input: { param: { clusterID: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/unstable/management/projects/:projectID': {
      $put:
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectUpsertRequest }
            output: ManagementProject
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectUpsertRequest }
            output: ManagementProject
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectUpsertRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectUpsertRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectUpsertRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectUpsertRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectUpsertRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectUpsertRequest }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $delete:
        | { input: { param: { projectID: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { projectID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { projectID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { projectID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/management/projects/:projectID/members/:userID': {
      $put:
        | {
            input: { param: { projectID: string; userID: string } } & {
              json: ManagementProjectMemberApplyRequest
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { projectID: string; userID: string } } & {
              json: ManagementProjectMemberApplyRequest
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { projectID: string; userID: string } } & {
              json: ManagementProjectMemberApplyRequest
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectID: string; userID: string } } & {
              json: ManagementProjectMemberApplyRequest
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { projectID: string; userID: string } } & {
              json: ManagementProjectMemberApplyRequest
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { projectID: string; userID: string } } & {
              json: ManagementProjectMemberApplyRequest
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/management/projects/:projectID/limits': {
      $put:
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectLimits }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectLimits }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectLimits }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectLimits }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectLimits }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/management/projects/:projectID/settings': {
      $put:
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectSettingsRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectSettingsRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectSettingsRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectSettingsRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectSettingsRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/management/projects/:projectID/block': {
      $put:
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectBlockRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectBlockRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectBlockRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectBlockRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectBlockRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/management/projects/:projectID/ban': {
      $put:
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectBanRequest }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectBanRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectBanRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectBanRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { projectID: string } } & { json: ManagementProjectBanRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/teams/query': {
      $post:
        | {
            input: { json: AdminTeamListRequest }
            output: AdminTeamList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AdminTeamListRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AdminTeamListRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AdminTeamListRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: AdminTeamListRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/teams/bans': {
      $post:
        | {
            input: { json: AdminTeamsBanRequest }
            output: AdminTeamsBanResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AdminTeamsBanRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AdminTeamsBanRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AdminTeamsBanRequest }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: AdminTeamsBanRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/teams/:teamID': {
      $get:
        | {
            input: { param: { teamID: string } }
            output: AdminTeam
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/unstable/admin/teams/:teamID/scheduling-labels': {
      $put:
        | {
            input: { param: { teamID: string } } & { json: AdminTeamSchedulingLabels }
            output: AdminTeamSchedulingLabels
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamID: string } } & { json: AdminTeamSchedulingLabels }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamID: string } } & { json: AdminTeamSchedulingLabels }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamID: string } } & { json: AdminTeamSchedulingLabels }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamID: string } } & { json: AdminTeamSchedulingLabels }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { teamID: string } } & { json: AdminTeamSchedulingLabels }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/teams/:teamID/ban': {
      $put:
        | {
            input: { param: { teamID: string } }
            output: AdminTeamBanResult
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 500 }
      $delete:
        | { input: { param: { teamID: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { param: { teamID: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/unstable/admin/clusters/team-counts': {
      $get:
        | { input: {}; output: ClusterTeamCountList; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/unstable/admin/clusters/:clusterID/teams': {
      $get:
        | {
            input: { param: { clusterID: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortBy?: 'createdAt' | 'name'
                sortOrder?: 'asc' | 'desc'
              }
            }
            output: ClusterTeamListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { clusterID: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortBy?: 'createdAt' | 'name'
                sortOrder?: 'asc' | 'desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { clusterID: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortBy?: 'createdAt' | 'name'
                sortOrder?: 'asc' | 'desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { clusterID: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortBy?: 'createdAt' | 'name'
                sortOrder?: 'asc' | 'desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { clusterID: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortBy?: 'createdAt' | 'name'
                sortOrder?: 'asc' | 'desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { clusterID: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                sortBy?: 'createdAt' | 'name'
                sortOrder?: 'asc' | 'desc'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/unstable/admin/templates/aliases': {
      $get:
        | {
            input: { query: { search: string; nextToken?: string; limit?: unknown } }
            output: AdminTemplateAliases[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { search: string; nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { search: string; nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { search: string; nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: AdminTemplateAliasCreateRequest }
            output: AdminTemplateAlias
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: AdminTemplateAliasCreateRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AdminTemplateAliasCreateRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AdminTemplateAliasCreateRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: AdminTemplateAliasCreateRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: AdminTemplateAliasCreateRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/templates/aliases/resolve': {
      $post:
        | {
            input: { json: AdminTemplateAliasResolveRequest }
            output: AdminTemplateAliasResolveResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AdminTemplateAliasResolveRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AdminTemplateAliasResolveRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AdminTemplateAliasResolveRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/templates/aliases/:aliasID': {
      $delete:
        | {
            input: { param: { aliasID: string } }
            output: AdminTemplateAliasDeleted
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { aliasID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { aliasID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { aliasID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { aliasID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/templates/defaults': {
      $post:
        | {
            input: { json: AdminDefaultTemplateCreateRequest }
            output: AdminDefaultTemplate
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: AdminDefaultTemplateCreateRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AdminDefaultTemplateCreateRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AdminDefaultTemplateCreateRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: AdminDefaultTemplateCreateRequest }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: AdminDefaultTemplateCreateRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/templates/defaults/:templateID': {
      $patch:
        | {
            input: { param: { templateID: string } } & { json: AdminDefaultTemplateUpdateRequest }
            output: AdminDefaultTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { templateID: string } } & { json: AdminDefaultTemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { templateID: string } } & { json: AdminDefaultTemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } } & { json: AdminDefaultTemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string } } & { json: AdminDefaultTemplateUpdateRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { templateID: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { templateID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/unstable/admin/templates/lookup': {
      $get:
        | {
            input: { query: { query: string } }
            output: AdminTemplateLookup
            outputFormat: 'json'
            status: 200
          }
        | { input: { query: { query: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { query: { query: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { query: { query: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { query: { query: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/api-keys': {
      $get:
        | { input: {}; output: TeamAPIKey[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 429 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { json: NewTeamAPIKey }
            output: CreatedTeamAPIKey
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: NewTeamAPIKey }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { json: NewTeamAPIKey }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { json: NewTeamAPIKey }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/api-keys/:apiKeyID': {
      $patch:
        | {
            input: { param: { apiKeyID: string } } & { json: UpdateTeamAPIKey }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { apiKeyID: string } } & { json: UpdateTeamAPIKey }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { apiKeyID: string } } & { json: UpdateTeamAPIKey }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { apiKeyID: string } } & { json: UpdateTeamAPIKey }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { apiKeyID: string } } & { json: UpdateTeamAPIKey }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { apiKeyID: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { apiKeyID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { apiKeyID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { apiKeyID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { apiKeyID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/volumes': {
      $get:
        | { input: {}; output: Volume[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 429 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
      $post:
        | { input: { json: NewVolume }; output: VolumeAndToken; outputFormat: 'json'; status: 201 }
        | { input: { json: NewVolume }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: NewVolume }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { json: NewVolume }; output: Error; outputFormat: 'json'; status: 429 }
        | { input: { json: NewVolume }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/volumes/:volumeID': {
      $get:
        | {
            input: { param: { volumeID: string } }
            output: VolumeAndToken
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { volumeID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { volumeID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { volumeID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { volumeID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { volumeID: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { volumeID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { volumeID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { volumeID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { volumeID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/secrets': {
      $get:
        | {
            input: { query: { nextToken?: string; limit?: unknown } }
            output: Secret[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { query: { nextToken?: string; limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $post:
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Secret
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'Idempotency-Key'?: string } } & { json: NewSecret }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/secrets/:secretID': {
      $get:
        | {
            input: { param: { secretID: string } }
            output: Secret
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $post:
        | {
            input: { param: { secretID: string } } & { json: SecretUpdate }
            output: Secret
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { secretID: string } } & { json: SecretUpdate }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { secretID: string } } & { json: SecretUpdate }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { secretID: string } } & { json: SecretUpdate }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { secretID: string } } & { json: SecretUpdate }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { secretID: string } } & { json: SecretUpdate }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { secretID: string } } & { json: SecretUpdate }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { secretID: string } } & { json: SecretUpdate }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { secretID: string } } & { json: SecretUpdate }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { secretID: string } } & { json: SecretUpdate }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $delete:
        | { input: { param: { secretID: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
        | {
            input: { param: { secretID: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/clusters/:clusterID/rigs': {
      $get:
        | {
            input: { param: { clusterID: string } }
            output: Rig[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { clusterID: string } }
            output: Error
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/clusters/:clusterID/rigs/:rigID/capacity': {
      $put:
        | {
            input: { param: { clusterID: string; rigID: string } } & { json: RigCapacityChange }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { json: RigCapacityChange }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { json: RigCapacityChange }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { json: RigCapacityChange }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { json: RigCapacityChange }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { json: RigCapacityChange }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { json: RigCapacityChange }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { json: RigCapacityChange }
            output: Error
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/clusters/:clusterID/rigs/instances/:instanceID': {
      $delete:
        | {
            input: { param: { clusterID: string; instanceID: string } } & {
              query: { decrementDesired: string }
            }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { clusterID: string; instanceID: string } } & {
              query: { decrementDesired: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { clusterID: string; instanceID: string } } & {
              query: { decrementDesired: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { clusterID: string; instanceID: string } } & {
              query: { decrementDesired: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { clusterID: string; instanceID: string } } & {
              query: { decrementDesired: string }
            }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { clusterID: string; instanceID: string } } & {
              query: { decrementDesired: string }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { clusterID: string; instanceID: string } } & {
              query: { decrementDesired: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { clusterID: string; instanceID: string } } & {
              query: { decrementDesired: string }
            }
            output: Error
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/clusters/:clusterID/rigs/:rigID/instances': {
      $get:
        | {
            input: { param: { clusterID: string; rigID: string } }
            output: RigInstance[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { clusterID: string; rigID: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { clusterID: string; rigID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { clusterID: string; rigID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { clusterID: string; rigID: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { clusterID: string; rigID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { clusterID: string; rigID: string } }
            output: Error
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/clusters/:clusterID/rigs/:rigID/errors': {
      $get:
        | {
            input: { param: { clusterID: string; rigID: string } } & { query: { limit?: unknown } }
            output: RigError[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { query: { limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { query: { limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { query: { limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { query: { limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { query: { limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { clusterID: string; rigID: string } } & { query: { limit?: unknown } }
            output: Error
            outputFormat: 'json'
            status: 501
          }
    }
  } & {
    '/events/sandboxes/:sandboxID': {
      $get:
        | {
            input: { param: { sandboxID: string } } & {
              query: { offset?: unknown; limit?: unknown; orderAsc?: string; types?: unknown }
            }
            output: SandboxEvent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: { offset?: unknown; limit?: unknown; orderAsc?: string; types?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: { offset?: unknown; limit?: unknown; orderAsc?: string; types?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: { offset?: unknown; limit?: unknown; orderAsc?: string; types?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sandboxID: string } } & {
              query: { offset?: unknown; limit?: unknown; orderAsc?: string; types?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/events/sandboxes': {
      $get:
        | {
            input: {
              query: { offset?: unknown; limit?: unknown; orderAsc?: string; types?: unknown }
            }
            output: SandboxEvent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { offset?: unknown; limit?: unknown; orderAsc?: string; types?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { offset?: unknown; limit?: unknown; orderAsc?: string; types?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { offset?: unknown; limit?: unknown; orderAsc?: string; types?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: { offset?: unknown; limit?: unknown; orderAsc?: string; types?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/events/webhooks': {
      $post:
        | {
            input: { json: WebhookCreate }
            output: WebhookCreation
            outputFormat: 'json'
            status: 201
          }
        | { input: { json: WebhookCreate }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: WebhookCreate }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { json: WebhookCreate }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { json: WebhookCreate }; output: Error; outputFormat: 'json'; status: 409 }
        | { input: { json: WebhookCreate }; output: Error; outputFormat: 'json'; status: 500 }
        | { input: { json: WebhookCreate }; output: Error; outputFormat: 'json'; status: 503 }
      $get:
        | { input: {}; output: WebhookDetail[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 404 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/events/webhooks/:webhookID': {
      $get:
        | {
            input: { param: { webhookID: string } }
            output: WebhookDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { webhookID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhookID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { webhookID: string } } & { json: WebhookConfiguration }
            output: WebhookDetail
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookID: string } } & { json: WebhookConfiguration }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { webhookID: string } } & { json: WebhookConfiguration }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { webhookID: string } } & { json: WebhookConfiguration }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhookID: string } } & { json: WebhookConfiguration }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { webhookID: string } } & { json: WebhookConfiguration }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { webhookID: string } } & { json: WebhookConfiguration }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $delete:
        | { input: { param: { webhookID: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { webhookID: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { webhookID: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhookID: string } }
            output: Error
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { webhookID: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { webhookID: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/events/webhooks/:webhookID/deliveries': {
      $get:
        | {
            input: { param: { webhookID: string } } & {
              query: {
                cursor?: string
                limit?: unknown
                orderAsc?: string
                start?: string
                end?: string
                deliveryStatus?: unknown
                eventType?: unknown
              }
            }
            output: WebhookDeliveriesListPayload
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookID: string } } & {
              query: {
                cursor?: string
                limit?: unknown
                orderAsc?: string
                start?: string
                end?: string
                deliveryStatus?: unknown
                eventType?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { webhookID: string } } & {
              query: {
                cursor?: string
                limit?: unknown
                orderAsc?: string
                start?: string
                end?: string
                deliveryStatus?: unknown
                eventType?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { webhookID: string } } & {
              query: {
                cursor?: string
                limit?: unknown
                orderAsc?: string
                start?: string
                end?: string
                deliveryStatus?: unknown
                eventType?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhookID: string } } & {
              query: {
                cursor?: string
                limit?: unknown
                orderAsc?: string
                start?: string
                end?: string
                deliveryStatus?: unknown
                eventType?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/events/webhooks/:webhookID/stats': {
      $get:
        | {
            input: { param: { webhookID: string } } & { query: { start?: string; end?: string } }
            output: WebhookDeliveryStats
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { webhookID: string } } & { query: { start?: string; end?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { webhookID: string } } & { query: { start?: string; end?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { webhookID: string } } & { query: { start?: string; end?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
