type Permission = { action?: string; created?: string; scope?: string; updated?: string }
type RoleDTO = {
  created: string
  delegatable?: boolean
  description: string
  displayName: string
  global?: boolean
  group: string
  hidden?: boolean
  mapped?: boolean
  name: string
  permissions?: Permission[]
  uid: string
  updated: string
  version: bigint
}
type ErrorResponseBody = { error?: string; message: string; status?: string }
type CreateRoleForm = {
  description?: string
  displayName?: string
  global?: boolean
  group?: string
  hidden?: boolean
  name?: string
  permissions?: Permission[]
  uid?: string
}
type SuccessResponseBody = { message?: string }
type UpdateRoleCommand = {
  description: string
  displayName: string
  global?: boolean
  group: string
  hidden?: boolean
  name?: string
  permissions?: Permission[]
}
type RoleAssignmentsDTO = {
  role_uid?: string
  service_accounts?: bigint[]
  teams?: bigint[]
  users?: bigint[]
}
type SetRoleAssignmentsCommand = { service_accounts?: bigint[]; teams?: bigint[]; users?: bigint[] }
type AccessControlStatus = { enabled?: boolean }
type RolesSearchQuery = {
  includeHidden?: boolean
  orgId?: bigint
  teamIds?: bigint[]
  userIds?: bigint[]
}
type AddTeamRoleCommand = { roleUid?: string }
type SetTeamRolesCommand = { includeHidden?: boolean; roleUids?: string[] }
type AddUserRoleCommand = { global?: boolean; roleUid?: string }
type SetUserRolesCommand = { global?: boolean; includeHidden?: boolean; roleUids?: string[] }
type Assignments = {
  builtInRoles?: boolean
  serviceAccounts?: boolean
  teams?: boolean
  users?: boolean
}
type Description = { assignments?: Assignments; permissions?: string[] }
type ResourcePermissionDTO = {
  actions?: string[]
  builtInRole?: string
  id?: bigint
  isInherited?: boolean
  isManaged?: boolean
  isServiceAccount?: boolean
  permission?: string
  roleName?: string
  team?: string
  teamAvatarUrl?: string
  teamId?: bigint
  teamUid?: string
  userAvatarUrl?: string
  userId?: bigint
  userLogin?: string
  userUid?: string
}
type SetResourcePermissionCommand = {
  builtInRole?: string
  permission?: string
  teamId?: bigint
  userId?: bigint
}
type SetPermissionsCommand = { permissions?: SetResourcePermissionCommand[] }
type SetPermissionCommand = { permission?: string }
type Duration = bigint
type FailedUser = { Error?: string; Login?: string }
type SyncResult = {
  Elapsed?: Duration
  FailedUsers?: FailedUser[]
  MissingUserIds?: bigint[]
  Started?: string
  UpdatedUserIds?: bigint[]
}
type ActiveSyncStatusDTO = {
  enabled?: boolean
  nextSync?: string
  prevSync?: SyncResult
  schedule?: string
}
type SettingsBag = { [key: string]: { [key: string]: string } }
type AdminStats = {
  activeAdmins?: bigint
  activeDevices?: bigint
  activeEditors?: bigint
  activeSessions?: bigint
  activeUsers?: bigint
  activeViewers?: bigint
  admins?: bigint
  alerts?: bigint
  dailyActiveAdmins?: bigint
  dailyActiveEditors?: bigint
  dailyActiveSessions?: bigint
  dailyActiveUsers?: bigint
  dailyActiveViewers?: bigint
  dashboards?: bigint
  datasources?: bigint
  editors?: bigint
  monthlyActiveUsers?: bigint
  orgs?: bigint
  playlists?: bigint
  snapshots?: bigint
  stars?: bigint
  tags?: bigint
  users?: bigint
  viewers?: bigint
}
type Password = string
type AdminCreateUserForm = {
  email?: string
  login?: string
  name?: string
  orgId?: bigint
  password?: Password
}
type AdminCreateUserResponse = { id?: bigint; message?: string; uid?: string }
type UserToken = {
  AuthToken?: string
  AuthTokenSeen?: boolean
  ClientIp?: string
  CreatedAt?: bigint
  ExternalSessionId?: bigint
  Id?: bigint
  PrevAuthToken?: string
  RevokedAt?: bigint
  RotatedAt?: bigint
  SeenAt?: bigint
  UnhashedToken?: string
  UpdatedAt?: bigint
  UserAgent?: string
  UserId?: bigint
}
type AdminUpdateUserPasswordForm = { password?: Password }
type AdminUpdateUserPermissionsForm = { isGrafanaAdmin?: boolean }
type QuotaDTO = {
  limit?: bigint
  org_id?: bigint
  target?: string
  used?: bigint
  user_id?: bigint
}
type UpdateQuotaCmd = { limit?: bigint; target?: string }
type RevokeAuthTokenCmd = { authTokenId?: bigint }
type Json = { [key: string]: unknown }
type Annotation = {
  alertId?: bigint
  alertName?: string
  alertUID?: string
  avatarUrl?: string
  created?: bigint
  dashboardId?: bigint
  dashboardUID?: string
  data?: Json
  email?: string
  id?: bigint
  login?: string
  newState?: string
  panelId?: bigint
  prevState?: string
  tags?: string[]
  text?: string
  time?: bigint
  timeEnd?: bigint
  updated?: bigint
  userId?: bigint
  userUID?: string
}
type PostAnnotationsCmd = {
  dashboardId?: bigint
  dashboardUID?: string
  data?: Json
  panelId?: bigint
  tags?: string[]
  text: string
  time?: bigint
  timeEnd?: bigint
}
type PostGraphiteAnnotationsCmd = { data?: string; tags?: any; what?: string; when?: bigint }
type MassDeleteAnnotationsCmd = {
  annotationId?: bigint
  dashboardId?: bigint
  dashboardUID?: string
  panelId?: bigint
}
type TagsDTO = { count?: bigint; tag?: string }
type FindTagsResult = { tags?: TagsDTO[] }
type GetAnnotationTagsResponse = { result?: FindTagsResult }
type PatchAnnotationsCmd = {
  data?: Json
  id?: bigint
  tags?: string[]
  text?: string
  time?: bigint
  timeEnd?: bigint
}
type UpdateAnnotationsCmd = {
  data?: Json
  id?: bigint
  tags?: string[]
  text?: string
  time?: bigint
  timeEnd?: bigint
}
type DeviceDTO = {
  avatarUrl?: string
  clientIp?: string
  createdAt?: string
  deviceId?: string
  lastSeenAt?: string
  updatedAt?: string
  userAgent?: string
}
type DeviceSearchHitDTO = {
  clientIp?: string
  createdAt?: string
  deviceId?: string
  lastSeenAt?: string
  updatedAt?: string
  userAgent?: string
}
type SearchDeviceQueryResult = {
  devices?: DeviceSearchHitDTO[]
  page?: bigint
  perPage?: bigint
  totalCount?: bigint
}
type CloudMigrationSessionResponseDTO = {
  created?: string
  slug?: string
  uid?: string
  updated?: string
}
type CloudMigrationSessionListResponseDTO = { sessions?: CloudMigrationSessionResponseDTO[] }
type CloudMigrationSessionRequestDTO = { authToken?: string }
type CreateSnapshotRequestDTO = {
  resourceTypes?: (
    | 'DASHBOARD'
    | 'DATASOURCE'
    | 'FOLDER'
    | 'LIBRARY_ELEMENT'
    | 'ALERT_RULE'
    | 'ALERT_RULE_GROUP'
    | 'CONTACT_POINT'
    | 'NOTIFICATION_POLICY'
    | 'NOTIFICATION_TEMPLATE'
    | 'MUTE_TIMING'
    | 'PLUGIN'
  )[]
}
type CreateSnapshotResponseDTO = { uid?: string }
type MigrateDataResponseItemDTO = {
  errorCode?:
    | 'ALERT_RULES_QUOTA_REACHED'
    | 'ALERT_RULES_GROUP_QUOTA_REACHED'
    | 'DATASOURCE_NAME_CONFLICT'
    | 'DATASOURCE_INVALID_URL'
    | 'DATASOURCE_ALREADY_MANAGED'
    | 'FOLDER_NAME_CONFLICT'
    | 'DASHBOARD_ALREADY_MANAGED'
    | 'LIBRARY_ELEMENT_NAME_CONFLICT'
    | 'UNSUPPORTED_DATA_TYPE'
    | 'RESOURCE_CONFLICT'
    | 'UNEXPECTED_STATUS_CODE'
    | 'INTERNAL_SERVICE_ERROR'
    | 'GENERIC_ERROR'
  message?: string
  name?: string
  parentName?: string
  refId: string
  status: 'OK' | 'WARNING' | 'ERROR' | 'PENDING' | 'UNKNOWN'
  type:
    | 'DASHBOARD'
    | 'DATASOURCE'
    | 'FOLDER'
    | 'LIBRARY_ELEMENT'
    | 'ALERT_RULE'
    | 'ALERT_RULE_GROUP'
    | 'CONTACT_POINT'
    | 'NOTIFICATION_POLICY'
    | 'NOTIFICATION_TEMPLATE'
    | 'MUTE_TIMING'
    | 'PLUGIN'
}
type SnapshotResourceStats = {
  statuses?: { [key: string]: bigint }
  total?: bigint
  types?: { [key: string]: bigint }
}
type GetSnapshotResponseDTO = {
  created?: string
  finished?: string
  results?: MigrateDataResponseItemDTO[]
  sessionUid?: string
  stats?: SnapshotResourceStats
  status?:
    | 'INITIALIZING'
    | 'CREATING'
    | 'PENDING_UPLOAD'
    | 'UPLOADING'
    | 'PENDING_PROCESSING'
    | 'PROCESSING'
    | 'FINISHED'
    | 'CANCELED'
    | 'ERROR'
    | 'UNKNOWN'
  uid?: string
}
type SnapshotDTO = {
  created?: string
  finished?: string
  sessionUid?: string
  status?:
    | 'INITIALIZING'
    | 'CREATING'
    | 'PENDING_UPLOAD'
    | 'UPLOADING'
    | 'PENDING_PROCESSING'
    | 'PROCESSING'
    | 'FINISHED'
    | 'CANCELED'
    | 'ERROR'
    | 'UNKNOWN'
  uid?: string
}
type SnapshotListResponseDTO = { snapshots?: SnapshotDTO[] }
type ResourceDependencyDTO = {
  dependencies?: (
    | 'DASHBOARD'
    | 'DATASOURCE'
    | 'FOLDER'
    | 'LIBRARY_ELEMENT'
    | 'ALERT_RULE'
    | 'ALERT_RULE_GROUP'
    | 'CONTACT_POINT'
    | 'NOTIFICATION_POLICY'
    | 'NOTIFICATION_TEMPLATE'
    | 'MUTE_TIMING'
    | 'PLUGIN'
  )[]
  resourceType?:
    | 'DASHBOARD'
    | 'DATASOURCE'
    | 'FOLDER'
    | 'LIBRARY_ELEMENT'
    | 'ALERT_RULE'
    | 'ALERT_RULE_GROUP'
    | 'CONTACT_POINT'
    | 'NOTIFICATION_POLICY'
    | 'NOTIFICATION_TEMPLATE'
    | 'MUTE_TIMING'
    | 'PLUGIN'
}
type ResourceDependenciesResponseDTO = { resourceDependencies?: ResourceDependencyDTO[] }
type GetAccessTokenResponseDTO = {
  createdAt?: string
  displayName?: string
  expiresAt?: string
  firstUsedAt?: string
  id?: string
  lastUsedAt?: string
}
type CreateAccessTokenResponseDTO = { token?: string }
type ConvertPrometheusResponse = { error?: string; errorType?: string; status?: string }
type PublicError = {
  extra?: { [key: string]: any }
  message?: string
  messageId?: string
  statusCode?: bigint
}
type ForbiddenError = { body?: PublicError }
type DashboardSnapshotDTO = {
  created?: string
  expires?: string
  external?: boolean
  externalUrl?: string
  key?: string
  name?: string
  updated?: string
}
type SaveDashboardCommand = {
  UpdatedAt?: string
  dashboard?: Json
  folderId?: bigint
  folderUid?: string
  isFolder?: boolean
  message?: string
  overwrite?: boolean
  userId?: bigint
}
type AnnotationActions = { canAdd?: boolean; canDelete?: boolean; canEdit?: boolean }
type AnnotationPermission = { dashboard?: AnnotationActions }
type DashboardMeta = {
  annotationsPermissions?: AnnotationPermission
  apiVersion?: string
  canAdmin?: boolean
  canDelete?: boolean
  canEdit?: boolean
  canSave?: boolean
  canStar?: boolean
  created?: string
  createdBy?: string
  expires?: string
  folderId?: bigint
  folderTitle?: string
  folderUid?: string
  folderUrl?: string
  hasAcl?: boolean
  isFolder?: boolean
  isSnapshot?: boolean
  provisioned?: boolean
  provisionedExternalId?: string
  publicDashboardEnabled?: boolean
  slug?: string
  type?: string
  updated?: string
  updatedBy?: string
  url?: string
  version?: bigint
}
type GetHomeDashboardResponse = { dashboard?: Json; meta?: DashboardMeta } & {
  redirectUri?: string
}
type ImportDashboardInput = { name?: string; pluginId?: string; type?: string; value?: string }
type ImportDashboardRequest = {
  dashboard?: Json
  folderId?: bigint
  folderUid?: string
  inputs?: ImportDashboardInput[]
  overwrite?: boolean
  path?: string
  pluginId?: string
}
type ImportDashboardResponse = {
  dashboardId?: bigint
  description?: string
  folderId?: bigint
  folderUid?: string
  imported?: boolean
  importedRevision?: bigint
  importedUri?: string
  importedUrl?: string
  path?: string
  pluginId?: string
  removed?: boolean
  revision?: bigint
  slug?: string
  title?: string
  uid?: string
}
type PublicDashboardListResponse = {
  accessToken?: string
  dashboardUid?: string
  isEnabled?: boolean
  slug?: string
  title?: string
  uid?: string
}
type PublicDashboardListResponseWithPagination = {
  page?: bigint
  perPage?: bigint
  publicDashboards?: PublicDashboardListResponse[]
  totalCount?: bigint
}
type PublicError2 = {
  extra?: { [key: string]: any }
  message?: string
  messageId: string
  statusCode: bigint
}
type DashboardTagCloudItem = { count?: bigint; term?: string }
type EmailDTO = { recipient?: string; uid?: string }
type ShareType = string
type PublicDashboard = {
  accessToken?: string
  annotationsEnabled?: boolean
  createdAt?: string
  createdBy?: bigint
  dashboardUid?: string
  isEnabled?: boolean
  recipients?: EmailDTO[]
  share?: ShareType
  timeSelectionEnabled?: boolean
  uid?: string
  updatedAt?: string
  updatedBy?: bigint
}
type PublicDashboardDTO = {
  accessToken?: string
  annotationsEnabled?: boolean
  isEnabled?: boolean
  share?: ShareType
  timeSelectionEnabled?: boolean
  uid?: string
}
type DashboardFullWithMeta = { dashboard?: Json; meta?: DashboardMeta }
type DashboardaccessPermissionType = bigint
type DashboardACLInfoDTO = {
  created?: string
  dashboardId?: bigint
  folderId?: bigint
  folderUid?: string
  inherited?: boolean
  isFolder?: boolean
  permission?: DashboardaccessPermissionType
  permissionName?: string
  role?: 'None' | 'Viewer' | 'Editor' | 'Admin'
  slug?: string
  team?: string
  teamAvatarUrl?: string
  teamEmail?: string
  teamId?: bigint
  teamUid?: string
  title?: string
  uid?: string
  updated?: string
  url?: string
  userAvatarUrl?: string
  userEmail?: string
  userId?: bigint
  userLogin?: string
  userUid?: string
}
type DashboardACLUpdateItem = {
  permission?: DashboardaccessPermissionType
  role?: 'None' | 'Viewer' | 'Editor' | 'Admin'
  teamId?: bigint
  userId?: bigint
}
type UpdateDashboardACLCommand = { items?: DashboardACLUpdateItem[] }
type RestoreDashboardVersionCommand = { version?: bigint }
type DashboardVersionMeta = {
  created?: string
  createdBy?: string
  dashboardId?: bigint
  data?: Json
  id?: bigint
  message?: string
  parentVersion?: bigint
  restoredFrom?: bigint
  uid?: string
  version?: bigint
}
type DashboardVersionResponseMeta = { continueToken?: string; versions?: DashboardVersionMeta[] }
type SharedVariableScope = string
type SharedVariablePromoteRequest = {
  clusterId?: string
  dashboardUIDs?: string[]
  folderUID?: string
  scope?: SharedVariableScope
}
type SharedVariableDashboardPromoteResult = {
  dashboardUID?: string
  error?: string
  skipReason?: string
  status?: string
}
type SharedVariablePromoteResult = {
  clusterId?: string
  folderUID?: string
  remaining?: bigint
  results?: SharedVariableDashboardPromoteResult[]
  scope?: SharedVariableScope
  variableAction?: string
  variableName?: string
}
type SharedVariableCluster = {
  conflictReason?: string
  count?: bigint
  fingerprint?: string
  folderUID?: string
  id?: string
  kind?: string
  name?: string
  nameConflict?: boolean
  noWritableDashboards?: boolean
  promoted?: boolean
  scope?: string
  spec?: any
}
type SharedVariableClusters = {
  clusters?: SharedVariableCluster[]
  dashboards?: bigint
  error?: string
  progress?: bigint
  scannedAt?: string
  startedAt?: string
  status?: string
  totalClusters?: bigint
  truncated?: boolean
}
type SharedVariableOccurrence = {
  dashboardUID?: string
  folderUID?: string
  markedReadOnly?: boolean
  skipReason?: string
  storedVersion?: string
  title?: string
  writable?: boolean
}
type SharedVariableOccurrences = { id?: string; occurrences?: SharedVariableOccurrence[] }
type SharedVariableRescanResult = { status?: string }
type DsAccess = string
type DataSourceListItemDTO = {
  access?: DsAccess
  basicAuth?: boolean
  database?: string
  id?: bigint
  isDefault?: boolean
  jsonData?: Json
  name?: string
  orgId?: bigint
  readOnly?: boolean
  type?: string
  typeLogoUrl?: string
  typeName?: string
  uid?: string
  url?: string
  user?: string
}
type DataSourceList = DataSourceListItemDTO[]
type AddDataSourceCommand = {
  access?: DsAccess
  basicAuth?: boolean
  basicAuthUser?: string
  database?: string
  isDefault?: boolean
  jsonData?: Json
  name?: string
  secureJsonData?: { [key: string]: string }
  type?: string
  uid?: string
  url?: string
  user?: string
  withCredentials?: boolean
}
type Metadata = { [key: string]: boolean }
type DataSource = {
  access?: DsAccess
  accessControl?: Metadata
  basicAuth?: boolean
  basicAuthUser?: string
  database?: string
  id?: bigint
  isDefault?: boolean
  jsonData?: Json
  name?: string
  orgId?: bigint
  readOnly?: boolean
  secureJsonFields?: { [key: string]: boolean }
  type?: string
  typeLogoUrl?: string
  uid?: string
  url?: string
  user?: string
  version?: bigint
  withCredentials?: boolean
}
type Transformation = {
  expression?: string
  field?: string
  mapValue?: string
  type?: 'regex' | 'logfmt'
}
type Transformations = Transformation[]
type CorrelationType = string
type CorrelationConfig = {
  field: string
  target: { [key: string]: any }
  transformations?: Transformations
  type?: CorrelationType
}
type Correlation = {
  config?: CorrelationConfig
  description?: string
  label?: string
  orgId?: bigint
  provisioned?: boolean
  sourceUID?: string
  targetUID?: string
  type?: CorrelationType
  uid?: string
}
type CreateCorrelationCommand = {
  config?: CorrelationConfig
  description?: string
  label?: string
  provisioned?: boolean
  targetUID?: string
  type?: CorrelationType
}
type CreateCorrelationResponseBody = { message?: string; result?: Correlation }
type CorrelationConfigUpdateDTO = {
  field?: string
  target?: { [key: string]: any }
  transformations?: Transformation[]
}
type UpdateCorrelationCommand = {
  config?: CorrelationConfigUpdateDTO
  description?: string
  label?: string
  type?: CorrelationType
}
type UpdateCorrelationResponseBody = { message?: string; result?: Correlation }
type UpdateDataSourceCommand = {
  access?: DsAccess
  basicAuth?: boolean
  basicAuthUser?: string
  database?: string
  isDefault?: boolean
  jsonData?: Json
  name?: string
  secureJsonData?: { [key: string]: string }
  type?: string
  uid?: string
  url?: string
  user?: string
  version?: bigint
  withCredentials?: boolean
}
type DeleteCorrelationResponseBody = { message?: string }
type TeamLBACRule = { rules?: string[]; teamId?: string; teamUid?: string }
type TeamLBACRules = { rules?: TeamLBACRule[] }
type UpdateTeamLBACCommand = { rules?: TeamLBACRule[] }
type CacheConfigResponse = {
  created?: string
  dataSourceID?: bigint
  dataSourceUID?: string
  defaultTTLMs?: bigint
  enabled?: boolean
  message?: string
  ttlQueriesMs?: bigint
  ttlResourcesMs?: bigint
  updated?: string
  useDefaultTTL?: boolean
}
type CacheConfigSetter = {
  dataSourceID?: bigint
  dataSourceUID?: string
  enabled?: boolean
  ttlQueriesMs?: bigint
  ttlResourcesMs?: bigint
  useDefaultTTL?: boolean
}
type MetricRequest = { debug?: boolean; from: string; queries: Json[]; to: string }
type Source = string
type ExplorePanelsState = any
type TimeRange = { from?: string; to?: string }
type SupportedTransformationTypes = string
type LinkTransformationConfig = {
  expression?: string
  field?: string
  mapValue?: string
  type?: SupportedTransformationTypes
}
type InternalDataLink = {
  datasourceName?: string
  datasourceUid?: string
  panelsState?: ExplorePanelsState
  query?: any
  timeRange?: TimeRange
  transformations?: LinkTransformationConfig[]
}
type DataLink = { internal?: InternalDataLink; targetBlank?: boolean; title?: string; url?: string }
type ValueMapping = { [key: string]: unknown }
type ValueMappings = ValueMapping[]
type ConfFloat64 = number
type ThresholdsMode = string
type Threshold = { color?: string; state?: string; value?: ConfFloat64 }
type ThresholdsConfig = { mode?: ThresholdsMode; steps?: Threshold[] }
type EnumFieldConfig = {
  color?: string[]
  description?: string[]
  icon?: string[]
  text?: string[]
}
type FieldTypeConfig = { enum?: EnumFieldConfig }
type FieldConfig = {
  color?: { [key: string]: any }
  custom?: { [key: string]: any }
  decimals?: number
  description?: string
  displayName?: string
  displayNameFromDS?: string
  filterable?: boolean
  interval?: number
  links?: DataLink[]
  mappings?: ValueMappings
  max?: ConfFloat64
  min?: ConfFloat64
  noValue?: string
  path?: string
  thresholds?: ThresholdsConfig
  type?: FieldTypeConfig
  unit?: string
  writeable?: boolean
}
type FrameLabels = { [key: string]: string }
type Field = { config?: FieldConfig; labels?: FrameLabels; name?: string }
type FrameContinuation = { fields?: bigint[]; fillValue?: number; frameId?: string }
type DataTopic = string
type InspectType = bigint
type NoticeSeverity = bigint
type Notice = { inspect?: InspectType; link?: string; severity?: NoticeSeverity; text?: string }
type VisType = string
type QueryStat = {
  color?: { [key: string]: any }
  custom?: { [key: string]: any }
  decimals?: number
  description?: string
  displayName?: string
  displayNameFromDS?: string
  filterable?: boolean
  interval?: number
  links?: DataLink[]
  mappings?: ValueMappings
  max?: ConfFloat64
  min?: ConfFloat64
  noValue?: string
  path?: string
  thresholds?: ThresholdsConfig
  type?: FieldTypeConfig
  unit?: string
  value?: number
  writeable?: boolean
}
type FrameType = string
type FrameTypeVersion = bigint[]
type FrameMeta = {
  channel?: string
  continues?: FrameContinuation
  custom?: any
  dataTopic?: DataTopic
  executedQueryString?: string
  notices?: Notice[]
  path?: string
  pathSeparator?: string
  preferredVisualisationPluginId?: string
  preferredVisualisationType?: VisType
  stats?: QueryStat[]
  type?: FrameType
  typeVersion?: FrameTypeVersion
  uniqueRowIdFields?: bigint[]
}
type Frame = { Fields?: Field[]; Meta?: FrameMeta; Name?: string; RefID?: string }
type Frames = Frame[]
type Status = bigint
type DataResponse = { Error?: string; ErrorSource?: Source; Frames?: Frames; Status?: Status }
type Responses = { [key: string]: DataResponse }
type QueryDataResponse = { results?: Responses }
type ManagerKind = string
type FolderSearchHit = {
  id?: bigint
  managedBy?: ManagerKind
  parentUid?: string
  title?: string
  uid?: string
}
type CreateFolderCommand = {
  description?: string
  parentUid?: string
  title?: string
  uid?: string
}
type Folder = {
  accessControl?: Metadata
  canAdmin?: boolean
  canDelete?: boolean
  canEdit?: boolean
  canSave?: boolean
  created?: string
  createdBy?: string
  hasAcl?: boolean
  id?: bigint
  managedBy?: ManagerKind
  orgId?: bigint
  parentUid?: string
  parents?: Folder[]
  title?: string
  uid?: string
  updated?: string
  updatedBy?: string
  url?: string
  version?: bigint
}
type UpdateFolderCommand = {
  description?: string
  overwrite?: boolean
  title?: string
  version?: bigint
}
type DescendantCounts = { [key: string]: bigint }
type MoveFolderCommand = { parentUid?: string }
type HealthResponse = {
  apiserver?: string
  commit?: string
  database?: string
  enterpriseCommit?: string
  version?: string
}
type LibraryElementDTOMetaUser = { avatarUrl?: string; id?: bigint; name?: string }
type LibraryElementDTOMeta = {
  connectedDashboards?: bigint
  created?: string
  createdBy?: LibraryElementDTOMetaUser
  folderName?: string
  folderUid?: string
  updated?: string
  updatedBy?: LibraryElementDTOMetaUser
}
type LibraryElementDTO = {
  description?: string
  folderId?: bigint
  folderUid?: string
  id?: bigint
  kind?: bigint
  meta?: LibraryElementDTOMeta
  model?: any
  name?: string
  orgId?: bigint
  schemaVersion?: bigint
  type?: string
  uid?: string
  version?: bigint
}
type LibraryElementSearchResult = {
  elements?: LibraryElementDTO[]
  page?: bigint
  perPage?: bigint
  totalCount?: bigint
}
type LibraryElementSearchResponse = { result?: LibraryElementSearchResult }
type CreateLibraryElementCommand = {
  folderId?: bigint
  folderUid?: string
  kind?: 1n
  model?: { [key: string]: unknown }
  name?: string
  uid?: string
}
type LibraryElementResponse = { result?: LibraryElementDTO }
type LibraryElementArrayResponse = { result?: LibraryElementDTO[] }
type PatchLibraryElementCommand = {
  folderId?: bigint
  folderUid?: string
  kind?: 1n
  model?: any
  name?: string
  uid?: string
  version?: bigint
}
type LibraryElementConnectionDTO = {
  connectionId?: bigint
  connectionUid?: string
  created?: string
  createdBy?: LibraryElementDTOMetaUser
  elementId?: bigint
  id?: bigint
  kind?: bigint
}
type LibraryElementConnectionsResponse = { result?: LibraryElementConnectionDTO[] }
type ActiveUserStats = {
  active_admins_and_editors?: bigint
  active_anonymous_devices?: bigint
  active_users?: bigint
  active_viewers?: bigint
}
type DeleteTokenCommand = { instance?: string }
type TokenStatus = bigint
type Token = {
  account?: string
  anonymousRatio?: bigint
  company?: string
  details_url?: string
  exp?: bigint
  iat?: bigint
  included_users?: bigint
  iss?: string
  jti?: string
  lexp?: bigint
  lic_exp_warn_days?: bigint
  lid?: string
  limit_by?: string
  max_concurrent_user_sessions?: bigint
  nbf?: bigint
  prod?: string[]
  slug?: string
  status?: TokenStatus
  sub?: string
  tok_exp_warn_days?: bigint
  trial?: boolean
  trial_exp?: bigint
  update_days?: bigint
  usage_billing?: boolean
}
type Address = {
  address1?: string
  address2?: string
  city?: string
  country?: string
  state?: string
  zipCode?: string
}
type OrgDetailsDTO = { address?: Address; id?: bigint; name?: string }
type UpdateOrgForm = { name?: string }
type UpdateOrgAddressForm = {
  address1?: string
  address2?: string
  city?: string
  country?: string
  state?: string
  zipcode?: string
}
type TempUserStatus = string
type TempUserDTO = {
  code?: string
  createdOn?: string
  email?: string
  emailSent?: boolean
  emailSentOn?: string
  id?: bigint
  invitedByEmail?: string
  invitedByLogin?: string
  invitedByName?: string
  name?: string
  orgId?: bigint
  role?: 'None' | 'Viewer' | 'Editor' | 'Admin'
  status?: TempUserStatus
  url?: string
}
type AddInviteForm = {
  loginOrEmail?: string
  name?: string
  role?: 'None' | 'Viewer' | 'Editor' | 'Admin'
  sendEmail?: boolean
}
type PreferencesNavbarPreference = { bookmarkUrls?: string[] }
type PreferencesQueryHistoryPreference = { homeTab?: string }
type PreferencesSpec = {
  homeDashboardUID?: string
  homeURL?: string
  language?: string
  navbar?: PreferencesNavbarPreference
  queryHistory?: PreferencesQueryHistoryPreference
  theme?: string
  timezone?: string
  weekStart?: string
}
type NavbarPreference = { bookmarkUrls?: string[] }
type QueryHistoryPreference = { homeTab?: string }
type PatchPrefsCmd = {
  homeDashboardId?: bigint
  homeDashboardUID?: string
  language?: string
  navbar?: NavbarPreference
  queryHistory?: QueryHistoryPreference
  theme?: 'light' | 'dark'
  timezone?: string
  weekStart?: string
}
type UpdatePrefsCmd = {
  homeDashboardId?: bigint
  homeDashboardUID?: string
  language?: string
  navbar?: NavbarPreference
  queryHistory?: QueryHistoryPreference
  theme?: 'light' | 'dark' | 'system'
  timezone?: string
  weekStart?: string
}
type OrgUserDTO = {
  accessControl?: { [key: string]: boolean }
  authLabels?: string[]
  avatarUrl?: string
  created?: string
  email?: string
  isDisabled?: boolean
  isExternallySynced?: boolean
  isProvisioned?: boolean
  lastSeenAt?: string
  lastSeenAtAge?: string
  login?: string
  name?: string
  orgId?: bigint
  role?: string
  uid?: string
  userId?: bigint
}
type AddOrgUserCommand = { loginOrEmail?: string; role?: 'None' | 'Viewer' | 'Editor' | 'Admin' }
type UserLookupDTO = { avatarUrl?: string; login?: string; uid?: string; userId?: bigint }
type UpdateOrgUserCommand = { role?: 'None' | 'Viewer' | 'Editor' | 'Admin' }
type OrgDTO = { id?: bigint; name?: string }
type CreateOrgCommand = { name?: string }
type SearchOrgUsersQueryResult = {
  orgUsers?: OrgUserDTO[]
  page?: bigint
  perPage?: bigint
  totalCount?: bigint
}
type Playlist = { id?: bigint; interval?: string; name?: string; uid?: string }
type Playlists = Playlist[]
type PlaylistItem = {
  Id?: bigint
  PlaylistId?: bigint
  order?: bigint
  title?: string
  type?: string
  value?: string
}
type CreatePlaylistCommand = { interval?: string; items?: PlaylistItem[]; name?: string }
type PlaylistItemDTO = { title?: string; type?: string; value?: string }
type PlaylistDTO = { interval?: string; items?: PlaylistItemDTO[]; name?: string; uid?: string }
type UpdatePlaylistCommand = {
  interval?: string
  items?: PlaylistItem[]
  name?: string
  uid?: string
}
type DataSourceRef = { type?: string; uid?: string }
type AnnotationPanelFilter = { exclude?: boolean; ids?: number[] }
type AnnotationTarget = { limit?: bigint; matchAny?: boolean; tags?: string[]; type?: string }
type AnnotationQuery = {
  builtIn?: number
  datasource?: DataSourceRef
  enable?: boolean
  filter?: AnnotationPanelFilter
  hide?: boolean
  iconColor?: string
  name?: string
  placement?: string
  target?: AnnotationTarget
  type?: string
}
type AnnotationEvent = {
  color?: string
  dashboardId?: bigint
  dashboardUID?: string
  id?: bigint
  isRegion?: boolean
  panelId?: bigint
  source?: AnnotationQuery
  tags?: string[]
  text?: string
  time?: bigint
  timeEnd?: bigint
}
type QueryHistoryDTO = {
  comment?: string
  createdAt?: bigint
  createdBy?: bigint
  datasourceUid?: string
  queries?: Json
  starred?: boolean
  uid?: string
}
type QueryHistorySearchResult = {
  page?: bigint
  perPage?: bigint
  queryHistory?: QueryHistoryDTO[]
  totalCount?: bigint
}
type QueryHistorySearchResponse = { result?: QueryHistorySearchResult }
type CreateQueryInQueryHistoryCommand = { datasourceUid?: string; queries: Json }
type QueryHistoryResponse = { result?: QueryHistoryDTO }
type QueryHistoryDeleteQueryResponse = { id?: bigint; message?: string }
type PatchQueryCommentInQueryHistoryCommand = { comment?: string }
type RecordingRuleJSON = {
  active?: boolean
  count?: boolean
  description?: string
  dest_data_source_uid?: string
  id?: string
  interval?: bigint
  name?: string
  prom_name?: string
  queries?: { [key: string]: any }[]
  range?: bigint
  target_ref_id?: string
}
type PrometheusRemoteWriteTargetJSON = {
  data_source_uid?: string
  id?: string
  remote_write_path?: string
}
type ReportDashboardID = { id?: bigint; name?: string; uid?: string }
type ReportTimeRange = { from?: string; to?: string }
type ReportDashboard = {
  dashboard?: ReportDashboardID
  reportVariables?: any
  timeRange?: ReportTimeRange
}
type Type = string
type ReportOptions = {
  csvEncoding?: string
  layout?: string
  orientation?: string
  pdfCombineOneFile?: boolean
  pdfShowTemplateVariables?: boolean
  timeRange?: ReportTimeRange
}
type ReportSchedule = {
  dayOfMonth?: string
  endDate?: string
  frequency?: string
  intervalAmount?: bigint
  intervalFrequency?: string
  startDate?: string
  timeZone?: string
  workdaysOnly?: boolean
}
type State = string
type ReportURLItem = { title?: string; url?: string }
type Report = {
  created?: string
  dashboards?: ReportDashboard[]
  enableCsv?: boolean
  enableDashboardUrl?: boolean
  formats?: Type[]
  id?: bigint
  message?: string
  name?: string
  options?: ReportOptions
  orgId?: bigint
  recipients?: string
  replyTo?: string
  scaleFactor?: bigint
  schedule?: ReportSchedule
  state?: State
  subject?: string
  uid?: string
  updated?: string
  urls?: ReportURLItem[]
  userId?: bigint
}
type CreateOrUpdateReport = {
  dashboards?: ReportDashboard[]
  enableCsv?: boolean
  enableDashboardUrl?: boolean
  formats?: Type[]
  message?: string
  name?: string
  options?: ReportOptions
  recipients?: string
  replyTo?: string
  scaleFactor?: bigint
  schedule?: ReportSchedule
  state?: State
  subject?: string
  urls?: ReportURLItem[]
}
type ReportEmail = { emails?: string; id?: string; uid?: string; useEmailsFromReport?: boolean }
type ReportBrandingOptions = {
  emailFooterLink?: string
  emailFooterMode?: string
  emailFooterText?: string
  emailLogoUrl?: string
  reportLogoUrl?: string
}
type FooterItem = {
  color?: string
  fontSize?: string
  fontStyle?: string
  fontWeight?: string
  type?: string
  value?: string
}
type ReportSettings = {
  branding?: ReportBrandingOptions
  embeddedImageTheme?: string
  footerFontFamily?: string
  footerItems?: FooterItem[]
  id?: bigint
  orgId?: bigint
  pdfDashboardTitleEnabled?: boolean
  pdfHeaderEnabled?: boolean
  pdfTheme?: string
  pdfTimeRangeEnabled?: boolean
  userId?: bigint
}
type HitType = string
type Hit = {
  description?: string
  folderId?: bigint
  folderTitle?: string
  folderUid?: string
  folderUrl?: string
  id?: bigint
  isDeleted?: boolean
  isStarred?: boolean
  orgId?: bigint
  permanentlyDeleteDate?: string
  slug?: string
  sortMeta?: bigint
  sortMetaName?: string
  tags?: string[]
  title?: string
  type?: HitType
  uid?: string
  uri?: string
  url?: string
}
type HitList = Hit[]
type CreateServiceAccountForm = {
  isDisabled?: boolean
  name?: string
  role?: 'None' | 'Viewer' | 'Editor' | 'Admin'
}
type ServiceAccountDTO = {
  accessControl?: { [key: string]: boolean }
  avatarUrl?: string
  id?: bigint
  isDisabled?: boolean
  isExternal?: boolean
  login?: string
  name?: string
  orgId?: bigint
  role?: string
  tokens?: bigint
  uid?: string
}
type SearchOrgServiceAccountsResult = {
  page?: bigint
  perPage?: bigint
  serviceAccounts?: ServiceAccountDTO[]
  totalCount?: bigint
}
type UpdateServiceAccountForm = {
  isDisabled?: boolean
  name?: string
  role?: 'None' | 'Viewer' | 'Editor' | 'Admin'
  serviceAccountId?: bigint
}
type ServiceAccountProfileDTO = {
  accessControl?: { [key: string]: boolean }
  avatarUrl?: string
  createdAt?: string
  id?: bigint
  isDisabled?: boolean
  isExternal?: boolean
  login?: string
  name?: string
  orgId?: bigint
  requiredBy?: string
  role?: string
  teams?: string[]
  tokens?: bigint
  uid?: string
  updatedAt?: string
}
type TokenDTO = {
  created?: string
  expiration?: string
  hasExpired?: boolean
  id?: bigint
  isRevoked?: boolean
  lastUsedAt?: string
  name?: string
  secondsUntilExpiration?: number
}
type AddServiceAccountTokenCommand = { name?: string; secondsToLive?: bigint }
type NewApiKeyResult = { id?: bigint; key?: string; name?: string }
type IPMask = number[]
type IPNet = { IP?: string; Mask?: IPMask }
type ExtKeyUsage = bigint
type ObjectIdentifier = bigint[]
type Extension = { Critical?: boolean; Id?: ObjectIdentifier; Value?: number[] }
type AttributeTypeAndValue = { Type?: ObjectIdentifier; Value?: any }
type Name = {
  CommonName?: string
  Country?: string[]
  ExtraNames?: AttributeTypeAndValue[]
  Locality?: string[]
  Names?: AttributeTypeAndValue[]
  Organization?: string[]
  OrganizationalUnit?: string[]
  PostalCode?: string[]
  Province?: string[]
  SerialNumber?: string
  StreetAddress?: string[]
}
type KeyUsage = bigint
type PolicyMapping = { IssuerDomainPolicy?: string; SubjectDomainPolicy?: string }
type PublicKeyAlgorithm = bigint
type SignatureAlgorithm = bigint
type URL = string
type Certificate = {
  AuthorityKeyId?: number[]
  BasicConstraintsValid?: boolean
  CRLDistributionPoints?: string[]
  DNSNames?: string[]
  EmailAddresses?: string[]
  ExcludedDNSDomains?: string[]
  ExcludedEmailAddresses?: string[]
  ExcludedIPRanges?: IPNet[]
  ExcludedURIDomains?: string[]
  ExtKeyUsage?: ExtKeyUsage[]
  Extensions?: Extension[]
  ExtraExtensions?: Extension[]
  IPAddresses?: string[]
  InhibitAnyPolicy?: bigint
  InhibitAnyPolicyZero?: boolean
  InhibitPolicyMapping?: bigint
  InhibitPolicyMappingZero?: boolean
  IsCA?: boolean
  Issuer?: Name
  IssuingCertificateURL?: string[]
  KeyUsage?: KeyUsage
  MaxPathLen?: bigint
  MaxPathLenZero?: boolean
  NotAfter?: string
  NotBefore?: string
  OCSPServer?: string[]
  PermittedDNSDomains?: string[]
  PermittedDNSDomainsCritical?: boolean
  PermittedEmailAddresses?: string[]
  PermittedIPRanges?: IPNet[]
  PermittedURIDomains?: string[]
  Policies?: string[]
  PolicyIdentifiers?: ObjectIdentifier[]
  PolicyMappings?: PolicyMapping[]
  PublicKey?: any
  PublicKeyAlgorithm?: PublicKeyAlgorithm
  Raw?: number[]
  RawIssuer?: number[]
  RawSignatureAlgorithm?: number[]
  RawSubject?: number[]
  RawSubjectPublicKeyInfo?: number[]
  RawTBSCertificate?: number[]
  RequireExplicitPolicy?: bigint
  RequireExplicitPolicyZero?: boolean
  SerialNumber?: number
  Signature?: number[]
  SignatureAlgorithm?: SignatureAlgorithm
  Subject?: Name
  SubjectKeyId?: number[]
  URIs?: URL[]
  UnhandledCriticalExtensions?: ObjectIdentifier[]
  UnknownExtKeyUsage?: ObjectIdentifier[]
  Version?: bigint
}
type JSONWebKey = {
  Algorithm?: string
  CertificateThumbprintSHA1?: number[]
  CertificateThumbprintSHA256?: number[]
  Certificates?: Certificate[]
  CertificatesURL?: URL
  Key?: any
  KeyID?: string
  Use?: string
}
type Unstructured = { Object?: { [key: string]: any } }
type CreateDashboardSnapshotCommand = {
  apiVersion?: string
  dashboard: Unstructured
  deleteKey?: string
  expires?: bigint
  external?: boolean
  key?: string
  kind?: string
  name?: string
}
type CreateTeamCommand = { email?: string; name: string }
type TeamPermissionType = bigint
type TeamDTO = {
  accessControl?: { [key: string]: boolean }
  avatarUrl?: string
  email?: string
  externalUID?: string
  id: bigint
  isProvisioned: boolean
  memberCount: bigint
  name: string
  orgId: bigint
  permission?: TeamPermissionType
  uid: string
}
type SearchTeamQueryResult = {
  page?: bigint
  perPage?: bigint
  teams?: TeamDTO[]
  totalCount?: bigint
}
type TeamGroupDTO = {
  groupId?: string
  orgId?: bigint
  teamId?: bigint
  teamUid?: string
  uid?: string
}
type TeamGroupMapping = { groupId?: string }
type SearchTeamGroupsQueryResult = {
  page?: bigint
  perPage?: bigint
  teamGroups?: TeamGroupDTO[]
  totalCount?: bigint
}
type UpdateTeamCommand = { email?: string; name?: string }
type TeamMemberDTO = {
  auth_module?: string
  avatarUrl?: string
  email?: string
  labels?: string[]
  login?: string
  name?: string
  orgId?: bigint
  permission?: TeamPermissionType
  teamId?: bigint
  teamUID?: string
  uid?: string
  userId?: bigint
  userUID?: string
}
type AddTeamMemberCommand = { userId: bigint }
type SetTeamMembershipsCommand = { admins?: string[]; members?: string[] }
type UpdateTeamMemberCommand = { permission?: TeamPermissionType }
type UserProfileDTO = {
  accessControl?: { [key: string]: boolean }
  authLabels?: string[]
  avatarUrl?: string
  createdAt?: string
  email?: string
  id?: bigint
  isDisabled?: boolean
  isExternal?: boolean
  isExternallySynced?: boolean
  isGrafanaAdmin?: boolean
  isGrafanaAdminExternallySynced?: boolean
  isProvisioned?: boolean
  login?: string
  name?: string
  orgId?: bigint
  theme?: string
  uid?: string
  updatedAt?: string
}
type UpdateUserCommand = { email?: string; login?: string; name?: string; theme?: string }
type UserOrgDTO = { name?: string; orgId?: bigint; role?: 'None' | 'Viewer' | 'Editor' | 'Admin' }
type ChangeUserPasswordCommand = { newPassword?: Password; oldPassword?: Password }
type UserSearchHitDTO = {
  accessControl?: { [key: string]: boolean }
  authLabels?: string[]
  avatarUrl?: string
  created?: string
  email?: string
  id?: bigint
  isAdmin?: boolean
  isDisabled?: boolean
  isProvisioned?: boolean
  lastSeenAt?: string
  lastSeenAtAge?: string
  login?: string
  name?: string
  role?: string
  uid?: string
}
type SearchUserQueryResult = {
  page?: bigint
  perPage?: bigint
  totalCount?: bigint
  users?: UserSearchHitDTO[]
}
type RelativeTimeRange = { from?: Duration; to?: Duration }
type AlertQuery = {
  datasourceUid?: string
  model?: { [key: string]: unknown }
  queryType?: string
  refId?: string
  relativeTimeRange?: RelativeTimeRange
}
type AlertRuleNotificationSettings = {
  active_time_intervals?: string[]
  group_by?: string[]
  group_interval?: string
  group_wait?: string
  mute_time_intervals?: string[]
  policy?: string
  receiver: string
  repeat_interval?: string
}
type Provenance = string
type Record = { from: string; metric: string; target_datasource_uid?: string }
type ProvisionedAlertRule = {
  annotations?: { [key: string]: string }
  condition: string
  data: AlertQuery[]
  execErrState: 'OK' | 'Alerting' | 'Error'
  folderUID: string
  for: string
  id?: bigint
  isPaused?: boolean
  keep_firing_for?: string
  labels?: { [key: string]: string }
  missingSeriesEvalsToResolve?: bigint
  noDataState: 'Alerting' | 'NoData' | 'OK'
  notification_settings?: AlertRuleNotificationSettings
  orgID: bigint
  provenance?: Provenance
  record?: Record
  ruleGroup: string
  title: string
  uid?: string
  updated?: string
}
type ProvisionedAlertRules = ProvisionedAlertRule[]
type ValidationError = { message?: string }
type RawMessage = { [key: string]: unknown }
type ReceiverExport = {
  disableResolveMessage?: boolean
  settings?: RawMessage
  type?: string
  uid?: string
}
type ContactPointExport = { name?: string; orgId?: bigint; receivers?: ReceiverExport[] }
type RelativeTimeRangeExport = { from?: bigint; to?: bigint }
type AlertQueryExport = {
  datasourceUid?: string
  model?: { [key: string]: any }
  queryType?: string
  refId?: string
  relativeTimeRange?: RelativeTimeRangeExport
}
type AlertRuleNotificationSettingsExport = {
  active_time_intervals?: string[]
  group_by?: string[]
  group_interval?: string
  group_wait?: string
  mute_time_intervals?: string[]
  receiver?: string
  repeat_interval?: string
}
type AlertRuleRecordExport = { from?: string; metric?: string; targetDatasourceUid?: string }
type AlertRuleExport = {
  annotations?: { [key: string]: string }
  condition?: string
  dashboardUid?: string
  data?: AlertQueryExport[]
  execErrState?: 'OK' | 'Alerting' | 'Error'
  for?: Duration
  isPaused?: boolean
  keepFiringFor?: Duration
  labels?: { [key: string]: string }
  missing_series_evals_to_resolve?: bigint
  noDataState?: 'Alerting' | 'NoData' | 'OK'
  notification_settings?: AlertRuleNotificationSettingsExport
  panelId?: bigint
  record?: AlertRuleRecordExport
  title?: string
  uid?: string
}
type AlertRuleGroupExport = {
  folder?: string
  interval?: Duration
  name?: string
  orgId?: bigint
  rules?: AlertRuleExport[]
}
type TimeInterval = { name?: string; time_intervals?: TimeInterval[] }
type MuteTimeIntervalExport = { name?: string; orgId?: bigint; time_intervals?: TimeInterval[] }
type MatchRegexps = { [key: string]: string }
type MatchType = bigint
type Matcher = { Name?: string; Type?: MatchType; Value?: string }
type Matchers = Matcher[]
type ObjectMatcher = string[]
type ObjectMatchers = ObjectMatcher[]
type RouteExport = {
  active_time_intervals?: string[]
  continue?: boolean
  group_by?: string[]
  group_interval?: string
  group_wait?: string
  match?: { [key: string]: string }
  match_re?: MatchRegexps
  matchers?: Matchers
  mute_time_intervals?: string[]
  object_matchers?: ObjectMatchers
  receiver?: string
  repeat_interval?: string
  routes?: RouteExport[]
}
type NotificationPolicyExport = {
  active_time_intervals?: string[]
  continue?: boolean
  group_by?: string[]
  group_interval?: string
  group_wait?: string
  match?: { [key: string]: string }
  match_re?: MatchRegexps
  matchers?: Matchers
  mute_time_intervals?: string[]
  object_matchers?: ObjectMatchers
  orgId?: bigint
  receiver?: string
  repeat_interval?: string
  routes?: RouteExport[]
}
type AlertingFileExport = {
  apiVersion?: bigint
  contactPoints?: ContactPointExport[]
  groups?: AlertRuleGroupExport[]
  muteTimes?: MuteTimeIntervalExport[]
  policies?: NotificationPolicyExport[]
}
type EmbeddedContactPoint = {
  disableResolveMessage?: boolean
  name?: string
  provenance?: string
  settings: Json
  type:
    | 'alertmanager'
    | 'dingding'
    | 'discord'
    | 'email'
    | 'googlechat'
    | 'kafka'
    | 'line'
    | 'opsgenie'
    | 'pagerduty'
    | 'pushover'
    | 'sensugo'
    | 'slack'
    | 'teams'
    | 'telegram'
    | 'threema'
    | 'victorops'
    | 'webhook'
    | 'wecom'
  uid?: string
}
type ContactPoints = EmbeddedContactPoint[]
type PermissionDenied = { [key: string]: unknown }
type Ack = { [key: string]: unknown }
type NotFound = { [key: string]: unknown }
type AlertRuleGroup = {
  folderUid?: string
  interval?: bigint
  rules?: ProvisionedAlertRule[]
  title?: string
}
type MuteTimeInterval = { name?: string; time_intervals?: TimeInterval[] }
type MuteTimings = MuteTimeInterval[]
type Route = {
  active_time_intervals?: string[]
  continue?: boolean
  group_by?: string[]
  group_interval?: string
  group_wait?: string
  match?: { [key: string]: string }
  match_re?: MatchRegexps
  matchers?: Matchers
  mute_time_intervals?: string[]
  object_matchers?: ObjectMatchers
  provenance?: Provenance
  receiver?: string
  repeat_interval?: string
  routes?: Route[]
}
type NotificationTemplate = {
  name?: string
  provenance?: Provenance
  template?: string
  version?: string
}
type NotificationTemplates = NotificationTemplate[]
type NotificationTemplateContent = { template?: string; version?: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/access-control/roles': {
      $get:
        | {
            input: {
              query: { delegatable?: string; includeHidden?: string; targetOrgId?: unknown }
            }
            output: RoleDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { delegatable?: string; includeHidden?: string; targetOrgId?: unknown }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { delegatable?: string; includeHidden?: string; targetOrgId?: unknown }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | { input: { json: CreateRoleForm }; output: RoleDTO; outputFormat: 'json'; status: 201 }
        | {
            input: { json: CreateRoleForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateRoleForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateRoleForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/roles/:roleUID': {
      $delete:
        | {
            input: { param: { roleUID: string } } & { query: { force?: string; global?: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { roleUID: string } } & { query: { force?: string; global?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { roleUID: string } } & { query: { force?: string; global?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { roleUID: string } } & { query: { force?: string; global?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { roleUID: string } }
            output: RoleDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { roleUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { roleUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { roleUID: string } } & { json: UpdateRoleCommand }
            output: RoleDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { roleUID: string } } & { json: UpdateRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { roleUID: string } } & { json: UpdateRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { roleUID: string } } & { json: UpdateRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { roleUID: string } } & { json: UpdateRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/roles/:roleUID/assignments': {
      $get:
        | {
            input: { param: { roleUID: string } }
            output: RoleAssignmentsDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { roleUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { roleUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { roleUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { roleUID: string } } & { json: SetRoleAssignmentsCommand }
            output: RoleAssignmentsDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { roleUID: string } } & { json: SetRoleAssignmentsCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { roleUID: string } } & { json: SetRoleAssignmentsCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { roleUID: string } } & { json: SetRoleAssignmentsCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/status': {
      $get:
        | { input: {}; output: AccessControlStatus; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/access-control/teams/roles/search': {
      $post:
        | {
            input: { json: RolesSearchQuery }
            output: { [key: string]: RoleDTO[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RolesSearchQuery }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: RolesSearchQuery }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: RolesSearchQuery }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/teams/:teamId/roles': {
      $get:
        | {
            input: { param: { teamId: unknown } } & { query: { targetOrgId?: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamId: unknown } } & { query: { targetOrgId?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamId: unknown } } & { query: { targetOrgId?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamId: unknown } } & { query: { targetOrgId?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { teamId: unknown } } & { json: AddTeamRoleCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamId: unknown } } & { json: AddTeamRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamId: unknown } } & { json: AddTeamRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamId: unknown } } & { json: AddTeamRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamId: unknown } } & { json: AddTeamRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { teamId: unknown } } & { query: { targetOrgId?: unknown } } & {
              json: SetTeamRolesCommand
            }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamId: unknown } } & { query: { targetOrgId?: unknown } } & {
              json: SetTeamRolesCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamId: unknown } } & { query: { targetOrgId?: unknown } } & {
              json: SetTeamRolesCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamId: unknown } } & { query: { targetOrgId?: unknown } } & {
              json: SetTeamRolesCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamId: unknown } } & { query: { targetOrgId?: unknown } } & {
              json: SetTeamRolesCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/teams/:teamId/roles/:roleUID': {
      $delete:
        | {
            input: { param: { roleUID: string; teamId: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { roleUID: string; teamId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { roleUID: string; teamId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { roleUID: string; teamId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { roleUID: string; teamId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/users/roles/search': {
      $post:
        | {
            input: { json: RolesSearchQuery }
            output: { [key: string]: RoleDTO[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RolesSearchQuery }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: RolesSearchQuery }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: RolesSearchQuery }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/users/:userId/roles': {
      $get:
        | {
            input: { param: { userId: unknown } } & {
              query: { includeHidden?: string; targetOrgId?: unknown }
            }
            output: RoleDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: unknown } } & {
              query: { includeHidden?: string; targetOrgId?: unknown }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: unknown } } & {
              query: { includeHidden?: string; targetOrgId?: unknown }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: unknown } } & {
              query: { includeHidden?: string; targetOrgId?: unknown }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { userId: unknown } } & { json: AddUserRoleCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: unknown } } & { json: AddUserRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: unknown } } & { json: AddUserRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: unknown } } & { json: AddUserRoleCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { userId: unknown } } & { query: { targetOrgId?: unknown } } & {
              json: SetUserRolesCommand
            }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: unknown } } & { query: { targetOrgId?: unknown } } & {
              json: SetUserRolesCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: unknown } } & { query: { targetOrgId?: unknown } } & {
              json: SetUserRolesCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: unknown } } & { query: { targetOrgId?: unknown } } & {
              json: SetUserRolesCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: unknown } } & { query: { targetOrgId?: unknown } } & {
              json: SetUserRolesCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/users/:userId/roles/:roleUID': {
      $delete:
        | {
            input: { param: { roleUID: string; userId: unknown } } & { query: { global?: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { roleUID: string; userId: unknown } } & { query: { global?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { roleUID: string; userId: unknown } } & { query: { global?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { roleUID: string; userId: unknown } } & { query: { global?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { roleUID: string; userId: unknown } } & { query: { global?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/:resource/description': {
      $get:
        | {
            input: { param: { resource: string } }
            output: Description
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { resource: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { resource: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/:resource/:resourceID': {
      $get:
        | {
            input: { param: { resource: string; resourceID: string } }
            output: ResourcePermissionDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { resource: string; resourceID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { resource: string; resourceID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { resource: string; resourceID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { resource: string; resourceID: string } } & {
              json: SetPermissionsCommand
            }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { resource: string; resourceID: string } } & {
              json: SetPermissionsCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { resource: string; resourceID: string } } & {
              json: SetPermissionsCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { resource: string; resourceID: string } } & {
              json: SetPermissionsCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { resource: string; resourceID: string } } & {
              json: SetPermissionsCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/:resource/:resourceID/builtInRoles/:builtInRole': {
      $post:
        | {
            input: { param: { resource: string; resourceID: string; builtInRole: string } } & {
              json: SetPermissionCommand
            }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { resource: string; resourceID: string; builtInRole: string } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { resource: string; resourceID: string; builtInRole: string } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { resource: string; resourceID: string; builtInRole: string } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { resource: string; resourceID: string; builtInRole: string } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/:resource/:resourceID/teams/:teamID': {
      $post:
        | {
            input: { param: { resource: string; resourceID: string; teamID: unknown } } & {
              json: SetPermissionCommand
            }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { resource: string; resourceID: string; teamID: unknown } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { resource: string; resourceID: string; teamID: unknown } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { resource: string; resourceID: string; teamID: unknown } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { resource: string; resourceID: string; teamID: unknown } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/access-control/:resource/:resourceID/users/:userID': {
      $post:
        | {
            input: { param: { resource: string; resourceID: string; userID: unknown } } & {
              json: SetPermissionCommand
            }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { resource: string; resourceID: string; userID: unknown } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { resource: string; resourceID: string; userID: unknown } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { resource: string; resourceID: string; userID: unknown } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { resource: string; resourceID: string; userID: unknown } } & {
              json: SetPermissionCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/ldap-sync-status': {
      $get:
        | { input: {}; output: ActiveSyncStatusDTO; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/ldap/reload': {
      $post: { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 410 }
    }
  } & {
    '/admin/ldap/status': {
      $get:
        | { input: {}; output: SuccessResponseBody; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/ldap/sync/:user_id': {
      $post:
        | {
            input: { param: { user_id: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/ldap/:user_name': {
      $get:
        | {
            input: { param: { user_name: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/provisioning/access-control/reload': {
      $post:
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 202 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/admin/provisioning/dashboards/reload': {
      $post:
        | { input: {}; output: SuccessResponseBody; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/provisioning/datasources/reload': {
      $post:
        | { input: {}; output: SuccessResponseBody; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/provisioning/plugins/reload': {
      $post:
        | { input: {}; output: SuccessResponseBody; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/settings': {
      $get:
        | { input: {}; output: SettingsBag; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/admin/stats': {
      $get:
        | { input: {}; output: AdminStats; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/admin/users': {
      $post:
        | {
            input: { json: AdminCreateUserForm }
            output: AdminCreateUserResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AdminCreateUserForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AdminCreateUserForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AdminCreateUserForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: AdminCreateUserForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { json: AdminCreateUserForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/users/:user_id': {
      $delete:
        | {
            input: { param: { user_id: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/users/:user_id/auth-tokens': {
      $get:
        | {
            input: { param: { user_id: string } }
            output: UserToken[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/users/:user_id/disable': {
      $post:
        | {
            input: { param: { user_id: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/users/:user_id/enable': {
      $post:
        | {
            input: { param: { user_id: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/users/:user_id/logout': {
      $post:
        | {
            input: { param: { user_id: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/users/:user_id/password': {
      $put:
        | {
            input: { param: { user_id: string } } & { json: AdminUpdateUserPasswordForm }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & { json: AdminUpdateUserPasswordForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: string } } & { json: AdminUpdateUserPasswordForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } } & { json: AdminUpdateUserPasswordForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } } & { json: AdminUpdateUserPasswordForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/users/:user_id/permissions': {
      $put:
        | {
            input: { param: { user_id: string } } & { json: AdminUpdateUserPermissionsForm }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & { json: AdminUpdateUserPermissionsForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: string } } & { json: AdminUpdateUserPermissionsForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } } & { json: AdminUpdateUserPermissionsForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } } & { json: AdminUpdateUserPermissionsForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/users/:user_id/quotas': {
      $get:
        | {
            input: { param: { user_id: unknown } }
            output: QuotaDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/users/:user_id/quotas/:quota_target': {
      $put:
        | {
            input: { param: { quota_target: string; user_id: unknown } } & { json: UpdateQuotaCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { quota_target: string; user_id: unknown } } & { json: UpdateQuotaCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { quota_target: string; user_id: unknown } } & { json: UpdateQuotaCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { quota_target: string; user_id: unknown } } & { json: UpdateQuotaCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { quota_target: string; user_id: unknown } } & { json: UpdateQuotaCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/admin/users/:user_id/revoke-auth-token': {
      $post:
        | {
            input: { param: { user_id: string } } & { json: RevokeAuthTokenCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & { json: RevokeAuthTokenCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: string } } & { json: RevokeAuthTokenCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } } & { json: RevokeAuthTokenCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } } & { json: RevokeAuthTokenCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } } & { json: RevokeAuthTokenCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/annotations': {
      $get:
        | {
            input: {
              query: {
                from?: unknown
                to?: unknown
                userId?: unknown
                userUID?: string
                alertUID?: string
                dashboardId?: unknown
                dashboardUID?: string
                panelId?: unknown
                limit?: unknown
                tags?: unknown
                type?: 'alert' | 'annotation'
                matchAny?: string
              }
            }
            output: Annotation[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                from?: unknown
                to?: unknown
                userId?: unknown
                userUID?: string
                alertUID?: string
                dashboardId?: unknown
                dashboardUID?: string
                panelId?: unknown
                limit?: unknown
                tags?: unknown
                type?: 'alert' | 'annotation'
                matchAny?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                from?: unknown
                to?: unknown
                userId?: unknown
                userUID?: string
                alertUID?: string
                dashboardId?: unknown
                dashboardUID?: string
                panelId?: unknown
                limit?: unknown
                tags?: unknown
                type?: 'alert' | 'annotation'
                matchAny?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                from?: unknown
                to?: unknown
                userId?: unknown
                userUID?: string
                alertUID?: string
                dashboardId?: unknown
                dashboardUID?: string
                panelId?: unknown
                limit?: unknown
                tags?: unknown
                type?: 'alert' | 'annotation'
                matchAny?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: PostAnnotationsCmd }
            output: { id: bigint; message: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PostAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: PostAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PostAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: PostAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/annotations/graphite': {
      $post:
        | {
            input: { json: PostGraphiteAnnotationsCmd }
            output: { id: bigint; message: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PostGraphiteAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: PostGraphiteAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PostGraphiteAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: PostGraphiteAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/annotations/mass-delete': {
      $post:
        | {
            input: { json: MassDeleteAnnotationsCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: MassDeleteAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: MassDeleteAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/annotations/tags': {
      $get:
        | {
            input: { query: { tag?: string; limit?: string } }
            output: GetAnnotationTagsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { tag?: string; limit?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { tag?: string; limit?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/annotations/:annotation_id': {
      $delete:
        | {
            input: { param: { annotation_id: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { annotation_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { annotation_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { annotation_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { annotation_id: string } }
            output: Annotation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { annotation_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { annotation_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { annotation_id: string } } & { json: PatchAnnotationsCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { annotation_id: string } } & { json: PatchAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { annotation_id: string } } & { json: PatchAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { annotation_id: string } } & { json: PatchAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { annotation_id: string } } & { json: PatchAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { annotation_id: string } } & { json: UpdateAnnotationsCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { annotation_id: string } } & { json: UpdateAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { annotation_id: string } } & { json: UpdateAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { annotation_id: string } } & { json: UpdateAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { annotation_id: string } } & { json: UpdateAnnotationsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/anonymous/devices': {
      $get:
        | { input: {}; output: DeviceDTO[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/anonymous/search': {
      $get:
        | { input: {}; output: SearchDeviceQueryResult; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/cloudmigration/migration': {
      $get:
        | {
            input: {}
            output: CloudMigrationSessionListResponseDTO
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { json: CloudMigrationSessionRequestDTO }
            output: CloudMigrationSessionResponseDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CloudMigrationSessionRequestDTO }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CloudMigrationSessionRequestDTO }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CloudMigrationSessionRequestDTO }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CloudMigrationSessionRequestDTO }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cloudmigration/migration/:uid': {
      $delete:
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { uid: string } }
            output: CloudMigrationSessionResponseDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cloudmigration/migration/:uid/snapshot': {
      $post:
        | {
            input: { param: { uid: string } } & { json: CreateSnapshotRequestDTO }
            output: CreateSnapshotResponseDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { json: CreateSnapshotRequestDTO }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } } & { json: CreateSnapshotRequestDTO }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } } & { json: CreateSnapshotRequestDTO }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } } & { json: CreateSnapshotRequestDTO }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cloudmigration/migration/:uid/snapshot/:snapshotUid': {
      $get:
        | {
            input: { param: { uid: string; snapshotUid: string } } & {
              query: {
                resultPage?: unknown
                resultLimit?: unknown
                resultSortColumn?: string
                resultSortOrder?: string
                errorsOnly?: string
              }
            }
            output: GetSnapshotResponseDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string; snapshotUid: string } } & {
              query: {
                resultPage?: unknown
                resultLimit?: unknown
                resultSortColumn?: string
                resultSortOrder?: string
                errorsOnly?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string; snapshotUid: string } } & {
              query: {
                resultPage?: unknown
                resultLimit?: unknown
                resultSortColumn?: string
                resultSortOrder?: string
                errorsOnly?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string; snapshotUid: string } } & {
              query: {
                resultPage?: unknown
                resultLimit?: unknown
                resultSortColumn?: string
                resultSortOrder?: string
                errorsOnly?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string; snapshotUid: string } } & {
              query: {
                resultPage?: unknown
                resultLimit?: unknown
                resultSortColumn?: string
                resultSortOrder?: string
                errorsOnly?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cloudmigration/migration/:uid/snapshot/:snapshotUid/cancel': {
      $post:
        | {
            input: { param: { uid: string; snapshotUid: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { uid: string; snapshotUid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string; snapshotUid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string; snapshotUid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string; snapshotUid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cloudmigration/migration/:uid/snapshot/:snapshotUid/upload': {
      $post:
        | {
            input: { param: { uid: string; snapshotUid: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { uid: string; snapshotUid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string; snapshotUid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string; snapshotUid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string; snapshotUid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cloudmigration/migration/:uid/snapshots': {
      $get:
        | {
            input: { param: { uid: string } } & {
              query: { page?: unknown; limit?: unknown; sort?: string }
            }
            output: SnapshotListResponseDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & {
              query: { page?: unknown; limit?: unknown; sort?: string }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } } & {
              query: { page?: unknown; limit?: unknown; sort?: string }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } } & {
              query: { page?: unknown; limit?: unknown; sort?: string }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } } & {
              query: { page?: unknown; limit?: unknown; sort?: string }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/cloudmigration/resources/dependencies': {
      $get: {
        input: {}
        output: ResourceDependenciesResponseDTO
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/cloudmigration/token': {
      $get:
        | { input: {}; output: GetAccessTokenResponseDTO; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $post:
        | { input: {}; output: CreateAccessTokenResponseDTO; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/cloudmigration/token/:uid': {
      $delete:
        | { input: { param: { uid: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/convert/api/prom/rules': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
      $post:
        | { input: {}; output: ConvertPrometheusResponse; outputFormat: 'json'; status: 202 }
        | { input: {}; output: ForbiddenError; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/convert/api/prom/rules/:NamespaceTitle': {
      $delete:
        | {
            input: { param: { NamespaceTitle: string } }
            output: ConvertPrometheusResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { NamespaceTitle: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { NamespaceTitle: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { NamespaceTitle: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { NamespaceTitle: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { NamespaceTitle: string } } & {
              header: {
                'x-grafana-alerting-datasource-uid'?: string
                'x-grafana-alerting-recording-rules-paused'?: string
                'x-grafana-alerting-alert-rules-paused'?: string
                'x-grafana-alerting-target-datasource-uid'?: string
                'x-grafana-alerting-folder-uid'?: string
                'x-grafana-alerting-notification-settings'?: string
              }
            }
            output: ConvertPrometheusResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { NamespaceTitle: string } } & {
              header: {
                'x-grafana-alerting-datasource-uid'?: string
                'x-grafana-alerting-recording-rules-paused'?: string
                'x-grafana-alerting-alert-rules-paused'?: string
                'x-grafana-alerting-target-datasource-uid'?: string
                'x-grafana-alerting-folder-uid'?: string
                'x-grafana-alerting-notification-settings'?: string
              }
            }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/convert/api/prom/rules/:NamespaceTitle/:Group': {
      $delete:
        | {
            input: { param: { NamespaceTitle: string; Group: string } }
            output: ConvertPrometheusResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { NamespaceTitle: string; Group: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { NamespaceTitle: string; Group: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { NamespaceTitle: string; Group: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { NamespaceTitle: string; Group: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/convert/prometheus/config/v1/rules': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
      $post:
        | { input: {}; output: ConvertPrometheusResponse; outputFormat: 'json'; status: 202 }
        | { input: {}; output: ForbiddenError; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/convert/prometheus/config/v1/rules/:NamespaceTitle': {
      $delete:
        | {
            input: { param: { NamespaceTitle: string } }
            output: ConvertPrometheusResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { NamespaceTitle: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { NamespaceTitle: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { NamespaceTitle: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { NamespaceTitle: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $post:
        | {
            input: { param: { NamespaceTitle: string } } & {
              header: {
                'x-grafana-alerting-datasource-uid'?: string
                'x-grafana-alerting-recording-rules-paused'?: string
                'x-grafana-alerting-alert-rules-paused'?: string
                'x-grafana-alerting-target-datasource-uid'?: string
                'x-grafana-alerting-folder-uid'?: string
                'x-grafana-alerting-notification-settings'?: string
              }
            }
            output: ConvertPrometheusResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { NamespaceTitle: string } } & {
              header: {
                'x-grafana-alerting-datasource-uid'?: string
                'x-grafana-alerting-recording-rules-paused'?: string
                'x-grafana-alerting-alert-rules-paused'?: string
                'x-grafana-alerting-target-datasource-uid'?: string
                'x-grafana-alerting-folder-uid'?: string
                'x-grafana-alerting-notification-settings'?: string
              }
            }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/convert/prometheus/config/v1/rules/:NamespaceTitle/:Group': {
      $delete:
        | {
            input: { param: { NamespaceTitle: string; Group: string } }
            output: ConvertPrometheusResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { NamespaceTitle: string; Group: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { NamespaceTitle: string; Group: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { NamespaceTitle: string; Group: string } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { NamespaceTitle: string; Group: string } }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/dashboard/snapshots': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } }
            output: DashboardSnapshotDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/db': {
      $post:
        | {
            input: { json: SaveDashboardCommand }
            output: {
              folderUid?: string
              id: bigint
              status: string
              title: string
              uid: string
              url: string
              version: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SaveDashboardCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: SaveDashboardCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: SaveDashboardCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: SaveDashboardCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: SaveDashboardCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { json: SaveDashboardCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: SaveDashboardCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/home': {
      $get:
        | { input: {}; output: GetHomeDashboardResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/dashboards/import': {
      $post:
        | {
            input: { json: ImportDashboardRequest }
            output: ImportDashboardResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ImportDashboardRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ImportDashboardRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ImportDashboardRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { json: ImportDashboardRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: ImportDashboardRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/interpolate': {
      $post:
        | { input: {}; output: any; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 422 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/dashboards/public-dashboards': {
      $get:
        | {
            input: {}
            output: PublicDashboardListResponseWithPagination
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: PublicError2; outputFormat: 'json'; status: 401 }
        | { input: {}; output: PublicError2; outputFormat: 'json'; status: 403 }
        | { input: {}; output: PublicError2; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/dashboards/tags': {
      $get:
        | { input: {}; output: DashboardTagCloudItem[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/dashboards/uid/:dashboardUid/public-dashboards': {
      $get:
        | {
            input: { param: { dashboardUid: string } }
            output: PublicDashboard
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardUid: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboardUid: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardUid: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dashboardUid: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dashboardUid: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { dashboardUid: string } } & { json: PublicDashboardDTO }
            output: PublicDashboard
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardUid: string } } & { json: PublicDashboardDTO }
            output: PublicError2
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboardUid: string } } & { json: PublicDashboardDTO }
            output: PublicError2
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardUid: string } } & { json: PublicDashboardDTO }
            output: PublicError2
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dashboardUid: string } } & { json: PublicDashboardDTO }
            output: PublicError2
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/uid/:dashboardUid/public-dashboards/:uid': {
      $delete:
        | {
            input: { param: { dashboardUid: string; uid: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardUid: string; uid: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboardUid: string; uid: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardUid: string; uid: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dashboardUid: string; uid: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { dashboardUid: string; uid: string } } & { json: PublicDashboardDTO }
            output: PublicDashboard
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardUid: string; uid: string } } & { json: PublicDashboardDTO }
            output: PublicError2
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboardUid: string; uid: string } } & { json: PublicDashboardDTO }
            output: PublicError2
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardUid: string; uid: string } } & { json: PublicDashboardDTO }
            output: PublicError2
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dashboardUid: string; uid: string } } & { json: PublicDashboardDTO }
            output: PublicError2
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/uid/:uid': {
      $delete:
        | {
            input: { param: { uid: string } }
            output: { message: string; title: string; uid: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { uid: string } }
            output: DashboardFullWithMeta
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 406
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/uid/:uid/permissions': {
      $get:
        | {
            input: { param: { uid: string } }
            output: DashboardACLInfoDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { uid: string } } & { json: UpdateDashboardACLCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { json: UpdateDashboardACLCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } } & { json: UpdateDashboardACLCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } } & { json: UpdateDashboardACLCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } } & { json: UpdateDashboardACLCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } } & { json: UpdateDashboardACLCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/uid/:uid/restore': {
      $post:
        | {
            input: { param: { uid: string } } & { json: RestoreDashboardVersionCommand }
            output: {
              folderUid?: string
              id: bigint
              status: string
              title: string
              uid: string
              url: string
              version: bigint
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { json: RestoreDashboardVersionCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } } & { json: RestoreDashboardVersionCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } } & { json: RestoreDashboardVersionCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } } & { json: RestoreDashboardVersionCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } } & { json: RestoreDashboardVersionCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/uid/:uid/versions': {
      $get:
        | {
            input: { param: { uid: string } } & { query: { limit?: unknown; start?: unknown } }
            output: DashboardVersionResponseMeta
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { query: { limit?: unknown; start?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } } & { query: { limit?: unknown; start?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } } & { query: { limit?: unknown; start?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } } & { query: { limit?: unknown; start?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/uid/:uid/versions/:DashboardVersionID': {
      $get:
        | {
            input: { param: { DashboardVersionID: unknown; uid: string } }
            output: DashboardVersionMeta
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { DashboardVersionID: unknown; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { DashboardVersionID: unknown; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { DashboardVersionID: unknown; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { DashboardVersionID: unknown; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/variables/promote': {
      $post:
        | {
            input: { json: SharedVariablePromoteRequest }
            output: SharedVariablePromoteResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SharedVariablePromoteRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: SharedVariablePromoteRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: SharedVariablePromoteRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: SharedVariablePromoteRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: SharedVariablePromoteRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/variables/shared-clusters': {
      $get:
        | { input: {}; output: SharedVariableClusters; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/dashboards/variables/shared-clusters/occurrences': {
      $get:
        | {
            input: { query: { id: string } }
            output: SharedVariableOccurrences
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/variables/shared-clusters/rescan': {
      $post:
        | { input: {}; output: SharedVariableRescanResult; outputFormat: 'json'; status: 202 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/datasources': {
      $get:
        | { input: {}; output: DataSourceList; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { json: AddDataSourceCommand }
            output: { datasource: DataSource; id: bigint; message: string; name: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AddDataSourceCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AddDataSourceCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: AddDataSourceCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: AddDataSourceCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/correlations': {
      $get:
        | {
            input: { query: { limit?: unknown; page?: unknown; sourceUID?: unknown } }
            output: Correlation[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; sourceUID?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; sourceUID?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; page?: unknown; sourceUID?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/id/:name': {
      $get:
        | {
            input: { param: { name: string } }
            output: { id: bigint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/name/:name': {
      $delete:
        | {
            input: { param: { name: string } }
            output: { id: bigint; message: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { name: string } }
            output: DataSource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/proxy/uid/:uid/:datasource_proxy_route': {
      $delete:
        | {
            input: { param: { uid: string; datasource_proxy_route: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { uid: string; datasource_proxy_route: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string; datasource_proxy_route: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string; datasource_proxy_route: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string; datasource_proxy_route: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string; datasource_proxy_route: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { datasource_proxy_route: string; uid: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } } & { json: any }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } } & { json: any }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } } & { json: any }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } } & { json: any }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } } & { json: any }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } } & { json: any }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/uid/:sourceUID/correlations': {
      $get:
        | {
            input: { param: { sourceUID: string } }
            output: Correlation[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sourceUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sourceUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sourceUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { sourceUID: string } } & { json: CreateCorrelationCommand }
            output: CreateCorrelationResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sourceUID: string } } & { json: CreateCorrelationCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sourceUID: string } } & { json: CreateCorrelationCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sourceUID: string } } & { json: CreateCorrelationCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { sourceUID: string } } & { json: CreateCorrelationCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sourceUID: string } } & { json: CreateCorrelationCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/uid/:sourceUID/correlations/:correlationUID': {
      $get:
        | {
            input: { param: { sourceUID: string; correlationUID: string } }
            output: Correlation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sourceUID: string; correlationUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sourceUID: string; correlationUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sourceUID: string; correlationUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { sourceUID: string; correlationUID: string } } & {
              json: UpdateCorrelationCommand
            }
            output: UpdateCorrelationResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { sourceUID: string; correlationUID: string } } & {
              json: UpdateCorrelationCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { sourceUID: string; correlationUID: string } } & {
              json: UpdateCorrelationCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sourceUID: string; correlationUID: string } } & {
              json: UpdateCorrelationCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { sourceUID: string; correlationUID: string } } & {
              json: UpdateCorrelationCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sourceUID: string; correlationUID: string } } & {
              json: UpdateCorrelationCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/uid/:uid': {
      $delete:
        | {
            input: { param: { uid: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { uid: string } }
            output: DataSource
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { uid: string } } & { json: UpdateDataSourceCommand }
            output: { datasource: DataSource; id: bigint; message: string; name: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { json: UpdateDataSourceCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } } & { json: UpdateDataSourceCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } } & { json: UpdateDataSourceCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { uid: string } } & { json: UpdateDataSourceCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/uid/:uid/correlations/:correlationUID': {
      $delete:
        | {
            input: { param: { uid: string; correlationUID: string } }
            output: DeleteCorrelationResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string; correlationUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string; correlationUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string; correlationUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string; correlationUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/uid/:uid/health': {
      $get:
        | {
            input: { param: { uid: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/uid/:uid/lbac/teams': {
      $get:
        | {
            input: { param: { uid: string } }
            output: TeamLBACRules
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { uid: string } } & { json: UpdateTeamLBACCommand }
            output: {
              id?: bigint
              message?: string
              name?: string
              rules?: TeamLBACRule[]
              uid?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { json: UpdateTeamLBACCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } } & { json: UpdateTeamLBACCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } } & { json: UpdateTeamLBACCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } } & { json: UpdateTeamLBACCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } } & { json: UpdateTeamLBACCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/uid/:uid/resources/:datasource_proxy_route': {
      $get:
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { datasource_proxy_route: string; uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/:dataSourceUID/cache': {
      $get:
        | {
            input: { param: { dataSourceUID: string } } & { query: { dataSourceType?: string } }
            output: CacheConfigResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dataSourceUID: string } } & { query: { dataSourceType?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { dataSourceUID: string } } & { query: { dataSourceType?: string } } & {
              json: CacheConfigSetter
            }
            output: CacheConfigResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dataSourceUID: string } } & { query: { dataSourceType?: string } } & {
              json: CacheConfigSetter
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dataSourceUID: string } } & { query: { dataSourceType?: string } } & {
              json: CacheConfigSetter
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/:dataSourceUID/cache/clean': {
      $post:
        | {
            input: { param: { dataSourceUID: string } }
            output: CacheConfigResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dataSourceUID: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/:dataSourceUID/cache/disable': {
      $post:
        | {
            input: { param: { dataSourceUID: string } } & { query: { dataSourceType?: string } }
            output: CacheConfigResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dataSourceUID: string } } & { query: { dataSourceType?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/datasources/:dataSourceUID/cache/enable': {
      $post:
        | {
            input: { param: { dataSourceUID: string } } & { query: { dataSourceType?: string } }
            output: CacheConfigResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dataSourceUID: string } } & { query: { dataSourceType?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/ds/query': {
      $post:
        | {
            input: { json: MetricRequest }
            output: QueryDataResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: MetricRequest }
            output: QueryDataResponse
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { json: MetricRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: MetricRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: MetricRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: MetricRequest }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/folders': {
      $get:
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                parentUid?: string
                permission?: 'Edit' | 'View'
              }
            }
            output: FolderSearchHit[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                parentUid?: string
                permission?: 'Edit' | 'View'
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                parentUid?: string
                permission?: 'Edit' | 'View'
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                limit?: unknown
                page?: unknown
                parentUid?: string
                permission?: 'Edit' | 'View'
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: CreateFolderCommand }
            output: Folder
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: CreateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/folders/:folder_uid': {
      $delete:
        | {
            input: { param: { folder_uid: string } } & { query: { forceDeleteRules?: string } }
            output: { id: bigint; message: string; title: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_uid: string } } & { query: { forceDeleteRules?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folder_uid: string } } & { query: { forceDeleteRules?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_uid: string } } & { query: { forceDeleteRules?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_uid: string } } & { query: { forceDeleteRules?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_uid: string } } & { query: { forceDeleteRules?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { folder_uid: string } }
            output: Folder
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { folder_uid: string } } & { json: UpdateFolderCommand }
            output: Folder
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_uid: string } } & { json: UpdateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { folder_uid: string } } & { json: UpdateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_uid: string } } & { json: UpdateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_uid: string } } & { json: UpdateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_uid: string } } & { json: UpdateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { folder_uid: string } } & { json: UpdateFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/folders/:folder_uid/counts': {
      $get:
        | {
            input: { param: { folder_uid: string } }
            output: DescendantCounts
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/folders/:folder_uid/move': {
      $post:
        | {
            input: { param: { folder_uid: string } } & { json: MoveFolderCommand }
            output: Folder
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_uid: string } } & { json: MoveFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_uid: string } } & { json: MoveFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_uid: string } } & { json: MoveFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_uid: string } } & { json: MoveFolderCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/folders/:folder_uid/permissions': {
      $get:
        | {
            input: { param: { folder_uid: string } }
            output: DashboardACLInfoDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { folder_uid: string } } & { json: UpdateDashboardACLCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { folder_uid: string } } & { json: UpdateDashboardACLCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { folder_uid: string } } & { json: UpdateDashboardACLCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { folder_uid: string } } & { json: UpdateDashboardACLCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { folder_uid: string } } & { json: UpdateDashboardACLCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/health': {
      $get:
        | { input: {}; output: HealthResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 503 }
    }
  } & {
    '/library-elements': {
      $get:
        | {
            input: {
              query: {
                searchString?: string
                kind?: unknown
                sortDirection?: 'alpha-asc' | 'alpha-desc'
                typeFilter?: string
                excludeUid?: string
                folderFilter?: string
                folderFilterUIDs?: string
                perPage?: unknown
                page?: unknown
              }
            }
            output: LibraryElementSearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                searchString?: string
                kind?: unknown
                sortDirection?: 'alpha-asc' | 'alpha-desc'
                typeFilter?: string
                excludeUid?: string
                folderFilter?: string
                folderFilterUIDs?: string
                perPage?: unknown
                page?: unknown
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                searchString?: string
                kind?: unknown
                sortDirection?: 'alpha-asc' | 'alpha-desc'
                typeFilter?: string
                excludeUid?: string
                folderFilter?: string
                folderFilterUIDs?: string
                perPage?: unknown
                page?: unknown
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: CreateLibraryElementCommand }
            output: LibraryElementResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: CreateLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/library-elements/name/:library_element_name': {
      $get:
        | {
            input: { param: { library_element_name: string } }
            output: LibraryElementArrayResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { library_element_name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { library_element_name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { library_element_name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/library-elements/:library_element_uid': {
      $delete:
        | {
            input: { param: { library_element_uid: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { library_element_uid: string } }
            output: LibraryElementResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { library_element_uid: string } } & { json: PatchLibraryElementCommand }
            output: LibraryElementResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { library_element_uid: string } } & { json: PatchLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { library_element_uid: string } } & { json: PatchLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { library_element_uid: string } } & { json: PatchLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { library_element_uid: string } } & { json: PatchLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { library_element_uid: string } } & { json: PatchLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { library_element_uid: string } } & { json: PatchLibraryElementCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/library-elements/:library_element_uid/connections/': {
      $get:
        | {
            input: { param: { library_element_uid: string } }
            output: LibraryElementConnectionsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { library_element_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/licensing/check': { $get: { input: {}; output: boolean; outputFormat: 'json'; status: 200 } }
  } & {
    '/licensing/custom-permissions': {
      $get: { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/licensing/custom-permissions-csv': {
      $get: { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/licensing/refresh-stats': {
      $get:
        | { input: {}; output: ActiveUserStats; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/licensing/token': {
      $delete:
        | {
            input: { json: DeleteTokenCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: DeleteTokenCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: DeleteTokenCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: DeleteTokenCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: DeleteTokenCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: DeleteTokenCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get: { input: {}; output: Token; outputFormat: 'json'; status: 200 }
      $post:
        | { input: { json: DeleteTokenCommand }; output: Token; outputFormat: 'json'; status: 200 }
        | {
            input: { json: DeleteTokenCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/licensing/token/renew': {
      $post:
        | {
            input: { json: { [key: string]: unknown } }
            output: boolean
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { [key: string]: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/logout/saml': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 302 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/org': {
      $get:
        | { input: {}; output: OrgDetailsDTO; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $put:
        | {
            input: { json: UpdateOrgForm }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UpdateOrgForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: UpdateOrgForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: UpdateOrgForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: UpdateOrgForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/org/address': {
      $put:
        | {
            input: { json: UpdateOrgAddressForm }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UpdateOrgAddressForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: UpdateOrgAddressForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: UpdateOrgAddressForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: UpdateOrgAddressForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/org/invites': {
      $get:
        | { input: {}; output: TempUserDTO[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { json: AddInviteForm }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AddInviteForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AddInviteForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AddInviteForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: AddInviteForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { json: AddInviteForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/org/invites/:invitation_code/revoke': {
      $delete:
        | {
            input: { param: { invitation_code: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { invitation_code: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { invitation_code: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { invitation_code: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { invitation_code: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/org/preferences': {
      $get:
        | { input: {}; output: PreferencesSpec; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $patch:
        | {
            input: { json: PatchPrefsCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PatchPrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: PatchPrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PatchPrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: PatchPrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { json: UpdatePrefsCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UpdatePrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: UpdatePrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: UpdatePrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: UpdatePrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/org/quotas': {
      $get:
        | { input: {}; output: QuotaDTO[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/org/users': {
      $get:
        | {
            input: {
              query: { userUid?: string; userId?: unknown; query?: string; limit?: unknown }
            }
            output: OrgUserDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { userUid?: string; userId?: unknown; query?: string; limit?: unknown }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { userUid?: string; userId?: unknown; query?: string; limit?: unknown }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { userUid?: string; userId?: unknown; query?: string; limit?: unknown }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: AddOrgUserCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AddOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AddOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: AddOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/org/users/lookup': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } }
            output: UserLookupDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { query?: string; limit?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { query?: string; limit?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/org/users/:user_id': {
      $delete:
        | {
            input: { param: { user_id: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { user_id: unknown } } & { json: UpdateOrgUserCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: unknown } } & { json: UpdateOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { user_id: unknown } } & { json: UpdateOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: unknown } } & { json: UpdateOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: unknown } } & { json: UpdateOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/orgs': {
      $get:
        | {
            input: { query: { page?: unknown; perpage?: unknown; name?: string; query?: string } }
            output: OrgDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page?: unknown; perpage?: unknown; name?: string; query?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { page?: unknown; perpage?: unknown; name?: string; query?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { page?: unknown; perpage?: unknown; name?: string; query?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { query: { page?: unknown; perpage?: unknown; name?: string; query?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: CreateOrgCommand }
            output: { message: string; orgId: bigint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateOrgCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateOrgCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateOrgCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: CreateOrgCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/orgs/name/:org_name': {
      $get:
        | {
            input: { param: { org_name: string } }
            output: OrgDetailsDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_name: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/orgs/:org_id': {
      $delete:
        | {
            input: { param: { org_id: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { org_id: unknown } }
            output: OrgDetailsDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { org_id: unknown } } & { json: UpdateOrgForm }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown } } & { json: UpdateOrgForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { org_id: unknown } } & { json: UpdateOrgForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown } } & { json: UpdateOrgForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown } } & { json: UpdateOrgForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/orgs/:org_id/address': {
      $put:
        | {
            input: { param: { org_id: unknown } } & { json: UpdateOrgAddressForm }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown } } & { json: UpdateOrgAddressForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { org_id: unknown } } & { json: UpdateOrgAddressForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown } } & { json: UpdateOrgAddressForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown } } & { json: UpdateOrgAddressForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/orgs/:org_id/quotas': {
      $get:
        | {
            input: { param: { org_id: unknown } }
            output: QuotaDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/orgs/:org_id/quotas/:quota_target': {
      $put:
        | {
            input: { param: { quota_target: string; org_id: unknown } } & { json: UpdateQuotaCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { quota_target: string; org_id: unknown } } & { json: UpdateQuotaCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { quota_target: string; org_id: unknown } } & { json: UpdateQuotaCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { quota_target: string; org_id: unknown } } & { json: UpdateQuotaCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { quota_target: string; org_id: unknown } } & { json: UpdateQuotaCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/orgs/:org_id/users': {
      $get:
        | {
            input: { param: { org_id: unknown } }
            output: OrgUserDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { org_id: unknown } } & { json: AddOrgUserCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown } } & { json: AddOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown } } & { json: AddOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown } } & { json: AddOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/orgs/:org_id/users/search': {
      $get:
        | {
            input: { param: { org_id: unknown } }
            output: SearchOrgUsersQueryResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/orgs/:org_id/users/:user_id': {
      $delete:
        | {
            input: { param: { org_id: unknown; user_id: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown; user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { org_id: unknown; user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown; user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown; user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { org_id: unknown; user_id: string } } & { json: UpdateOrgUserCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown; user_id: string } } & { json: UpdateOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { org_id: unknown; user_id: string } } & { json: UpdateOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown; user_id: string } } & { json: UpdateOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown; user_id: string } } & { json: UpdateOrgUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/playlists': {
      $get:
        | {
            input: { query: { query?: string; limit?: unknown } }
            output: Playlists
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { query?: string; limit?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: CreatePlaylistCommand }
            output: Playlist
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreatePlaylistCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreatePlaylistCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreatePlaylistCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: CreatePlaylistCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/playlists/:uid': {
      $delete:
        | {
            input: { param: { uid: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { uid: string } }
            output: PlaylistDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { uid: string } } & { json: UpdatePlaylistCommand }
            output: PlaylistDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } } & { json: UpdatePlaylistCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } } & { json: UpdatePlaylistCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } } & { json: UpdatePlaylistCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } } & { json: UpdatePlaylistCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/playlists/:uid/items': {
      $get:
        | {
            input: { param: { uid: string } }
            output: PlaylistItemDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/public/dashboards/:accessToken': {
      $get:
        | {
            input: { param: { accessToken: string } }
            output: DashboardFullWithMeta
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accessToken: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { accessToken: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { accessToken: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { accessToken: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { accessToken: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/public/dashboards/:accessToken/annotations': {
      $get:
        | {
            input: { param: { accessToken: string } }
            output: AnnotationEvent[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accessToken: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { accessToken: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { accessToken: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { accessToken: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { accessToken: string } }
            output: PublicError2
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/public/dashboards/:accessToken/panels/:panelId/query': {
      $post:
        | {
            input: { param: { accessToken: string; panelId: unknown } }
            output: QueryDataResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { accessToken: string; panelId: unknown } }
            output: PublicError2
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { accessToken: string; panelId: unknown } }
            output: PublicError2
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { accessToken: string; panelId: unknown } }
            output: PublicError2
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { accessToken: string; panelId: unknown } }
            output: PublicError2
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { accessToken: string; panelId: unknown } }
            output: PublicError2
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/query-history': {
      $get:
        | {
            input: {
              query: {
                datasourceUid?: unknown
                searchString?: string
                onlyStarred?: string
                sort?: 'time-desc' | 'time-asc'
                page?: unknown
                limit?: unknown
                from?: unknown
                to?: unknown
              }
            }
            output: QueryHistorySearchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                datasourceUid?: unknown
                searchString?: string
                onlyStarred?: string
                sort?: 'time-desc' | 'time-asc'
                page?: unknown
                limit?: unknown
                from?: unknown
                to?: unknown
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                datasourceUid?: unknown
                searchString?: string
                onlyStarred?: string
                sort?: 'time-desc' | 'time-asc'
                page?: unknown
                limit?: unknown
                from?: unknown
                to?: unknown
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: CreateQueryInQueryHistoryCommand }
            output: QueryHistoryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateQueryInQueryHistoryCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateQueryInQueryHistoryCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateQueryInQueryHistoryCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/query-history/star/:query_history_uid': {
      $delete:
        | {
            input: { param: { query_history_uid: string } }
            output: QueryHistoryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { query_history_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { query_history_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { query_history_uid: string } }
            output: QueryHistoryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { query_history_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { query_history_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/query-history/:query_history_uid': {
      $delete:
        | {
            input: { param: { query_history_uid: string } }
            output: QueryHistoryDeleteQueryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { query_history_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { query_history_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { query_history_uid: string } } & {
              json: PatchQueryCommentInQueryHistoryCommand
            }
            output: QueryHistoryResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { query_history_uid: string } } & {
              json: PatchQueryCommentInQueryHistoryCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { query_history_uid: string } } & {
              json: PatchQueryCommentInQueryHistoryCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { query_history_uid: string } } & {
              json: PatchQueryCommentInQueryHistoryCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/recording-rules': {
      $get:
        | { input: {}; output: RecordingRuleJSON[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { json: RecordingRuleJSON }
            output: RecordingRuleJSON
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { json: RecordingRuleJSON }
            output: RecordingRuleJSON
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/recording-rules/test': {
      $post:
        | {
            input: { json: RecordingRuleJSON }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: RecordingRuleJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/recording-rules/writer': {
      $delete:
        | { input: {}; output: SuccessResponseBody; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $get:
        | { input: {}; output: PrometheusRemoteWriteTargetJSON; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { json: PrometheusRemoteWriteTargetJSON }
            output: PrometheusRemoteWriteTargetJSON
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PrometheusRemoteWriteTargetJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PrometheusRemoteWriteTargetJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: PrometheusRemoteWriteTargetJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: PrometheusRemoteWriteTargetJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: PrometheusRemoteWriteTargetJSON }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/recording-rules/:recordingRuleID': {
      $delete:
        | {
            input: { param: { recordingRuleID: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { recordingRuleID: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { recordingRuleID: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { recordingRuleID: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { recordingRuleID: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/reports': {
      $get:
        | { input: {}; output: Report[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { json: CreateOrUpdateReport }
            output: { id?: bigint; message?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/reports/dashboards/:uid': {
      $get:
        | { input: { param: { uid: string } }; output: Report[]; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/reports/email': {
      $post:
        | {
            input: { json: ReportEmail }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ReportEmail }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ReportEmail }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ReportEmail }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ReportEmail }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: ReportEmail }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/reports/images/:image': {
      $get:
        | { input: {}; output: number[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/reports/render/csvs': {
      $get:
        | {
            input: { query: { dashboards?: string; title?: string } }
            output: number[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { dashboards?: string; title?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { query: { dashboards?: string; title?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { dashboards?: string; title?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { dashboards?: string; title?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/reports/render/pdfs': {
      $get:
        | {
            input: {
              query: {
                dashboards?: string
                orientation?: string
                layout?: string
                title?: string
                scaleFactor?: string
                includeTables?: string
              }
            }
            output: number[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                dashboards?: string
                orientation?: string
                layout?: string
                title?: string
                scaleFactor?: string
                includeTables?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                dashboards?: string
                orientation?: string
                layout?: string
                title?: string
                scaleFactor?: string
                includeTables?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                dashboards?: string
                orientation?: string
                layout?: string
                title?: string
                scaleFactor?: string
                includeTables?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/reports/settings': {
      $get:
        | { input: {}; output: ReportSettings; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { json: ReportSettings }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ReportSettings }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ReportSettings }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ReportSettings }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ReportSettings }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/reports/test-email': {
      $post:
        | {
            input: { json: CreateOrUpdateReport }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/reports/:id': {
      $delete:
        | {
            input: { param: { id: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | { input: { param: { id: unknown } }; output: Report; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { id: unknown } } & { json: CreateOrUpdateReport }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: unknown } } & { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: unknown } } & { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: unknown } } & { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: unknown } } & { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: unknown } } & { json: CreateOrUpdateReport }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/saml/acs': {
      $post:
        | {
            input: { query: { RelayState?: string } }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { query: { RelayState?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { RelayState?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/saml/metadata': { $get: { input: {}; output: number[]; outputFormat: 'json'; status: 200 } }
  } & {
    '/saml/slo': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 302 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $post:
        | {
            input: { query: { SAMLRequest?: string; SAMLResponse?: string } }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { query: { SAMLRequest?: string; SAMLResponse?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { SAMLRequest?: string; SAMLResponse?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { SAMLRequest?: string; SAMLResponse?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/search': {
      $get:
        | {
            input: {
              query: {
                query?: string
                tag?: unknown
                type?: 'dash-folder' | 'dash-db'
                dashboardIds?: unknown
                dashboardUIDs?: unknown
                folderIds?: unknown
                folderUIDs?: unknown
                starred?: string
                limit?: unknown
                page?: unknown
                permission?: 'Edit' | 'View'
                sort?: 'alpha-asc' | 'alpha-desc'
                deleted?: string
              }
            }
            output: HitList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                query?: string
                tag?: unknown
                type?: 'dash-folder' | 'dash-db'
                dashboardIds?: unknown
                dashboardUIDs?: unknown
                folderIds?: unknown
                folderUIDs?: unknown
                starred?: string
                limit?: unknown
                page?: unknown
                permission?: 'Edit' | 'View'
                sort?: 'alpha-asc' | 'alpha-desc'
                deleted?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                query?: string
                tag?: unknown
                type?: 'dash-folder' | 'dash-db'
                dashboardIds?: unknown
                dashboardUIDs?: unknown
                folderIds?: unknown
                folderUIDs?: unknown
                starred?: string
                limit?: unknown
                page?: unknown
                permission?: 'Edit' | 'View'
                sort?: 'alpha-asc' | 'alpha-desc'
                deleted?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                query?: string
                tag?: unknown
                type?: 'dash-folder' | 'dash-db'
                dashboardIds?: unknown
                dashboardUIDs?: unknown
                folderIds?: unknown
                folderUIDs?: unknown
                starred?: string
                limit?: unknown
                page?: unknown
                permission?: 'Edit' | 'View'
                sort?: 'alpha-asc' | 'alpha-desc'
                deleted?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/search/sorting': {
      $get:
        | {
            input: {}
            output: { description?: string; displayName?: string; meta?: string; name?: string }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
    }
  } & {
    '/serviceaccounts': {
      $post:
        | {
            input: { json: CreateServiceAccountForm }
            output: ServiceAccountDTO
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CreateServiceAccountForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateServiceAccountForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateServiceAccountForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateServiceAccountForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/serviceaccounts/search': {
      $get:
        | {
            input: {
              query: {
                Disabled?: string
                expiredTokens?: string
                query?: string
                perpage?: unknown
                page?: unknown
              }
            }
            output: SearchOrgServiceAccountsResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                Disabled?: string
                expiredTokens?: string
                query?: string
                perpage?: unknown
                page?: unknown
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                Disabled?: string
                expiredTokens?: string
                query?: string
                perpage?: unknown
                page?: unknown
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                Disabled?: string
                expiredTokens?: string
                query?: string
                perpage?: unknown
                page?: unknown
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/serviceaccounts/:serviceAccountId': {
      $delete:
        | {
            input: { param: { serviceAccountId: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ServiceAccountDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { serviceAccountId: unknown } } & { json: UpdateServiceAccountForm }
            output: {
              id?: bigint
              message?: string
              name?: string
              serviceaccount?: ServiceAccountProfileDTO
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { serviceAccountId: unknown } } & { json: UpdateServiceAccountForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { serviceAccountId: unknown } } & { json: UpdateServiceAccountForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { serviceAccountId: unknown } } & { json: UpdateServiceAccountForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { serviceAccountId: unknown } } & { json: UpdateServiceAccountForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { serviceAccountId: unknown } } & { json: UpdateServiceAccountForm }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/serviceaccounts/:serviceAccountId/tokens': {
      $get:
        | {
            input: { param: { serviceAccountId: unknown } }
            output: TokenDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { serviceAccountId: unknown } } & {
              json: AddServiceAccountTokenCommand
            }
            output: NewApiKeyResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { serviceAccountId: unknown } } & {
              json: AddServiceAccountTokenCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { serviceAccountId: unknown } } & {
              json: AddServiceAccountTokenCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { serviceAccountId: unknown } } & {
              json: AddServiceAccountTokenCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { serviceAccountId: unknown } } & {
              json: AddServiceAccountTokenCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { serviceAccountId: unknown } } & {
              json: AddServiceAccountTokenCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { serviceAccountId: unknown } } & {
              json: AddServiceAccountTokenCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/serviceaccounts/:serviceAccountId/tokens/:tokenId': {
      $delete:
        | {
            input: { param: { tokenId: unknown; serviceAccountId: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tokenId: unknown; serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tokenId: unknown; serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tokenId: unknown; serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tokenId: unknown; serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tokenId: unknown; serviceAccountId: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/signing-keys/keys': {
      $get:
        | { input: {}; output: { keys?: JSONWebKey[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/snapshot/shared-options': {
      $get:
        | {
            input: {}
            output: {
              externalEnabled?: boolean
              externalSnapshotName?: string
              externalSnapshotURL?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
    }
  } & {
    '/snapshots': {
      $post:
        | {
            input: { json: CreateDashboardSnapshotCommand }
            output: {
              deleteKey?: string
              deleteUrl?: string
              id?: bigint
              key?: string
              url?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateDashboardSnapshotCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateDashboardSnapshotCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateDashboardSnapshotCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/snapshots-delete/:deleteKey': {
      $get:
        | {
            input: { param: { deleteKey: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deleteKey: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { deleteKey: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { deleteKey: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deleteKey: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/snapshots/:key': {
      $delete:
        | {
            input: { param: { key: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { key: string } }
            output: DashboardFullWithMeta
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams': {
      $post:
        | {
            input: { json: CreateTeamCommand }
            output: { message?: string; teamId?: bigint; uid?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CreateTeamCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CreateTeamCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: CreateTeamCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: CreateTeamCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/search': {
      $get:
        | {
            input: {
              query: {
                page?: unknown
                perpage?: unknown
                name?: string
                query?: string
                accesscontrol?: string
                sort?: string
              }
            }
            output: SearchTeamQueryResult
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page?: unknown
                perpage?: unknown
                name?: string
                query?: string
                accesscontrol?: string
                sort?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                page?: unknown
                perpage?: unknown
                name?: string
                query?: string
                accesscontrol?: string
                sort?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                page?: unknown
                perpage?: unknown
                name?: string
                query?: string
                accesscontrol?: string
                sort?: string
              }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:teamId/groups': {
      $delete:
        | {
            input: { param: { teamId: string } } & { query: { groupId?: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamId: string } } & { query: { groupId?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamId: string } } & { query: { groupId?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamId: string } } & { query: { groupId?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamId: string } } & { query: { groupId?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamId: string } } & { query: { groupId?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { teamId: string } }
            output: TeamGroupDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamId: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamId: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamId: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamId: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamId: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { teamId: string } } & { json: TeamGroupMapping }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamId: string } } & { json: TeamGroupMapping }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamId: string } } & { json: TeamGroupMapping }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamId: string } } & { json: TeamGroupMapping }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamId: string } } & { json: TeamGroupMapping }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { teamId: string } } & { json: TeamGroupMapping }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:teamId/groups/search': {
      $get:
        | {
            input: { param: { teamId: unknown } } & {
              query: { page?: unknown; perpage?: unknown; query?: string; name?: string }
            }
            output: SearchTeamGroupsQueryResult[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { teamId: unknown } } & {
              query: { page?: unknown; perpage?: unknown; query?: string; name?: string }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { teamId: unknown } } & {
              query: { page?: unknown; perpage?: unknown; query?: string; name?: string }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { teamId: unknown } } & {
              query: { page?: unknown; perpage?: unknown; query?: string; name?: string }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { teamId: unknown } } & {
              query: { page?: unknown; perpage?: unknown; query?: string; name?: string }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_id': {
      $delete:
        | {
            input: { param: { team_id: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { team_id: string } } & { query: { accesscontrol?: string } }
            output: TeamDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string } } & { query: { accesscontrol?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_id: string } } & { query: { accesscontrol?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_id: string } } & { query: { accesscontrol?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_id: string } } & { query: { accesscontrol?: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { team_id: string } } & { json: UpdateTeamCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string } } & { json: UpdateTeamCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_id: string } } & { json: UpdateTeamCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_id: string } } & { json: UpdateTeamCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_id: string } } & { json: UpdateTeamCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { team_id: string } } & { json: UpdateTeamCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_id/members': {
      $get:
        | {
            input: { param: { team_id: string } }
            output: TeamMemberDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { team_id: string } } & { json: AddTeamMemberCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string } } & { json: AddTeamMemberCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_id: string } } & { json: AddTeamMemberCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_id: string } } & { json: AddTeamMemberCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_id: string } } & { json: AddTeamMemberCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { team_id: string } } & { json: SetTeamMembershipsCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string } } & { json: SetTeamMembershipsCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_id: string } } & { json: SetTeamMembershipsCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_id: string } } & { json: SetTeamMembershipsCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_id: string } } & { json: SetTeamMembershipsCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_id/members/:user_id': {
      $delete:
        | {
            input: { param: { team_id: string; user_id: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string; user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_id: string; user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_id: string; user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_id: string; user_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { team_id: string; user_id: unknown } } & {
              json: UpdateTeamMemberCommand
            }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string; user_id: unknown } } & {
              json: UpdateTeamMemberCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_id: string; user_id: unknown } } & {
              json: UpdateTeamMemberCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { team_id: string; user_id: unknown } } & {
              json: UpdateTeamMemberCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { team_id: string; user_id: unknown } } & {
              json: UpdateTeamMemberCommand
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/teams/:team_id/preferences': {
      $get:
        | {
            input: { param: { team_id: string } }
            output: PreferencesSpec
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { team_id: string } } & { json: UpdatePrefsCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { team_id: string } } & { json: UpdatePrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { team_id: string } } & { json: UpdatePrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { team_id: string } } & { json: UpdatePrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/user': {
      $get:
        | { input: {}; output: UserProfileDTO; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $put:
        | {
            input: { json: UpdateUserCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UpdateUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: UpdateUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: UpdateUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: UpdateUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/user/auth-tokens': {
      $get:
        | { input: {}; output: UserToken[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/user/email/update': {
      $get: { input: {}; output: SuccessResponseBody; outputFormat: 'json'; status: 302 }
    }
  } & {
    '/user/orgs': {
      $get:
        | { input: {}; output: UserOrgDTO[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/user/password': {
      $put:
        | {
            input: { json: ChangeUserPasswordCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: ChangeUserPasswordCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ChangeUserPasswordCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ChangeUserPasswordCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: ChangeUserPasswordCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/user/preferences': {
      $get:
        | { input: {}; output: PreferencesSpec; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
      $patch:
        | {
            input: { json: PatchPrefsCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PatchPrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: PatchPrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PatchPrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { json: UpdatePrefsCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: UpdatePrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: UpdatePrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: UpdatePrefsCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/user/quotas': {
      $get:
        | { input: {}; output: QuotaDTO[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/user/revoke-auth-token': {
      $post:
        | {
            input: { json: RevokeAuthTokenCmd }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RevokeAuthTokenCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: RevokeAuthTokenCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: RevokeAuthTokenCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: RevokeAuthTokenCmd }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/user/stars/dashboard/uid/:dashboard_uid': {
      $delete:
        | {
            input: { param: { dashboard_uid: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboard_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboard_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboard_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dashboard_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { dashboard_uid: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboard_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboard_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboard_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { dashboard_uid: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/user/teams': {
      $get:
        | { input: {}; output: TeamDTO[]; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/user/using/:org_id': {
      $post:
        | {
            input: { param: { org_id: unknown } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { org_id: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users': {
      $get:
        | {
            input: { query: { perpage?: unknown; page?: unknown } }
            output: UserSearchHitDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { perpage?: unknown; page?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { perpage?: unknown; page?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { perpage?: unknown; page?: unknown } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/lookup': {
      $get:
        | {
            input: { query: { loginOrEmail: string } }
            output: UserProfileDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { loginOrEmail: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { loginOrEmail: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { loginOrEmail: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { loginOrEmail: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/search': {
      $get:
        | { input: {}; output: SearchUserQueryResult; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 404 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/users/:user_id': {
      $get:
        | {
            input: { param: { user_id: string } }
            output: UserProfileDTO
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { user_id: string } } & { json: UpdateUserCommand }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } } & { json: UpdateUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } } & { json: UpdateUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } } & { json: UpdateUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } } & { json: UpdateUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { user_id: string } } & { json: UpdateUserCommand }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_id/orgs': {
      $get:
        | {
            input: { param: { user_id: string } }
            output: UserOrgDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:user_id/teams': {
      $get:
        | {
            input: { param: { user_id: string } }
            output: TeamDTO[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { user_id: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/provisioning/alert-rules': {
      $get:
        | { input: {}; output: ProvisionedAlertRules; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ForbiddenError; outputFormat: 'json'; status: 403 }
      $post:
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: ProvisionedAlertRule }
            output: ProvisionedAlertRule
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: ProvisionedAlertRule }
            output: ValidationError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: ProvisionedAlertRule }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/provisioning/alert-rules/export': {
      $get:
        | {
            input: {
              query: {
                download?: string
                format?: 'yaml' | 'json' | 'hcl'
                folderUid?: unknown
                group?: string
                ruleUid?: string
              }
            }
            output: AlertingFileExport
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                download?: string
                format?: 'yaml' | 'json' | 'hcl'
                folderUid?: unknown
                group?: string
                ruleUid?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                download?: string
                format?: 'yaml' | 'json' | 'hcl'
                folderUid?: unknown
                group?: string
                ruleUid?: string
              }
            }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                download?: string
                format?: 'yaml' | 'json' | 'hcl'
                folderUid?: unknown
                group?: string
                ruleUid?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: {
              query: {
                download?: string
                format?: 'yaml' | 'json' | 'hcl'
                folderUid?: unknown
                group?: string
                ruleUid?: string
              }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/provisioning/alert-rules/:UID': {
      $delete:
        | {
            input: { param: { UID: string } } & { header: { 'X-Disable-Provenance'?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { UID: string } } & { header: { 'X-Disable-Provenance'?: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
      $get:
        | {
            input: { param: { UID: string } }
            output: ProvisionedAlertRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { UID: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | { input: { param: { UID: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { UID: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: ProvisionedAlertRule
            }
            output: ProvisionedAlertRule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { UID: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: ProvisionedAlertRule
            }
            output: ValidationError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { UID: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: ProvisionedAlertRule
            }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/provisioning/alert-rules/:UID/export': {
      $get:
        | {
            input: { param: { UID: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: AlertingFileExport
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { UID: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { UID: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { UID: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { UID: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/provisioning/contact-points': {
      $get:
        | {
            input: { query: { name?: string } }
            output: ContactPoints
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: EmbeddedContactPoint }
            output: EmbeddedContactPoint
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: EmbeddedContactPoint }
            output: ValidationError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: EmbeddedContactPoint }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: EmbeddedContactPoint }
            output: PublicError
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/v1/provisioning/contact-points/export': {
      $get:
        | {
            input: {
              query: {
                download?: string
                format?: 'yaml' | 'json' | 'hcl'
                decrypt?: string
                name?: string
              }
            }
            output: AlertingFileExport
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                download?: string
                format?: 'yaml' | 'json' | 'hcl'
                decrypt?: string
                name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              query: {
                download?: string
                format?: 'yaml' | 'json' | 'hcl'
                decrypt?: string
                name?: string
              }
            }
            output: PermissionDenied
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                download?: string
                format?: 'yaml' | 'json' | 'hcl'
                decrypt?: string
                name?: string
              }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/v1/provisioning/contact-points/:UID': {
      $delete:
        | { input: { param: { UID: string } }; output: {}; outputFormat: string; status: 202 }
        | {
            input: { param: { UID: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { UID: string } }
            output: PublicError
            outputFormat: 'json'
            status: 409
          }
      $put:
        | {
            input: { param: { UID: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: EmbeddedContactPoint
            }
            output: Ack
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { UID: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: EmbeddedContactPoint
            }
            output: ValidationError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { UID: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: EmbeddedContactPoint
            }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { UID: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: EmbeddedContactPoint
            }
            output: PublicError
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/v1/provisioning/folder/:FolderUID/rule-groups/:Group': {
      $delete:
        | {
            input: { param: { FolderUID: string; Group: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { FolderUID: string; Group: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { FolderUID: string; Group: string } }
            output: NotFound
            outputFormat: 'json'
            status: 404
          }
      $get:
        | {
            input: { param: { FolderUID: string; Group: string } }
            output: AlertRuleGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { FolderUID: string; Group: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { FolderUID: string; Group: string } }
            output: {}
            outputFormat: string
            status: 404
          }
      $put:
        | {
            input: { param: { FolderUID: string; Group: string } } & {
              header: { 'X-Disable-Provenance'?: string }
            } & { json: AlertRuleGroup }
            output: AlertRuleGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { FolderUID: string; Group: string } } & {
              header: { 'X-Disable-Provenance'?: string }
            } & { json: AlertRuleGroup }
            output: ValidationError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { FolderUID: string; Group: string } } & {
              header: { 'X-Disable-Provenance'?: string }
            } & { json: AlertRuleGroup }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/v1/provisioning/folder/:FolderUID/rule-groups/:Group/export': {
      $get:
        | {
            input: { param: { FolderUID: string; Group: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: AlertingFileExport
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { FolderUID: string; Group: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { FolderUID: string; Group: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { FolderUID: string; Group: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { FolderUID: string; Group: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: {}
            outputFormat: string
            status: 404
          }
    }
  } & {
    '/v1/provisioning/mute-timings': {
      $get:
        | { input: {}; output: MuteTimings; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ForbiddenError; outputFormat: 'json'; status: 403 }
      $post:
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: MuteTimeInterval }
            output: MuteTimeInterval
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: MuteTimeInterval }
            output: ValidationError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: MuteTimeInterval }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: MuteTimeInterval }
            output: PublicError
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/v1/provisioning/mute-timings/export': {
      $get:
        | {
            input: { query: { download?: string; format?: 'yaml' | 'json' | 'hcl' } }
            output: AlertingFileExport
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { download?: string; format?: 'yaml' | 'json' | 'hcl' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { query: { download?: string; format?: 'yaml' | 'json' | 'hcl' } }
            output: PermissionDenied
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { download?: string; format?: 'yaml' | 'json' | 'hcl' } }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/v1/provisioning/mute-timings/:name': {
      $delete:
        | {
            input: { param: { name: string } } & { query: { version?: string } } & {
              header: { 'X-Disable-Provenance'?: string }
            }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & { query: { version?: string } } & {
              header: { 'X-Disable-Provenance'?: string }
            }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { query: { version?: string } } & {
              header: { 'X-Disable-Provenance'?: string }
            }
            output: PublicError
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { name: string } }
            output: MuteTimeInterval
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | { input: { param: { name: string } }; output: {}; outputFormat: string; status: 404 }
      $put:
        | {
            input: { param: { name: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: MuteTimeInterval
            }
            output: MuteTimeInterval
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: MuteTimeInterval
            }
            output: ValidationError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: MuteTimeInterval
            }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: MuteTimeInterval
            }
            output: PublicError
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/v1/provisioning/mute-timings/:name/export': {
      $get:
        | {
            input: { param: { name: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: AlertingFileExport
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { name: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: PermissionDenied
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & {
              query: { download?: string; format?: 'yaml' | 'json' | 'hcl' }
            }
            output: {}
            outputFormat: string
            status: 403
          }
    }
  } & {
    '/v1/provisioning/policies': {
      $delete:
        | { input: {}; output: Ack; outputFormat: 'json'; status: 202 }
        | { input: {}; output: ForbiddenError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: PublicError; outputFormat: 'json'; status: 409 }
      $get:
        | { input: {}; output: Route; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ForbiddenError; outputFormat: 'json'; status: 403 }
      $put:
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: Route }
            output: Ack
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: Route }
            output: ValidationError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: Route }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Disable-Provenance'?: string } } & { json: Route }
            output: PublicError
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/v1/provisioning/policies/export': {
      $get:
        | { input: {}; output: AlertingFileExport; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: ForbiddenError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: {}; outputFormat: string; status: 403 }
        | { input: {}; output: NotFound; outputFormat: 'json'; status: 404 }
        | { input: {}; output: {}; outputFormat: string; status: 404 }
    }
  } & {
    '/v1/provisioning/templates': {
      $get:
        | { input: {}; output: NotificationTemplates; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ForbiddenError; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v1/provisioning/templates/:name': {
      $delete:
        | {
            input: { param: { name: string } } & { query: { version?: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { name: string } } & { query: { version?: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { query: { version?: string } }
            output: PublicError
            outputFormat: 'json'
            status: 409
          }
      $get:
        | {
            input: { param: { name: string } }
            output: NotificationTemplate
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string } }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } }
            output: PublicError
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { name: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: NotificationTemplateContent
            }
            output: NotificationTemplate
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: NotificationTemplateContent
            }
            output: PublicError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: NotificationTemplateContent
            }
            output: ForbiddenError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { name: string } } & { header: { 'X-Disable-Provenance'?: string } } & {
              json: NotificationTemplateContent
            }
            output: PublicError
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/v1/sso-settings': {
      $get:
        | {
            input: {}
            output: {
              id?: string
              provider?: string
              settings?: { [key: string]: any }
              source?: string
            }[]
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponseBody; outputFormat: 'json'; status: 403 }
    }
  } & {
    '/v1/sso-settings/:key': {
      $delete:
        | {
            input: { param: { key: string } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { key: string } }
            output: {
              id?: string
              provider?: string
              settings?: { [key: string]: any }
              source?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { key: string } } & { json: { settings?: { [key: string]: any } } }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { key: string } } & { json: { settings?: { [key: string]: any } } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key: string } } & { json: { settings?: { [key: string]: any } } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { key: string } } & { json: { settings?: { [key: string]: any } } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string } } & { json: { settings?: { [key: string]: any } } }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { key: string } } & {
              json: { id?: string; provider?: string; settings?: { [key: string]: any } }
            }
            output: SuccessResponseBody
            outputFormat: 'json'
            status: 204
          }
        | {
            input: { param: { key: string } } & {
              json: { id?: string; provider?: string; settings?: { [key: string]: any } }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { key: string } } & {
              json: { id?: string; provider?: string; settings?: { [key: string]: any } }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { key: string } } & {
              json: { id?: string; provider?: string; settings?: { [key: string]: any } }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { key: string } } & {
              json: { id?: string; provider?: string; settings?: { [key: string]: any } }
            }
            output: ErrorResponseBody
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
