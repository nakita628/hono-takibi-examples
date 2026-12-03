type WhoamiOrganization = { organizationId: string; organizationName: string }
type WhoamiUser = {
  actorType: 'user'
  userId: string
  email: string
  name: string
  organizations: WhoamiOrganization[]
}
type WhoamiApiKey = { actorType: 'apiKey'; keyId: string; name: string; organizationId: string }
type Whoami = WhoamiUser | WhoamiApiKey
type OrganizationPrivateEndpoint = {
  id?: string
  description?: string
  cloudProvider?: 'gcp' | 'aws' | 'azure'
  region?:
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-southeast-2'
    | 'ca-central-1'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'il-central-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'us-west-2'
    | 'us-east1'
    | 'us-central1'
    | 'europe-west2'
    | 'europe-west4'
    | 'asia-southeast1'
    | 'asia-northeast1'
    | 'eastus'
    | 'eastus2'
    | 'westus3'
    | 'germanywestcentral'
    | 'centralus'
}
type ByocConfig = {
  id?: string
  state?: string
  accountId?: string
  accountName?: string
  regionId?:
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-southeast-2'
    | 'ca-central-1'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'il-central-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'us-west-2'
    | 'us-east1'
    | 'us-central1'
    | 'europe-west2'
    | 'europe-west4'
    | 'asia-southeast1'
    | 'asia-northeast1'
    | 'eastus'
    | 'eastus2'
    | 'westus3'
    | 'germanywestcentral'
    | 'centralus'
  cloudProvider?: 'gcp' | 'aws' | 'azure'
  displayName?: string
  accessModel?: string
}
type OrganizationCapabilities = { snapshots?: boolean }
type Organization = {
  id?: string
  createdAt?: string
  name?: string
  privateEndpoints?: OrganizationPrivateEndpoint[]
  byocConfig?: ByocConfig[]
  enableCoreDumps?: boolean
  isPciEnabled?: boolean
  hipaaContractStatus?: string
  capabilities?: OrganizationCapabilities
  knowledgeBasedAiSupportEnabled?: boolean
  aiDataUseForProductImprovementEnabled?: boolean
}
type OrganizationPatchPrivateEndpoint = {
  id?: string
  description?: string
  cloudProvider?: 'gcp' | 'aws' | 'azure'
  region?:
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-southeast-2'
    | 'ca-central-1'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'il-central-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'us-west-2'
    | 'us-east1'
    | 'us-central1'
    | 'europe-west2'
    | 'europe-west4'
    | 'asia-southeast1'
    | 'asia-northeast1'
    | 'eastus'
    | 'eastus2'
    | 'westus3'
    | 'germanywestcentral'
    | 'centralus'
}
type OrganizationPrivateEndpointsPatch = {
  add?: OrganizationPatchPrivateEndpoint[]
  remove?: OrganizationPatchPrivateEndpoint[]
}
type OrganizationPatchRequest = {
  name?: string
  privateEndpoints?: OrganizationPrivateEndpointsPatch
  enableCoreDumps?: boolean
  isPciEnabled?: boolean
}
type PrometheusDiscoveryLabels = {
  __scheme__?: string
  __metrics_path__?: string
  __param_filtered_metrics?: string
  clickhouse_org_id?: string
  clickhouse_service_id?: string
  clickhouse_discovery_service_name?: string
  __meta_clickhouse_region?: string
  __meta_clickhouse_provider?: string
}
type PrometheusDiscoveryTargetGroup = { targets?: string[]; labels?: PrometheusDiscoveryLabels }
type RBACPolicyTags = { grants?: string[]; roleV2?: 'sql-console-readonly' | 'sql-console-admin' }
type RBACPolicy = {
  id?: string
  roleId?: string
  tenantId?: string
  allowDeny?: 'ALLOW' | 'DENY'
  permissions?: string[]
  resources?: string[]
  tags?: RBACPolicyTags
}
type RBACRole = {
  id?: string
  tenantId?: string
  ownerId?: string
  name?: string
  type?: 'system' | 'custom'
  actors?: string[]
  policies?: RBACPolicy[]
  createdAt?: string
  updatedAt?: string
}
type RBACPolicyCreateRequest = {
  allowDeny: 'ALLOW' | 'DENY'
  permissions: string[]
  resources: string[]
  tags?: RBACPolicyTags
}
type RoleCreateRequest = { name: string; actors: string[]; policies: RBACPolicyCreateRequest[] }
type RoleUpdateRequest = { name?: string; actors?: string[]; policies?: RBACPolicyCreateRequest[] }
type OrganizationQuota = {
  quotaCode:
    | 'services-per-organization'
    | 'postgres-services-per-organization'
    | 'replicas-per-warehouse'
    | 'api-keys-per-organization'
  name: string
  description: string
  scope: 'organization' | 'warehouse'
  value: number
  usage?: number
  adjustable: boolean
}
type ServiceProfile = { profile?: string; cpuCores?: number; memoryGi?: number }
type PublicPreview = {
  id: string
  name: string
  description: string
  docsUrl: string
  enabled: boolean
  canToggle: boolean
}
type PublicPreviewPatchRequest = { enabled: boolean }
type ServiceEndpoint = {
  protocol?: 'https' | 'nativesecure' | 'mysql'
  host?: string
  port?: number
  username?: string | null
}
type IpAccessListEntry = { source?: string; description?: string }
type ResourceTagsV1 = { key: string; value?: string }
type ScalingScheduleEntry = {
  id: string
  name: string
  weekdays: number[]
  startHourUtc: number
  endHourUtc: number
  autoscalingMode: 'vertical' | 'horizontal'
  minReplicaMemoryGb?: number
  maxReplicaMemoryGb?: number
  minReplicas?: number
  maxReplicas?: number
  idleScaling?: boolean
  idleTimeoutMinutes?: number
  isActiveNow: boolean
}
type ScalingScheduleBaseConfig = {
  autoscalingMode?: 'vertical' | 'horizontal'
  minReplicaMemoryGb?: number
  maxReplicaMemoryGb?: number
  minReplicas?: number
  maxReplicas?: number
  idleScaling?: boolean
  idleTimeoutMinutes?: number
}
type ScalingSchedule = {
  entries: ScalingScheduleEntry[]
  baseConfig: ScalingScheduleBaseConfig
  activeEntryId?: string
}
type CurrentScaling = {
  effectiveAutoscalingMode?: 'vertical' | 'horizontal'
  effectiveMinReplicaMemoryGb?: number
  effectiveMaxReplicaMemoryGb?: number
  effectiveMinReplicas?: number
  effectiveMaxReplicas?: number
  effectiveIdleScaling?: boolean
  effectiveIdleTimeoutMinutes?: number
  activeEntryId?: string
}
type Service = {
  id?: string
  name?: string
  provider?: 'aws' | 'gcp' | 'azure'
  region?:
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-southeast-2'
    | 'ca-central-1'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'il-central-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'us-west-2'
    | 'us-east1'
    | 'us-central1'
    | 'europe-west2'
    | 'europe-west4'
    | 'asia-southeast1'
    | 'asia-northeast1'
    | 'eastus'
    | 'eastus2'
    | 'westus3'
    | 'germanywestcentral'
    | 'centralus'
  state?:
    | 'starting'
    | 'stopping'
    | 'terminating'
    | 'softdeleting'
    | 'awaking'
    | 'partially_running'
    | 'provisioning'
    | 'running'
    | 'stopped'
    | 'terminated'
    | 'softdeleted'
    | 'degraded'
    | 'failed'
    | 'idle'
  clickhouseVersion?: string
  endpoints?: ServiceEndpoint[]
  tier?:
    | 'development'
    | 'production'
    | 'dedicated_high_mem'
    | 'dedicated_high_cpu'
    | 'dedicated_standard'
    | 'dedicated_standard_n2d_standard_4'
    | 'dedicated_standard_n2d_standard_8'
    | 'dedicated_standard_n2d_standard_32'
    | 'dedicated_standard_n2d_standard_128'
    | 'dedicated_standard_n2d_standard_32_16SSD'
    | 'dedicated_standard_n2d_standard_64_24SSD'
  minTotalMemoryGb?: number
  maxTotalMemoryGb?: number
  minReplicaMemoryGb?: number
  maxReplicaMemoryGb?: number
  numReplicas?: number
  minReplicas?: number
  maxReplicas?: number
  autoscalingMode: 'vertical' | 'horizontal'
  replicaMemoryGb?: number
  idleScaling?: boolean
  idleTimeoutMinutes?: number
  ipAccessList?: IpAccessListEntry[]
  createdAt?: string
  encryptionKey?: string
  encryptionAssumedRoleIdentifier?: string
  iamRole?: string
  privateEndpointIds?: string[]
  availablePrivateEndpointIds?: string[]
  dataWarehouseId?: string
  isPrimary?: boolean
  isReadonly?: boolean
  releaseChannel?: 'slow' | 'default' | 'fast'
  byocId?: string
  hasTransparentDataEncryption?: boolean
  profile?: string
  transparentDataEncryptionKeyId?: string
  encryptionRoleId?: string
  complianceType?: 'hipaa' | 'pci'
  tags?: ResourceTagsV1[]
  enableCoreDumps?: boolean
  deletionProtection?: boolean
  scalingSchedule?: ScalingSchedule
  currentScaling: CurrentScaling
}
type BackupEncryptionConfig = { [key: string]: unknown }
type ServiceEndpointChange = { protocol?: 'mysql'; enabled?: boolean }
type ServicePostRequest = {
  name: string
  provider: 'aws' | 'gcp' | 'azure'
  region:
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-southeast-2'
    | 'ca-central-1'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'il-central-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'us-west-2'
    | 'us-east1'
    | 'us-central1'
    | 'europe-west2'
    | 'europe-west4'
    | 'asia-southeast1'
    | 'asia-northeast1'
    | 'eastus'
    | 'eastus2'
    | 'westus3'
    | 'germanywestcentral'
    | 'centralus'
  tier?: 'development' | 'production'
  ipAccessList: IpAccessListEntry[]
  minTotalMemoryGb?: number
  maxTotalMemoryGb?: number
  autoscalingMode?: 'vertical' | 'horizontal'
  minReplicaMemoryGb?: number
  maxReplicaMemoryGb?: number
  numReplicas?: number
  minReplicas?: number
  maxReplicas?: number
  idleScaling?: boolean
  idleTimeoutMinutes?: number
  isReadonly?: boolean
  dataWarehouseId?: string
  backupId?: string
  backupEncryptionConfig?: BackupEncryptionConfig
  privateEndpointIds?: string[]
  privatePreviewTermsChecked?: boolean
  releaseChannel?: 'slow' | 'default' | 'fast'
  byocId?: string
  hasTransparentDataEncryption?: boolean
  endpoints?: ServiceEndpointChange[]
  profile?: string
  complianceType?: 'hipaa' | 'pci'
  tags?: ResourceTagsV1[]
  enableCoreDumps?: boolean
  deletionProtection?: boolean
}
type ServicePostResponse = { service?: Service; password?: string }
type IpAccessListPatch = { add?: IpAccessListEntry[]; remove?: IpAccessListEntry[] }
type InstancePrivateEndpointsPatch = { add?: string[]; remove?: string[] }
type InstanceTagsPatch = { add?: ResourceTagsV1[]; remove?: ResourceTagsV1[] }
type ServicePatchRequest = {
  name?: string
  ipAccessList?: IpAccessListPatch
  privateEndpointIds?: InstancePrivateEndpointsPatch
  releaseChannel?: 'slow' | 'default' | 'fast'
  endpoints?: ServiceEndpointChange[]
  transparentDataEncryptionKeyId?: string
  tags?: InstanceTagsPatch
  enableCoreDumps?: boolean
  deletionProtection?: boolean
}
type PrivateEndpointConfig = { endpointServiceId?: string; privateDnsHostname?: string }
type ServiceQueryAPIEndpoint = {
  id?: string
  openApiKeys?: string[]
  roles?: ('sql_console_read_only' | 'sql_console_admin')[]
  allowedOrigins?: string
}
type InstanceServiceQueryApiEndpointsPostRequest = {
  roles: ('sql_console_read_only' | 'sql_console_admin')[]
  openApiKeys: string[]
  allowedOrigins?: string
}
type ServiceStatePatchRequest = { command: 'start' | 'stop' | 'awake' }
type ServiceScalingPatchRequest = {
  minTotalMemoryGb?: number
  maxTotalMemoryGb?: number
  numReplicas?: number
  idleScaling?: boolean
  idleTimeoutMinutes?: number
}
type ServiceReplicaScalingPatchRequest = {
  minReplicaMemoryGb?: number
  maxReplicaMemoryGb?: number
  autoscalingMode?: 'vertical' | 'horizontal'
  numReplicas?: number
  minReplicas?: number
  maxReplicas?: number
  idleScaling?: boolean
  idleTimeoutMinutes?: number
  profile?: string
}
type ServiceScalingPatchResponse = {
  id?: string
  name?: string
  provider?: 'aws' | 'gcp' | 'azure'
  region?:
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-southeast-2'
    | 'ca-central-1'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'il-central-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'us-west-2'
    | 'us-east1'
    | 'us-central1'
    | 'europe-west2'
    | 'europe-west4'
    | 'asia-southeast1'
    | 'asia-northeast1'
    | 'eastus'
    | 'eastus2'
    | 'westus3'
    | 'germanywestcentral'
    | 'centralus'
  state?:
    | 'starting'
    | 'stopping'
    | 'terminating'
    | 'softdeleting'
    | 'awaking'
    | 'partially_running'
    | 'provisioning'
    | 'running'
    | 'stopped'
    | 'terminated'
    | 'softdeleted'
    | 'degraded'
    | 'failed'
    | 'idle'
  clickhouseVersion?: string
  endpoints?: ServiceEndpoint[]
  tier?:
    | 'development'
    | 'production'
    | 'dedicated_high_mem'
    | 'dedicated_high_cpu'
    | 'dedicated_standard'
    | 'dedicated_standard_n2d_standard_4'
    | 'dedicated_standard_n2d_standard_8'
    | 'dedicated_standard_n2d_standard_32'
    | 'dedicated_standard_n2d_standard_128'
    | 'dedicated_standard_n2d_standard_32_16SSD'
    | 'dedicated_standard_n2d_standard_64_24SSD'
  minTotalMemoryGb?: number
  maxTotalMemoryGb?: number
  minReplicaMemoryGb?: number
  maxReplicaMemoryGb?: number
  numReplicas?: number
  minReplicas?: number
  maxReplicas?: number
  autoscalingMode: 'vertical' | 'horizontal'
  replicaMemoryGb?: number
  idleScaling?: boolean
  idleTimeoutMinutes?: number
  ipAccessList?: IpAccessListEntry[]
  createdAt?: string
  encryptionKey?: string
  encryptionAssumedRoleIdentifier?: string
  iamRole?: string
  privateEndpointIds?: string[]
  availablePrivateEndpointIds?: string[]
  dataWarehouseId?: string
  isPrimary?: boolean
  isReadonly?: boolean
  releaseChannel?: 'slow' | 'default' | 'fast'
  byocId?: string
  hasTransparentDataEncryption?: boolean
  profile?: string
  transparentDataEncryptionKeyId?: string
  encryptionRoleId?: string
  complianceType?: 'hipaa' | 'pci'
  tags?: ResourceTagsV1[]
  enableCoreDumps?: boolean
  deletionProtection?: boolean
  scalingSchedule?: ScalingSchedule
  currentScaling: CurrentScaling
}
type ServicePasswordPatchRequest = { newPasswordHash?: string; newDoubleSha1Hash?: string }
type ServicePasswordPatchResponse = { password?: string }
type ServicPrivateEndpointePostRequest = { id: string; description?: string }
type InstancePrivateEndpoint = {
  id?: string
  description?: string
  cloudProvider?: 'gcp' | 'aws' | 'azure'
  region?:
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-southeast-2'
    | 'ca-central-1'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'il-central-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'us-west-2'
    | 'us-east1'
    | 'us-central1'
    | 'europe-west2'
    | 'europe-west4'
    | 'asia-southeast1'
    | 'asia-northeast1'
    | 'eastus'
    | 'eastus2'
    | 'westus3'
    | 'germanywestcentral'
    | 'centralus'
}
type ScalingScheduleEntryRequest = {
  name: string
  weekdays: number[]
  startHourUtc: number
  endHourUtc: number
  autoscalingMode?: 'vertical' | 'horizontal'
  minReplicaMemoryGb?: number
  maxReplicaMemoryGb?: number
  numReplicas?: number
  minReplicas?: number
  maxReplicas?: number
  idleScaling?: boolean
  idleTimeoutMinutes?: number
}
type ScalingSchedulePostRequest = { entries: ScalingScheduleEntryRequest[] }
type UpgradeWindow = { weekday: number; startHourUtc: 0 | 6 | 12 | 18; duration: 6 }
type UpgradeWindowPutRequest = { weekday: number; startHourUtc: 0 | 6 | 12 | 18 }
type JwtProvider = {
  name: string
  issuer: string
  audience: string
  jwksUrl: string
  rolesClaim?: string
}
type JwtProviderPostRequest = {
  name: string
  issuer: string
  audience: string
  jwksUrl: string
  rolesClaim?: string
}
type JwtProviderPutRequest = {
  issuer: string
  audience: string
  jwksUrl: string
  rolesClaim?: string
}
type ServiceClickhouseSettingValue = string | number
type ServiceClickhouseSetting = { name?: string; value?: ServiceClickhouseSettingValue }
type ServiceClickhouseSettingsList = { settings?: ServiceClickhouseSetting[] }
type ServiceClickhouseSettingsMap = { [key: string]: ServiceClickhouseSettingValue }
type ServiceClickhouseSettingsPatchRequest = {
  settings?: ServiceClickhouseSettingsMap
  resetSettings?: string[]
}
type ServiceClickhouseSettingWarning = { name?: string; message?: string }
type ServiceClickhouseSettingsPatchResponse = {
  settings?: ServiceClickhouseSettingsMap
  warnings?: ServiceClickhouseSettingWarning[]
}
type ServiceClickhouseSettingSchemaEntry = {
  name?: string
  type?: string
  description?: string
  enum?: number[]
  warning?: string
  deprecationNotice?: string
  example?: string
}
type ServiceClickhouseSettingsSchema = { settings?: ServiceClickhouseSettingSchemaEntry[] }
type ServiceClickhouseSettingDeleteResponse = { warnings?: ServiceClickhouseSettingWarning[] }
type AwsBackupBucketProperties = {
  bucketProvider?: 'AWS'
  bucketPath?: string
  iamRoleArn?: string
  iamRoleSessionName?: string
  iamRoleExternalId?: string
}
type GcpBackupBucketProperties = {
  bucketProvider?: 'GCP'
  bucketPath?: string
  accessKeyId?: string
}
type AzureBackupBucketProperties = { bucketProvider?: 'AZURE'; containerName?: string }
type Backup = {
  id?: string
  status?: 'done' | 'error' | 'in_progress'
  serviceId?: string
  startedAt?: string
  finishedAt?: string
  sizeInBytes?: number
  durationInSeconds?: number
  type?: 'full' | 'incremental'
  backupName?: string
  bucket?: AwsBackupBucketProperties | GcpBackupBucketProperties | AzureBackupBucketProperties
}
type Snapshot = {
  id?: string
  status?: 'done' | 'error' | 'in_progress' | 'throttled'
  serviceId?: string
  startedAt?: string
  finishedAt?: string
  sizeInBytes?: number
  durationInSeconds?: number
  type?: 'full'
  backupName?: string
  bucket?: AwsBackupBucketProperties | GcpBackupBucketProperties | AzureBackupBucketProperties
}
type BackupConfiguration = {
  backupPeriodInHours?: number
  backupRetentionPeriodInHours?: number
  backupStartTime?: string
}
type BackupConfigurationPatchRequest = {
  backupPeriodInHours?: number | null
  backupRetentionPeriodInHours?: number | null
  backupStartTime?: string | null
}
type SnapshotConfiguration = { enabled?: boolean; gap?: number; timeFrame?: number }
type SnapshotConfigurationPatchRequest = { enabled?: boolean; gap?: number; timeFrame?: number }
type ReplicaAwareRouting = { httpEnabled: boolean; nativeEnabled: boolean }
type ReplicaAwareRoutingPatchRequest = { httpEnabled?: boolean; nativeEnabled?: boolean }
type AwsBackupBucket = {
  id?: string
  bucketProvider?: 'AWS'
  bucketPath?: string
  iamRoleArn?: string
  iamRoleSessionName?: string
  iamRoleExternalId?: string
}
type GcpBackupBucket = {
  id?: string
  bucketProvider?: 'GCP'
  bucketPath?: string
  accessKeyId?: string
}
type AzureBackupBucket = { id?: string; bucketProvider?: 'AZURE'; containerName?: string }
type BackupBucket = AwsBackupBucket | GcpBackupBucket | AzureBackupBucket
type AwsBackupBucketPostRequestV1 = {
  bucketProvider?: 'AWS'
  bucketPath?: string
  iamRoleArn?: string
  iamRoleSessionName?: string
  iamRoleExternalId?: string
}
type GcpBackupBucketPostRequestV1 = {
  bucketProvider?: 'GCP'
  bucketPath?: string
  accessKeyId?: string
  secretAccessKey?: string
}
type AzureBackupBucketPostRequestV1 = {
  bucketProvider?: 'AZURE'
  containerName?: string
  connectionString?: string
}
type BackupBucketPostRequest =
  | AwsBackupBucketPostRequestV1
  | GcpBackupBucketPostRequestV1
  | AzureBackupBucketPostRequestV1
type AwsBackupBucketPatchRequestV1 = {
  bucketProvider?: 'AWS'
  bucketPath?: string
  iamRoleArn?: string
  iamRoleSessionName?: string | null
  iamRoleExternalId?: string | null
}
type GcpBackupBucketPatchRequestV1 = {
  bucketProvider?: 'GCP'
  bucketPath?: string
  accessKeyId?: string
  secretAccessKey?: string
}
type AzureBackupBucketPatchRequestV1 = {
  bucketProvider?: 'AZURE'
  containerName?: string
  connectionString?: string
}
type BackupBucketPatchRequest =
  | AwsBackupBucketPatchRequestV1
  | GcpBackupBucketPatchRequestV1
  | AzureBackupBucketPatchRequestV1
type AssignedRole = { roleId?: string; roleName?: string; roleType?: 'system' | 'custom' }
type ApiKey = {
  id?: string
  name?: string
  state?: 'enabled' | 'disabled'
  roles?: ('admin' | 'developer' | 'query_endpoints')[]
  assignedRoles?: AssignedRole[]
  keySuffix?: string
  createdAt?: string
  expireAt?: string | null
  usedAt?: string
  ipAccessList?: IpAccessListEntry[]
}
type ApiKeyHashData = { keyIdHash?: string; keyIdSuffix?: string; keySecretHash?: string }
type ApiKeyPostRequest = {
  name: string
  expireAt?: string | null
  state?: 'enabled' | 'disabled'
  hashData?: ApiKeyHashData
  roles?: ('admin' | 'developer' | 'query_endpoints')[]
  assignedRoleIds?: string[]
  ipAccessList?: IpAccessListEntry[]
}
type ApiKeyPostResponse = { key?: ApiKey; keyId?: string; keySecret?: string }
type ApiKeyPatchRequest = {
  name?: string
  roles?: ('admin' | 'developer' | 'query_endpoints')[]
  assignedRoleIds?: string[]
  expireAt?: string | null
  state?: 'enabled' | 'disabled'
  ipAccessList?: IpAccessListEntry[]
}
type Member = {
  userId?: string
  name?: string
  email?: string
  role?: 'admin' | 'developer'
  joinedAt?: string
  assignedRoles?: AssignedRole[]
}
type MemberPatchRequest = { role?: 'admin' | 'developer'; assignedRoleIds?: string[] }
type Invitation = {
  role?: 'admin' | 'developer'
  id?: string
  email?: string
  createdAt?: string
  expireAt?: string
  assignedRoles?: AssignedRole[]
}
type InvitationPostRequest = {
  email: string
  role?: 'admin' | 'developer'
  assignedRoleIds?: string[]
}
type Activity = {
  id?: string
  createdAt?: string
  type?: string
  actorType?: 'user' | 'support' | 'system' | 'api'
  actorId?: string
  actorDetails?: string
  actorIpAddress?: string
  organizationId?: string
  serviceId?: string
  userAgent?: string
  targetKeyId?: string
  keyUpdateType?:
    | 'created'
    | 'deleted'
    | 'name-changed'
    | 'role-changed'
    | 'state-changed'
    | 'date-changed'
    | 'ip-access-list-changed'
    | 'org-role-changed'
    | 'default-service-role-changed'
    | 'service-role-changed'
    | 'roles-v2-changed'
  targetRoleIds?: string[]
  targetRoleNames?: string[]
  targetActorIds?: string[]
  targetResourceIds?: string[]
  deletionProtectionBypassed?: boolean
}
type Notification = {
  id: string
  type: string
  severity: string
  resourceType: string
  resourceId: string
  resourceName?: string
  createdAt: string
  title: string
  description: string
}
type NotificationType = {
  name: string
  title: string
  description?: string
  category: string
  severity: 'info' | 'warning' | 'critical'
  resourceType: string
  isConfigurable: boolean
  isAvailable: boolean
}
type NotificationSetting = {
  type: string
  resourceType: string
  resourceId: string
  channelType: string
  effect: string
}
type NotificationSettingRule = {
  effect: string
  notifications: string[]
  resources: string[]
  channels?: string[]
}
type MemberNotificationSettingsPatchRequest = { rules: NotificationSettingRule[] }
type MemberNotificationSettingsPatchResponse = { settings: NotificationSetting[] }
type UsageCostMetrics = {
  storageCHC?: number
  backupCHC?: number
  computeCHC?: number
  dataTransferCHC?: number
  initialLoadCHC?: number
  publicDataTransferCHC?: number
  interRegionTier1DataTransferCHC?: number
  interRegionTier2DataTransferCHC?: number
  interRegionTier3DataTransferCHC?: number
  interRegionTier4DataTransferCHC?: number
}
type UsageCostRecord = {
  dataWarehouseId?: string
  serviceId?: string | null
  date?: string
  entityType?: 'datawarehouse' | 'service' | 'clickpipe'
  entityId?: string
  entityName?: string
  metrics?: UsageCostMetrics
  totalCHC?: number
  locked?: boolean
}
type UsageCost = { grandTotalCHC?: number; costs?: UsageCostRecord[] }
type ObservabilityUsageCostMetric = {
  metric?: string
  unit?: string
  usage?: number
  unitPriceCHC?: number
  totalCHC?: number
}
type ObservabilityUsageCostRecord = {
  date?: string
  entityId?: string
  entityName?: string
  cloudProvider?: string
  metrics?: ObservabilityUsageCostMetric[]
  totalCHC?: number
  locked?: boolean
}
type ObservabilityUsageCost = { grandTotalCHC?: number; costs?: ObservabilityUsageCostRecord[] }
type InferenceUsageCostMetric = {
  metric?: string
  tokensMillions?: number
  pricePerMillionTokensCHC?: number
  totalCHC?: number
}
type InferenceUsageCostRecord = {
  date?: string
  provider?: string
  model?: string
  modelName?: string
  metrics?: InferenceUsageCostMetric[]
  totalCHC?: number
  locked?: boolean
}
type InferenceUsageCost = { grandTotalCHC?: number; costs?: InferenceUsageCostRecord[] }
type ActiveBalance = {
  id?: string
  remainingPrepaidCredits?: number
  totalAmount?: number
  amountSpent?: number
  startDate?: string
  expirationDate?: string
}
type ActiveBalances = { totalRemainingPrepaidCredits?: number; prepaidBalances?: ActiveBalance[] }
type CreditBalance = {
  id?: string
  type?: 'prepaid' | 'trial'
  remainingCredits?: number
  totalAmount?: number
  amountSpent?: number
  startDate?: string
  expirationDate?: string
}
type CreditBalances = { totalRemainingCredits?: number; balances?: CreditBalance[] }
type ClickPipeScaling = {
  replicas?: number
  concurrency?: number
  replicaCpuMillicores?: number
  replicaMemoryGb?: number
}
type ClickPipeKafkaOffset = {
  strategy?: 'from_beginning' | 'from_latest' | 'from_timestamp'
  timestamp?: string | null
}
type ClickPipeKafkaConfluentSchemaRegistry = {
  type?: 'confluent'
  url: string
  authentication?: string
  caCertificate?: string | null
  tokenUrl?: string | null
  scope?: string | null
  audience?: string | null
}
type ClickPipeKafkaGlueSchemaRegistry = {
  type: 'glue'
  glueRegion: string
  glueRegistryName: string
  glueRoleArn?: string
}
type ClickPipeKafkaSchemaRegistry =
  | ClickPipeKafkaConfluentSchemaRegistry
  | ClickPipeKafkaGlueSchemaRegistry
type ClickPipeKafkaSource = {
  type?:
    | 'kafka'
    | 'redpanda'
    | 'msk'
    | 'gcmk'
    | 'confluent'
    | 'warpstream'
    | 'azureeventhub'
    | 'dokafka'
  format?: 'JSONEachRow' | 'Avro' | 'AvroConfluent' | 'Protobuf'
  brokers?: string
  topics?: string
  consumerGroup?: string | null
  authentication?:
    | 'PLAIN'
    | 'SCRAM-SHA-256'
    | 'SCRAM-SHA-512'
    | 'IAM_ROLE'
    | 'IAM_USER'
    | 'MUTUAL_TLS'
    | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
  iamRole?: string | null
  offset?: ClickPipeKafkaOffset | null
  schemaRegistry?: ClickPipeKafkaSchemaRegistry | null
  caCertificate?: string | null
  reversePrivateEndpointIds?: string[]
  exactlyOnce?: boolean | null
  tombstoneMode?: 'delete' | 'soft_delete' | null
}
type ClickPipeObjectStorageSource = {
  type?: 's3' | 'gcs' | 'dospaces' | 'azureblobstorage' | 'cloudflarer2' | 'ovhobjectstorage'
  format?:
    | 'JSONEachRow'
    | 'JSONAsObject'
    | 'CSV'
    | 'CSVWithNames'
    | 'TabSeparated'
    | 'TabSeparatedWithNames'
    | 'Parquet'
    | 'Avro'
  url?: string
  delimiter?: string | null
  skipFirstLines?: number
  compression?: 'none' | 'gzip' | 'gz' | 'brotli' | 'br' | 'xz' | 'LZMA' | 'zstd' | 'auto' | null
  isContinuous?: boolean | null
  queueUrl?: string | null
  skipInitialLoad?: boolean | null
  startAfter?: string | null
  authentication?: string | null
  iamRole?: string | null
  connectionString?: string | null
  path?: string | null
  azureContainerName?: string | null
}
type ClickPipeKinesisSchemaRegistry = {
  type: 'glue'
  glueRegion: string
  glueRegistryName: string
  glueRoleArn?: string | null
}
type ClickPipeKinesisSource = {
  format?: 'JSONEachRow' | 'Avro' | 'AvroConfluent' | 'Protobuf'
  streamName?: string
  region?: string
  useEnhancedFanOut?: boolean | null
  iteratorType?: 'TRIM_HORIZON' | 'LATEST' | 'AT_TIMESTAMP'
  timestamp?: number | null
  authentication?: 'IAM_ROLE' | 'IAM_USER'
  iamRole?: string | null
  schemaRegistry?: ClickPipeKinesisSchemaRegistry | null
}
type ClickPipePubSubSource = {
  format: 'JSONEachRow' | 'Avro' | 'Protobuf'
  projectId: string
  topic: string
  authentication: 'SERVICE_ACCOUNT' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
  seekType: 'latest' | 'earliest' | 'timestamp'
  seekTimestamp?: string | null
  filter?: string | null
  enableOrdering?: boolean | null
  ackDeadline?: number | null
}
type ClickPipePostgresPipeSettings = {
  syncIntervalSeconds?: number
  pullBatchSize?: number
  publicationName?: string
  replicationMode?: 'cdc' | 'snapshot' | 'cdc_only'
  replicationSlotName?: string
  allowNullableColumns?: boolean
  initialLoadParallelism?: number
  snapshotNumRowsPerPartition?: number
  snapshotNumberOfParallelTables?: number
  enableFailoverSlots?: boolean
  deleteOnMerge?: boolean
  useJsonNativeFormat?: boolean
}
type ClickPipePostgresPipeTableMapping = {
  sourceSchemaName?: string
  sourceTable?: string
  targetTable?: string
  excludedColumns?: string[]
  useCustomSortingKey?: boolean
  sortingKeys?: string[]
  tableEngine?: 'MergeTree' | 'ReplacingMergeTree' | 'Null'
  partitionKey?: string
  partitionByExpr?: string
}
type ClickPipePostgresSource = {
  type?:
    | 'postgres'
    | 'supabase'
    | 'neon'
    | 'alloydb'
    | 'planetscale'
    | 'rdspostgres'
    | 'aurorapostgres'
    | 'cloudsqlpostgres'
    | 'azurepostgres'
    | 'crunchybridge'
    | 'tigerdata'
    | null
  host?: string
  port?: number
  database?: string
  authentication?: 'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
  iamRole?: string
  tlsHost?: string
  caCertificate?: string
  disableTls?: boolean
  skipCertVerification?: boolean
  settings?: ClickPipePostgresPipeSettings
  tableMappings?: ClickPipePostgresPipeTableMapping[]
}
type ClickPipeMySQLPipeSettings = {
  syncIntervalSeconds?: number
  pullBatchSize?: number
  replicationMode: 'cdc' | 'snapshot' | 'cdc_only'
  replicationMechanism?: 'GTID' | 'FILE_POS'
  useCompression?: boolean
  allowNullableColumns?: boolean
  initialLoadParallelism?: number
  snapshotNumRowsPerPartition?: number
  snapshotNumberOfParallelTables?: number
  deleteOnMerge?: boolean
  useJsonNativeFormat?: boolean
}
type ClickPipeMySQLPipeTableMapping = {
  sourceSchemaName: string
  sourceTable: string
  targetTable: string
  excludedColumns?: string[]
  useCustomSortingKey?: boolean
  sortingKeys?: string[]
  tableEngine?: 'MergeTree' | 'ReplacingMergeTree' | 'Null'
  partitionKey?: string
  partitionByExpr?: string
}
type ClickPipeMySQLSource = {
  type?: 'mysql' | 'rdsmysql' | 'auroramysql' | 'cloudsqlmysql' | 'mariadb' | 'rdsmariadb' | null
  host: string
  port: number
  authentication?: 'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
  iamRole?: string
  tlsHost?: string
  caCertificate?: string
  disableTls?: boolean
  skipCertVerification?: boolean
  serverId?: number
  settings: ClickPipeMySQLPipeSettings
  tableMappings: ClickPipeMySQLPipeTableMapping[]
}
type ClickPipeBigQueryPipeSettings = {
  replicationMode: string
  replicationMethod?: string
  syncIntervalSeconds?: number
  queryCdcPullSyncParallelism?: number
  syncDelaySeconds?: number
  pullWindowSizeSeconds?: number
  syncCron?: string
  allowNullableColumns?: boolean
  initialLoadParallelism?: number
  snapshotNumRowsPerPartition?: number
  snapshotNumberOfParallelTables?: number
}
type ClickPipeBigQueryPipeTableMapping = {
  sourceDatasetName: string
  sourceTable: string
  targetTable: string
  excludedColumns?: string[]
  useCustomSortingKey?: boolean
  sortingKeys?: string[]
  tableEngine?: 'MergeTree' | 'ReplacingMergeTree' | 'Null'
  queryCdcWatermarkColumn?: string
  eventsFunction?: string
}
type ClickPipeBigQueryServiceAccountSource = {
  snapshotStagingPath: string
  settings: ClickPipeBigQueryPipeSettings
  tableMappings: ClickPipeBigQueryPipeTableMapping[]
  authentication: 'SERVICE_ACCOUNT'
  projectId?: string
}
type ClickPipeBigQueryWorkloadIdentitySource = {
  snapshotStagingPath: string
  settings: ClickPipeBigQueryPipeSettings
  tableMappings: ClickPipeBigQueryPipeTableMapping[]
  authentication: 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
  projectId?: string
}
type ClickPipeBigQuerySource =
  | ClickPipeBigQueryServiceAccountSource
  | ClickPipeBigQueryWorkloadIdentitySource
type ClickPipeMongoDBPipeSettings = {
  syncIntervalSeconds?: number
  pullBatchSize?: number
  replicationMode: 'cdc' | 'snapshot' | 'cdc_only'
  initialLoadParallelism?: number
  snapshotNumRowsPerPartition?: number
  snapshotNumberOfParallelTables?: number
  deleteOnMerge?: boolean
  useJsonNativeFormat?: boolean
}
type ClickPipeMongoDBPipeColumn = { name: string; type: string }
type ClickPipeMongoDBStructuredIngestion = {
  enabled: boolean
  dropUnexpectedValues?: boolean
  columns?: ClickPipeMongoDBPipeColumn[]
  excludedColumns?: string[]
  sortingKeys?: string[]
  partitionByExpr?: string
}
type ClickPipeMongoDBTableConfig = { persistDeletedDocuments?: boolean }
type ClickPipeMongoDBPipeTableMapping = {
  sourceDatabaseName: string
  sourceCollection: string
  targetTable: string
  tableEngine?: 'MergeTree' | 'ReplacingMergeTree' | 'Null'
  structuredIngestion?: ClickPipeMongoDBStructuredIngestion
  mongoConfig?: ClickPipeMongoDBTableConfig
}
type ClickPipeMongoDBSource = {
  uri: string
  readPreference: 'primary' | 'primaryPreferred' | 'secondary' | 'secondaryPreferred' | 'nearest'
  tlsHost?: string
  disableTls?: boolean
  skipCertVerification?: boolean
  caCertificate?: string
  settings?: ClickPipeMongoDBPipeSettings
  tableMappings?: ClickPipeMongoDBPipeTableMapping[]
}
type ClickPipeSource = {
  kafka?: ClickPipeKafkaSource | null
  objectStorage?: ClickPipeObjectStorageSource | null
  kinesis?: ClickPipeKinesisSource | null
  pubsub?: ClickPipePubSubSource | null
  postgres?: ClickPipePostgresSource | null
  mysql?: ClickPipeMySQLSource | null
  bigquery?: ClickPipeBigQuerySource | null
  mongodb?: ClickPipeMongoDBSource | null
}
type ClickPipeDestinationTableEngine = {
  type?: 'MergeTree' | 'ReplacingMergeTree' | 'SummingMergeTree' | 'Null'
  versionColumnId?: string | null
  columnIds?: string[]
}
type ClickPipeDestinationTableDefinition = {
  engine?: ClickPipeDestinationTableEngine
  sortingKey?: string[]
  partitionBy?: string
  primaryKey?: string
  ttl?: string
}
type ClickPipeDestinationColumn = { name?: string; type?: string }
type ClickPipeDestination = {
  database?: string
  table?: string
  managedTable?: boolean
  tableDefinition?: ClickPipeDestinationTableDefinition
  columns?: ClickPipeDestinationColumn[]
}
type ClickPipeFieldMapping = { sourceField?: string; destinationField?: string }
type ClickPipeSettings = {
  streaming_max_insert_wait_ms?: number | null
  object_storage_concurrency?: number | null
  object_storage_polling_interval_ms?: number | null
  object_storage_max_insert_bytes?: number | null
  object_storage_max_file_count?: number | null
  object_storage_max_file_size?: number
  clickhouse_max_threads?: number | null
  clickhouse_max_insert_threads?: number | null
  clickhouse_min_insert_block_size_bytes?: number | null
  clickhouse_max_download_threads?: number | null
  clickhouse_parallel_distributed_insert_select?: number | null
  kafka_read_committed?: boolean
  object_storage_use_cluster_function?: boolean | null
  clickhouse_parallel_view_processing?: boolean | null
}
type ClickPipe = {
  id?: string
  serviceId?: string
  name?: string
  state?:
    | 'Unknown'
    | 'Provisioning'
    | 'Running'
    | 'Degraded'
    | 'Stopping'
    | 'Stopped'
    | 'Failed'
    | 'Completed'
    | 'InternalError'
    | 'Setup'
    | 'Snapshot'
    | 'Paused'
    | 'Pausing'
    | 'Modifying'
    | 'Resync'
  scaling?: ClickPipeScaling
  source?: ClickPipeSource
  destination?: ClickPipeDestination
  fieldMappings?: ClickPipeFieldMapping[]
  settings?: ClickPipeSettings
  createdAt?: string
  updatedAt?: string
}
type ClickPipeKafkaSchemaRegistryCredentials = { username: string; password: string }
type ClickPipeKafkaSchemaRegistryClientCredentials = { clientId: string; clientSecret: string }
type ClickPipeMutateKafkaConfluentSchemaRegistry = {
  type?: 'confluent'
  url: string
  authentication: string
  caCertificate?: string | null
  tokenUrl?: string | null
  scope?: string | null
  audience?: string | null
  credentials:
    | ClickPipeKafkaSchemaRegistryCredentials
    | ClickPipeKafkaSchemaRegistryClientCredentials
}
type ClickPipeMutateKafkaSchemaRegistry =
  | ClickPipeMutateKafkaConfluentSchemaRegistry
  | ClickPipeKafkaGlueSchemaRegistry
type PLAIN = { username?: string; password?: string }
type MskIamUser = { accessKeyId?: string; secretKey?: string }
type AzureEventHub = { connectionString?: string }
type MutualTLS = { certificate?: string; privateKey?: string }
type ClickPipePostKafkaSource = {
  type:
    | 'kafka'
    | 'redpanda'
    | 'msk'
    | 'gcmk'
    | 'confluent'
    | 'warpstream'
    | 'azureeventhub'
    | 'dokafka'
  format: 'JSONEachRow' | 'Avro' | 'AvroConfluent' | 'Protobuf'
  brokers: string
  topics: string
  consumerGroup?: string | null
  authentication:
    | 'PLAIN'
    | 'SCRAM-SHA-256'
    | 'SCRAM-SHA-512'
    | 'IAM_ROLE'
    | 'IAM_USER'
    | 'MUTUAL_TLS'
    | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
  iamRole?: string | null
  offset?: ClickPipeKafkaOffset | null
  schemaRegistry?: ClickPipeMutateKafkaSchemaRegistry | null
  caCertificate?: string | null
  reversePrivateEndpointIds?: string[]
  exactlyOnce?: boolean | null
  tombstoneMode?: 'delete' | 'soft_delete' | null
  credentials?: PLAIN | MskIamUser | AzureEventHub | MutualTLS
  protobufSchema?: string
}
type ClickPipePostObjectStorageSource = {
  type?: 's3' | 'gcs' | 'dospaces' | 'azureblobstorage' | 'cloudflarer2' | 'ovhobjectstorage'
  format?:
    | 'JSONEachRow'
    | 'JSONAsObject'
    | 'CSV'
    | 'CSVWithNames'
    | 'TabSeparated'
    | 'TabSeparatedWithNames'
    | 'Parquet'
    | 'Avro'
  url?: string
  delimiter?: string | null
  skipFirstLines?: number
  compression?: 'none' | 'gzip' | 'gz' | 'brotli' | 'br' | 'xz' | 'LZMA' | 'zstd' | 'auto' | null
  isContinuous?: boolean | null
  queueUrl?: string | null
  skipInitialLoad?: boolean | null
  startAfter?: string | null
  authentication?: string | null
  iamRole?: string | null
  connectionString?: string | null
  path?: string | null
  azureContainerName?: string | null
  accessKey?: MskIamUser | null
  serviceAccountKey?: string | null
}
type ClickPipePostKinesisSource = {
  format?: 'JSONEachRow' | 'Avro' | 'AvroConfluent' | 'Protobuf'
  streamName?: string
  region?: string
  useEnhancedFanOut?: boolean | null
  iteratorType?: 'TRIM_HORIZON' | 'LATEST' | 'AT_TIMESTAMP'
  timestamp?: number | null
  authentication?: 'IAM_ROLE' | 'IAM_USER'
  iamRole?: string | null
  schemaRegistry?: ClickPipeKinesisSchemaRegistry | null
  accessKey?: MskIamUser | null
  protobufSchema?: string
}
type ServiceAccount = { serviceAccountFile: string }
type ClickPipePostPubSubServiceAccountSource = {
  format: 'JSONEachRow' | 'Avro' | 'Protobuf'
  projectId: string
  topic: string
  authentication: 'SERVICE_ACCOUNT'
  seekType: 'latest' | 'earliest' | 'timestamp'
  seekTimestamp?: string | null
  filter?: string | null
  enableOrdering?: boolean | null
  ackDeadline?: number | null
  serviceAccountKey: ServiceAccount
}
type ClickPipePostPubSubWorkloadIdentitySource = {
  format: 'JSONEachRow' | 'Avro' | 'Protobuf'
  projectId: string
  topic: string
  authentication: 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
  seekType: 'latest' | 'earliest' | 'timestamp'
  seekTimestamp?: string | null
  filter?: string | null
  enableOrdering?: boolean | null
  ackDeadline?: number | null
}
type ClickPipePostPubSubSource =
  | ClickPipePostPubSubServiceAccountSource
  | ClickPipePostPubSubWorkloadIdentitySource
type ClickPipeMutatePostgresSource = {
  type?:
    | 'postgres'
    | 'supabase'
    | 'neon'
    | 'alloydb'
    | 'planetscale'
    | 'rdspostgres'
    | 'aurorapostgres'
    | 'cloudsqlpostgres'
    | 'azurepostgres'
    | 'crunchybridge'
    | 'tigerdata'
    | null
  credentials?: PLAIN
  host?: string
  port?: number
  database?: string
  settings?: ClickPipePostgresPipeSettings
  authentication?: 'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
  iamRole?: string
  tlsHost?: string
  caCertificate?: string
  disableTls?: boolean
  skipCertVerification?: boolean
  tableMappings?: ClickPipePostgresPipeTableMapping[]
}
type ClickPipeMutateMySQLSource = {
  type?: 'mysql' | 'rdsmysql' | 'auroramysql' | 'cloudsqlmysql' | 'mariadb' | 'rdsmariadb' | null
  credentials?: PLAIN
  host: string
  port: number
  settings: ClickPipeMySQLPipeSettings
  authentication?: 'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
  iamRole?: string
  tlsHost?: string
  caCertificate?: string
  disableTls?: boolean
  skipCertVerification?: boolean
  serverId?: number
  tableMappings: ClickPipeMySQLPipeTableMapping[]
}
type ClickPipePostBigQueryServiceAccountSource = {
  snapshotStagingPath: string
  settings: ClickPipeBigQueryPipeSettings
  tableMappings: ClickPipeBigQueryPipeTableMapping[]
  authentication?: 'SERVICE_ACCOUNT'
  projectId?: string
  credentials: ServiceAccount
}
type ClickPipePostBigQueryWorkloadIdentitySource = {
  snapshotStagingPath: string
  settings: ClickPipeBigQueryPipeSettings
  tableMappings: ClickPipeBigQueryPipeTableMapping[]
  authentication: 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
  projectId: string
}
type ClickPipeMutateBigQuerySource =
  | ClickPipePostBigQueryServiceAccountSource
  | ClickPipePostBigQueryWorkloadIdentitySource
type ClickPipeMutateMongoDBSource = {
  credentials?: PLAIN
  uri: string
  readPreference: 'primary' | 'primaryPreferred' | 'secondary' | 'secondaryPreferred' | 'nearest'
  tlsHost?: string
  disableTls?: boolean
  skipCertVerification?: boolean
  caCertificate?: string
  settings: ClickPipeMongoDBPipeSettings
  tableMappings: ClickPipeMongoDBPipeTableMapping[]
}
type ClickPipePostSource = {
  kafka?: ClickPipePostKafkaSource
  objectStorage?: ClickPipePostObjectStorageSource
  kinesis?: ClickPipePostKinesisSource
  pubsub?: ClickPipePostPubSubSource
  postgres?: ClickPipeMutatePostgresSource
  mysql?: ClickPipeMutateMySQLSource
  bigquery?: ClickPipeMutateBigQuerySource
  mongodb?: ClickPipeMutateMongoDBSource
  validateSamples?: boolean
}
type ClickPipeMutateDestination = {
  database: string
  table?: string
  managedTable?: boolean
  tableDefinition?: ClickPipeDestinationTableDefinition
  columns?: ClickPipeDestinationColumn[]
  roles?: string[]
}
type ClickPipeSettingsPutRequest = {
  streaming_max_insert_wait_ms?: number
  object_storage_concurrency?: number
  object_storage_polling_interval_ms?: number
  object_storage_max_insert_bytes?: number
  object_storage_max_file_count?: number
  object_storage_max_file_size?: number
  clickhouse_max_threads?: number
  clickhouse_max_insert_threads?: number
  clickhouse_min_insert_block_size_bytes?: number
  clickhouse_max_download_threads?: number
  clickhouse_parallel_distributed_insert_select?: number
  kafka_read_committed?: boolean
  object_storage_use_cluster_function?: boolean
  clickhouse_parallel_view_processing?: boolean
}
type ClickPipePostRequest = {
  name: string
  source: ClickPipePostSource
  destination: ClickPipeMutateDestination
  fieldMappings?: ClickPipeFieldMapping[]
  scaling?: ClickPipeScaling
  settings?: ClickPipeSettingsPutRequest
  startPaused?: boolean
}
type ClickPipesGcpWorkloadIdentityContext = {
  supported?: boolean
  ready?: boolean | null
  principal?: string | null
}
type ClickPipesServiceContext = { gcpWorkloadIdentity?: ClickPipesGcpWorkloadIdentityContext }
type ClickPipePatchKafkaSource = {
  authentication?:
    | 'PLAIN'
    | 'SCRAM-SHA-256'
    | 'SCRAM-SHA-512'
    | 'IAM_ROLE'
    | 'IAM_USER'
    | 'MUTUAL_TLS'
    | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY'
    | null
  iamRole?: string | null
  caCertificate?: string | null
  reversePrivateEndpointIds?: string[]
  credentials?: PLAIN | MskIamUser | AzureEventHub | MutualTLS
}
type ClickPipePatchObjectStorageSource = {
  skipInitialLoad?: boolean | null
  startAfter?: string | null
  authentication?: string | null
  iamRole?: string | null
  connectionString?: string | null
  path?: string | null
  azureContainerName?: string | null
  accessKey?: MskIamUser | null
  serviceAccountKey?: string | null
}
type ClickPipePatchKinesisSource = {
  authentication?: 'IAM_ROLE' | 'IAM_USER' | null
  iamRole?: string | null
  accessKey?: MskIamUser | null
}
type ClickPipePatchPubSubSource = {
  authentication: 'SERVICE_ACCOUNT' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY' | null
  ackDeadline?: number | null
  serviceAccountKey?: ServiceAccount | null
}
type ClickPipePatchPostgresPipeSettings = {
  syncIntervalSeconds?: number | null
  pullBatchSize?: number | null
}
type ClickPipePatchPostgresPipeRemoveTableMapping = {
  sourceSchemaName?: string | null
  sourceTable?: string | null
  targetTable?: string | null
  tableEngine?: 'MergeTree' | 'ReplacingMergeTree' | 'Null' | null
  partitionKey?: string | null
  partitionByExpr?: string | null
}
type ClickPipePatchPostgresSource = {
  credentials?: PLAIN
  host?: string | null
  port?: number | null
  database?: string | null
  authentication?: 'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY' | null
  iamRole?: string | null
  tlsHost?: string | null
  caCertificate?: string | null
  disableTls?: boolean | null
  skipCertVerification?: boolean | null
  settings?: ClickPipePatchPostgresPipeSettings
  tableMappingsToAdd?: ClickPipePostgresPipeTableMapping[]
  tableMappingsToRemove?: ClickPipePatchPostgresPipeRemoveTableMapping[]
  tableMappingsToResync?: ClickPipePostgresPipeTableMapping[]
}
type ClickPipePatchMySQLPipeSettings = {
  syncIntervalSeconds?: number | null
  pullBatchSize?: number | null
  useCompression?: boolean | null
}
type ClickPipePatchMySQLPipeRemoveTableMapping = {
  sourceSchemaName: string | null
  sourceTable: string | null
  targetTable: string | null
  tableEngine?: 'MergeTree' | 'ReplacingMergeTree' | 'Null' | null
  partitionKey?: string | null
  partitionByExpr?: string | null
}
type ClickPipePatchMySQLSource = {
  credentials?: PLAIN
  host: string | null
  port: number | null
  authentication?: 'basic' | 'IAM_ROLE' | 'SERVICE_ACCOUNT_WORKLOAD_IDENTITY' | null
  iamRole?: string | null
  tlsHost?: string | null
  caCertificate?: string | null
  disableTls?: boolean | null
  skipCertVerification?: boolean | null
  serverId?: number | null
  settings?: ClickPipePatchMySQLPipeSettings
  tableMappingsToAdd?: ClickPipeMySQLPipeTableMapping[]
  tableMappingsToRemove?: ClickPipePatchMySQLPipeRemoveTableMapping[]
  tableMappingsToResync?: ClickPipeMySQLPipeTableMapping[]
}
type ClickPipePatchMongoDBPipeSettings = {
  syncIntervalSeconds?: number | null
  pullBatchSize?: number | null
}
type ClickPipePatchMongoDBPipeRemoveTableMapping = {
  sourceDatabaseName: string | null
  sourceCollection: string | null
  targetTable: string | null
  tableEngine?: 'MergeTree' | 'ReplacingMergeTree' | 'Null' | null
}
type ClickPipeMongoDBResyncStructuredIngestion = {
  enabled: boolean
  dropUnexpectedValues?: boolean
  columns?: ClickPipeMongoDBPipeColumn[]
  excludedColumns?: string[]
  sortingKeys?: string[]
  partitionByExpr?: string
  reinferColumns?: boolean
}
type ClickPipeMongoDBPipeResyncTableMapping = {
  sourceDatabaseName: string
  sourceCollection: string
  targetTable: string
  tableEngine?: 'MergeTree' | 'ReplacingMergeTree' | 'Null'
  structuredIngestion?: ClickPipeMongoDBResyncStructuredIngestion
  mongoConfig?: ClickPipeMongoDBTableConfig
}
type ClickPipePatchMongoDBSource = {
  credentials?: PLAIN
  uri: string | null
  readPreference:
    | 'primary'
    | 'primaryPreferred'
    | 'secondary'
    | 'secondaryPreferred'
    | 'nearest'
    | null
  tlsHost?: string | null
  disableTls?: boolean | null
  skipCertVerification?: boolean | null
  caCertificate?: string | null
  settings?: ClickPipePatchMongoDBPipeSettings
  tableMappingsToAdd?: ClickPipeMongoDBPipeTableMapping[]
  tableMappingsToRemove?: ClickPipePatchMongoDBPipeRemoveTableMapping[]
  tableMappingsToResync?: ClickPipeMongoDBPipeResyncTableMapping[]
}
type ClickPipePatchSource = {
  kafka?: ClickPipePatchKafkaSource
  objectStorage?: ClickPipePatchObjectStorageSource
  kinesis?: ClickPipePatchKinesisSource
  pubsub?: ClickPipePatchPubSubSource
  postgres?: ClickPipePatchPostgresSource
  mysql?: ClickPipePatchMySQLSource
  mongodb?: ClickPipePatchMongoDBSource
  validateSamples?: boolean
}
type ClickPipePatchDestination = { columns?: ClickPipeDestinationColumn[] }
type ClickPipePatchRequest = {
  name?: string
  source?: ClickPipePatchSource
  destination?: ClickPipePatchDestination
  fieldMappings?: ClickPipeFieldMapping[]
  settings?: ClickPipeSettingsPutRequest
}
type ClickPipeSchemaDiscoverySource = {
  kafka?: ClickPipePostKafkaSource
  kinesis?: ClickPipePostKinesisSource
  pubsub?: ClickPipePostPubSubSource
  objectStorage?: ClickPipePostObjectStorageSource
}
type ClickPipeSchemaDiscoveryRequest = { source: ClickPipeSchemaDiscoverySource }
type ClickPipeSchemaDiscoveryField = {
  name?: string
  type?: string
  optional?: boolean | null
  isVirtual?: boolean | null
  isVirtualDisabledDefault?: boolean | null
}
type ClickPipeSchemaDiscoveryMeta = { [key: string]: string }
type ClickPipeSchemaDiscoveryResponse = {
  fields?: ClickPipeSchemaDiscoveryField[]
  meta?: ClickPipeSchemaDiscoveryMeta | null
}
type ClickPipeScalingPatchRequest = {
  replicas?: number
  concurrency?: number
  replicaCpuMillicores?: number
  replicaMemoryGb?: number
}
type ClickPipeStatePatchRequest = { command: 'start' | 'stop' | 'resync' }
type ClickPipesCdcScaling = { replicaCpuMillicores?: number; replicaMemoryGb?: number }
type ClickPipesCdcScalingPatchRequest = { replicaCpuMillicores?: number; replicaMemoryGb?: number }
type ClickStackNumberFormat = {
  output?:
    | 'currency'
    | 'percent'
    | 'byte'
    | 'time'
    | 'number'
    | 'data_rate'
    | 'throughput'
    | 'duration'
  mantissa?: number
  thousandSeparated?: boolean
  average?: boolean
  decimalBytes?: boolean
  factor?: number
  currencySymbol?: string
  numericUnit?:
    | 'bytes_iec'
    | 'bytes_si'
    | 'bits_iec'
    | 'bits_si'
    | 'kibibytes'
    | 'kilobytes'
    | 'mebibytes'
    | 'megabytes'
    | 'gibibytes'
    | 'gigabytes'
    | 'tebibytes'
    | 'terabytes'
    | 'pebibytes'
    | 'petabytes'
    | 'packets_sec'
    | 'bytes_sec_iec'
    | 'bytes_sec_si'
    | 'bits_sec_iec'
    | 'bits_sec_si'
    | 'kibibytes_sec'
    | 'kibibits_sec'
    | 'kilobytes_sec'
    | 'kilobits_sec'
    | 'mebibytes_sec'
    | 'mebibits_sec'
    | 'megabytes_sec'
    | 'megabits_sec'
    | 'gibibytes_sec'
    | 'gibibits_sec'
    | 'gigabytes_sec'
    | 'gigabits_sec'
    | 'tebibytes_sec'
    | 'tebibits_sec'
    | 'terabytes_sec'
    | 'terabits_sec'
    | 'pebibytes_sec'
    | 'pebibits_sec'
    | 'petabytes_sec'
    | 'petabits_sec'
    | 'cps'
    | 'ops'
    | 'rps'
    | 'reads_sec'
    | 'wps'
    | 'iops'
    | 'cpm'
    | 'opm'
    | 'rpm_reads'
    | 'wpm'
  unit?: string
}
type ClickStackSelectItem = {
  aggFn:
    | 'avg'
    | 'count'
    | 'count_distinct'
    | 'last_value'
    | 'max'
    | 'min'
    | 'quantile'
    | 'sum'
    | 'any'
    | 'none'
  valueExpression?: string
  alias?: string
  level?: number
  where?: string
  whereLanguage?: 'sql' | 'lucene'
  metricName?: string
  metricType?: 'sum' | 'gauge' | 'histogram' | 'summary' | 'exponential histogram'
  periodAggFn?: 'delta'
  numberFormat?: ClickStackNumberFormat
}
type ClickStackFormula = {
  expression: string
  alias?: string
  numberFormat?: ClickStackNumberFormat
}
type ClickStackLineBuilderChartConfig = {
  displayType: 'line'
  sourceId: string
  select: ClickStackSelectItem[]
  groupBy?: string
  asRatio?: boolean
  alignDateRangeToGranularity?: boolean
  fillNulls?: boolean
  fitYAxisToData?: boolean
  lineInterpolation?: 'smooth' | 'linear' | 'step'
  numberFormat?: ClickStackNumberFormat
  compareToPreviousPeriod?: boolean
  seriesLimit?: number
  formulas?: ClickStackFormula[]
  showOperandSeries?: boolean
}
type ClickStackLineRawSqlChartConfig = {
  configType: 'sql'
  connectionId: string
  sqlTemplate: string
  sourceId?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'line'
  compareToPreviousPeriod?: boolean
  fillNulls?: boolean
  alignDateRangeToGranularity?: boolean
  fitYAxisToData?: boolean
  lineInterpolation?: 'smooth' | 'linear' | 'step'
}
type ClickStackPromqlRangeExpression = { expression: string; alias?: string }
type ClickStackLinePromqlChartConfig = {
  configType: 'promql'
  sourceId: string
  granularity?: string
  numberFormat?: ClickStackNumberFormat
  expressions: ClickStackPromqlRangeExpression[]
  legendTemplate?: string
  fillNulls?: boolean
  alignDateRangeToGranularity?: boolean
  seriesLimit?: number
  displayType: 'line'
  compareToPreviousPeriod?: boolean
  lineInterpolation?: 'smooth' | 'linear' | 'step'
}
type ClickStackLineChartConfig =
  | ClickStackLineBuilderChartConfig
  | ClickStackLineRawSqlChartConfig
  | ClickStackLinePromqlChartConfig
type ClickStackBarBuilderChartConfig = {
  displayType: 'stacked_bar'
  sourceId: string
  select: ClickStackSelectItem[]
  groupBy?: string
  asRatio?: boolean
  alignDateRangeToGranularity?: boolean
  fillNulls?: boolean
  numberFormat?: ClickStackNumberFormat
  seriesLimit?: number
  formulas?: ClickStackFormula[]
  showOperandSeries?: boolean
}
type ClickStackBarRawSqlChartConfig = {
  configType: 'sql'
  connectionId: string
  sqlTemplate: string
  sourceId?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'stacked_bar'
  fillNulls?: boolean
  alignDateRangeToGranularity?: boolean
}
type ClickStackBarPromqlChartConfig = {
  configType: 'promql'
  sourceId: string
  granularity?: string
  numberFormat?: ClickStackNumberFormat
  expressions: ClickStackPromqlRangeExpression[]
  legendTemplate?: string
  fillNulls?: boolean
  alignDateRangeToGranularity?: boolean
  seriesLimit?: number
  displayType: 'stacked_bar'
}
type ClickStackBarChartConfig =
  | ClickStackBarBuilderChartConfig
  | ClickStackBarRawSqlChartConfig
  | ClickStackBarPromqlChartConfig
type ClickStackStackedLineBuilderChartConfig = {
  displayType: 'stacked_line'
  sourceId: string
  select: ClickStackSelectItem[]
  groupBy?: string
  asRatio?: boolean
  alignDateRangeToGranularity?: boolean
  fillNulls?: boolean
  lineInterpolation?: 'smooth' | 'linear' | 'step'
  numberFormat?: ClickStackNumberFormat
  seriesLimit?: number
  formulas?: ClickStackFormula[]
  showOperandSeries?: boolean
}
type ClickStackStackedLineRawSqlChartConfig = {
  configType: 'sql'
  connectionId: string
  sqlTemplate: string
  sourceId?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'stacked_line'
  fillNulls?: boolean
  alignDateRangeToGranularity?: boolean
  lineInterpolation?: 'smooth' | 'linear' | 'step'
}
type ClickStackStackedLinePromqlChartConfig = {
  configType: 'promql'
  sourceId: string
  granularity?: string
  numberFormat?: ClickStackNumberFormat
  expressions: ClickStackPromqlRangeExpression[]
  legendTemplate?: string
  fillNulls?: boolean
  alignDateRangeToGranularity?: boolean
  seriesLimit?: number
  displayType: 'stacked_line'
  lineInterpolation?: 'smooth' | 'linear' | 'step'
}
type ClickStackStackedLineChartConfig =
  | ClickStackStackedLineBuilderChartConfig
  | ClickStackStackedLineRawSqlChartConfig
  | ClickStackStackedLinePromqlChartConfig
type ClickStackOnClickTargetIdVariant = { mode: 'id'; id: string }
type ClickStackOnClickTargetTemplateVariant = { mode: 'template'; template: string }
type ClickStackOnClickTarget =
  | ClickStackOnClickTargetIdVariant
  | ClickStackOnClickTargetTemplateVariant
type ClickStackOnClickFilterTemplate = {
  kind: 'expressionTemplate'
  expression: string
  template: string
}
type ClickStackOnClickSearch = {
  type: 'search'
  target: ClickStackOnClickTarget
  whereTemplate?: string
  whereLanguage?: 'sql' | 'lucene'
  filters?: ClickStackOnClickFilterTemplate[]
}
type ClickStackOnClickDashboard = {
  type: 'dashboard'
  target: ClickStackOnClickTarget
  whereTemplate?: string
  whereLanguage?: 'sql' | 'lucene'
  filters?: ClickStackOnClickFilterTemplate[]
}
type ClickStackOnClickExternal = { type: 'external'; urlTemplate: string }
type ClickStackOnClick =
  | ClickStackOnClickSearch
  | ClickStackOnClickDashboard
  | ClickStackOnClickExternal
type ClickStackTableBuilderChartConfig = {
  displayType: 'table'
  sourceId: string
  select: ClickStackSelectItem[]
  groupBy?: string
  having?: string
  orderBy?: string
  asRatio?: boolean
  numberFormat?: ClickStackNumberFormat
  groupByColumnsOnLeft?: boolean
  onClick?: ClickStackOnClick
  formulas?: ClickStackFormula[]
  showOperandSeries?: boolean
}
type ClickStackTableRawSqlChartConfig = {
  configType: 'sql'
  connectionId: string
  sqlTemplate: string
  sourceId?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'table'
  onClick?: ClickStackOnClick
}
type ClickStackPromqlInstantExpression = {
  expression: string
  alias?: string
  queryType?: 'range' | 'instant'
}
type ClickStackTablePromqlChartConfig = {
  configType: 'promql'
  sourceId: string
  granularity?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'table'
  expressions: ClickStackPromqlInstantExpression[]
}
type ClickStackTableChartConfig =
  | ClickStackTableBuilderChartConfig
  | ClickStackTableRawSqlChartConfig
  | ClickStackTablePromqlChartConfig
type ClickStackNumericColorCondition = {
  operator: 'gt' | 'gte' | 'lt' | 'lte'
  value: number
  color:
    | 'chart-blue'
    | 'chart-orange'
    | 'chart-red'
    | 'chart-cyan'
    | 'chart-green'
    | 'chart-pink'
    | 'chart-purple'
    | 'chart-light-blue'
    | 'chart-brown'
    | 'chart-gray'
    | 'chart-success'
    | 'chart-warning'
    | 'chart-error'
  label?: string
}
type ClickStackBetweenColorCondition = {
  operator: 'between'
  value: number[]
  color:
    | 'chart-blue'
    | 'chart-orange'
    | 'chart-red'
    | 'chart-cyan'
    | 'chart-green'
    | 'chart-pink'
    | 'chart-purple'
    | 'chart-light-blue'
    | 'chart-brown'
    | 'chart-gray'
    | 'chart-success'
    | 'chart-warning'
    | 'chart-error'
  label?: string
}
type ClickStackEqualityColorCondition = {
  operator: 'eq' | 'neq'
  value: number | string
  color:
    | 'chart-blue'
    | 'chart-orange'
    | 'chart-red'
    | 'chart-cyan'
    | 'chart-green'
    | 'chart-pink'
    | 'chart-purple'
    | 'chart-light-blue'
    | 'chart-brown'
    | 'chart-gray'
    | 'chart-success'
    | 'chart-warning'
    | 'chart-error'
  label?: string
}
type ClickStackNumberTileColorCondition =
  | ClickStackNumericColorCondition
  | ClickStackBetweenColorCondition
  | ClickStackEqualityColorCondition
type ClickStackBackgroundChart = {
  type: 'line' | 'area'
  color?:
    | 'chart-blue'
    | 'chart-orange'
    | 'chart-red'
    | 'chart-cyan'
    | 'chart-green'
    | 'chart-pink'
    | 'chart-purple'
    | 'chart-light-blue'
    | 'chart-brown'
    | 'chart-gray'
    | 'chart-success'
    | 'chart-warning'
    | 'chart-error'
}
type ClickStackNumberBuilderChartConfig = {
  displayType: 'number'
  sourceId: string
  select: ClickStackSelectItem[]
  formulas?: ClickStackFormula[]
  numberFormat?: ClickStackNumberFormat
  color?:
    | 'chart-blue'
    | 'chart-orange'
    | 'chart-red'
    | 'chart-cyan'
    | 'chart-green'
    | 'chart-pink'
    | 'chart-purple'
    | 'chart-light-blue'
    | 'chart-brown'
    | 'chart-gray'
    | 'chart-success'
    | 'chart-warning'
    | 'chart-error'
  colorRules?: ClickStackNumberTileColorCondition[]
  backgroundChart?: ClickStackBackgroundChart
}
type ClickStackNumberRawSqlChartConfig = {
  configType: 'sql'
  connectionId: string
  sqlTemplate: string
  sourceId?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'number'
  color?:
    | 'chart-blue'
    | 'chart-orange'
    | 'chart-red'
    | 'chart-cyan'
    | 'chart-green'
    | 'chart-pink'
    | 'chart-purple'
    | 'chart-light-blue'
    | 'chart-brown'
    | 'chart-gray'
    | 'chart-success'
    | 'chart-warning'
    | 'chart-error'
  colorRules?: ClickStackNumberTileColorCondition[]
}
type ClickStackPromqlReducibleExpression = {
  expression: string
  alias?: string
  queryType?: 'range' | 'instant'
  reducer?: 'lastNotNull' | 'min' | 'max' | 'mean' | 'sum' | 'count'
}
type ClickStackNumberPromqlChartConfig = {
  configType: 'promql'
  sourceId: string
  granularity?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'number'
  expressions: ClickStackPromqlReducibleExpression[]
  color?:
    | 'chart-blue'
    | 'chart-orange'
    | 'chart-red'
    | 'chart-cyan'
    | 'chart-green'
    | 'chart-pink'
    | 'chart-purple'
    | 'chart-light-blue'
    | 'chart-brown'
    | 'chart-gray'
    | 'chart-success'
    | 'chart-warning'
    | 'chart-error'
  colorRules?: ClickStackNumberTileColorCondition[]
  backgroundChart?: ClickStackBackgroundChart
}
type ClickStackNumberChartConfig =
  | ClickStackNumberBuilderChartConfig
  | ClickStackNumberRawSqlChartConfig
  | ClickStackNumberPromqlChartConfig
type ClickStackPieBuilderChartConfig = {
  displayType: 'pie'
  sourceId: string
  select: ClickStackSelectItem[]
  groupBy?: string
  orderBy?: string
  numberFormat?: ClickStackNumberFormat
  limit?: number
}
type ClickStackPieRawSqlChartConfig = {
  configType: 'sql'
  connectionId: string
  sqlTemplate: string
  sourceId?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'pie'
}
type ClickStackPiePromqlChartConfig = {
  configType: 'promql'
  sourceId: string
  granularity?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'pie'
  expressions: ClickStackPromqlReducibleExpression[]
  legendTemplate?: string
  limit?: number
}
type ClickStackPieChartConfig =
  | ClickStackPieBuilderChartConfig
  | ClickStackPieRawSqlChartConfig
  | ClickStackPiePromqlChartConfig
type ClickStackCategoricalBarBuilderChartConfig = {
  displayType: 'bar'
  sourceId: string
  select: ClickStackSelectItem[]
  groupBy?: string
  orderBy?: string
  numberFormat?: ClickStackNumberFormat
  limit?: number
}
type ClickStackCategoricalBarRawSqlChartConfig = {
  configType: 'sql'
  connectionId: string
  sqlTemplate: string
  sourceId?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'bar'
}
type ClickStackCategoricalBarPromqlChartConfig = {
  configType: 'promql'
  sourceId: string
  granularity?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'bar'
  expressions: ClickStackPromqlReducibleExpression[]
  legendTemplate?: string
  limit?: number
}
type ClickStackCategoricalBarChartConfig =
  | ClickStackCategoricalBarBuilderChartConfig
  | ClickStackCategoricalBarRawSqlChartConfig
  | ClickStackCategoricalBarPromqlChartConfig
type ClickStackHeatmapSelectItem = {
  valueExpression: string
  countExpression?: string
  heatmapScaleType?: 'log' | 'linear'
}
type ClickStackHeatmapDistributionChartConfig = {
  displayType: 'heatmap'
  heatmapMode?: 'distribution'
  sourceId: string
  select: ClickStackHeatmapSelectItem[]
  where?: string
  whereLanguage?: 'sql' | 'lucene'
  numberFormat?: ClickStackNumberFormat
}
type ClickStackHeatmapSeriesChartConfig = {
  displayType: 'heatmap'
  heatmapMode: 'series'
  sourceId: string
  select: ClickStackSelectItem[]
  groupBy?: string
  numberFormat?: ClickStackNumberFormat
}
type ClickStackHeatmapPromqlChartConfig = {
  configType: 'promql'
  sourceId: string
  granularity?: string
  numberFormat?: ClickStackNumberFormat
  displayType: 'heatmap'
  expressions: ClickStackPromqlRangeExpression[]
  heatmapMode?: 'distribution' | 'series' | 'histogram'
  heatmapScaleType?: 'log' | 'linear'
  legendTemplate?: string
}
type ClickStackHeatmapChartConfig =
  | ClickStackHeatmapDistributionChartConfig
  | ClickStackHeatmapSeriesChartConfig
  | ClickStackHeatmapPromqlChartConfig
type ClickStackSearchChartConfig = {
  displayType: 'search'
  sourceId: string
  select: string
  where?: string
  whereLanguage: 'sql' | 'lucene'
}
type ClickStackEventPatternsChartConfig = {
  displayType: 'event_patterns'
  sourceId: string
  select?: string
  where?: string
  whereLanguage?: 'sql' | 'lucene'
}
type ClickStackMarkdownChartConfig = { displayType: 'markdown'; markdown?: string }
type ClickStackTileConfig =
  | ClickStackLineChartConfig
  | ClickStackBarChartConfig
  | ClickStackStackedLineChartConfig
  | ClickStackTableChartConfig
  | ClickStackNumberChartConfig
  | ClickStackPieChartConfig
  | ClickStackCategoricalBarChartConfig
  | ClickStackHeatmapChartConfig
  | ClickStackSearchChartConfig
  | ClickStackEventPatternsChartConfig
  | ClickStackMarkdownChartConfig
type ClickStackTileOutput = {
  name: string
  x: number
  y: number
  w: number
  h: number
  config?: ClickStackTileConfig
  containerId?: string
  tabId?: string
  description?: string
  id: string
}
type ClickStackQueryExpressionFilterInput = {
  type: 'QUERY_EXPRESSION'
  name: string
  expression: string
  sourceId: string
  sourceMetricType?: 'sum' | 'gauge' | 'histogram' | 'summary' | 'exponential histogram'
  where?: string
  whereLanguage?: 'sql' | 'lucene'
  appliesToSourceIds?: string[]
  isBroadcastEnabled?: boolean
  isVariableEnabled?: boolean
  variableName?: string
  minSelections?: 0 | 1
  isGlobalRequirement?: boolean
  maxSelections?: 1
}
type ClickStackQueryExpressionFilter = ClickStackQueryExpressionFilterInput & { id: string }
type ClickStackStaticListFilterInput = {
  type: 'STATIC_LIST'
  name: string
  options: string[]
  isBroadcastEnabled?: boolean
  isVariableEnabled?: boolean
  variableName?: string
  minSelections?: 0 | 1
  isGlobalRequirement?: boolean
  maxSelections?: 1
}
type ClickStackStaticListFilter = ClickStackStaticListFilterInput & { id: string }
type ClickStackPrometheusLabelFilterInput = {
  type: 'PROMETHEUS_LABEL'
  name: string
  sourceId: string
  label: string
  match?: string
  isBroadcastEnabled?: boolean
  isVariableEnabled?: boolean
  variableName?: string
  minSelections?: 0 | 1
  isGlobalRequirement?: boolean
  maxSelections?: 1
}
type ClickStackPrometheusLabelFilter = ClickStackPrometheusLabelFilterInput & { id: string }
type ClickStackSourceFilterInput = {
  type: 'SOURCE_FILTER'
  name: string
  sourceId: string
  expression: string
  appliesToSourceIds?: string[]
  isBroadcastEnabled?: boolean
  isVariableEnabled?: boolean
  variableName: string
  minSelections?: 0 | 1
  isGlobalRequirement?: boolean
  maxSelections?: 1
}
type ClickStackSourceFilter = ClickStackSourceFilterInput & { id: string }
type ClickStackDataSourceFilterInput = {
  type: 'DATA_SOURCE'
  name: string
  variableName?: string
  isGlobalRequirement?: boolean
  minSelections?: 1
  maxSelections?: 1
  isBroadcastEnabled?: boolean
  isVariableEnabled?: boolean
  allowedSourceKinds: string[]
  connectionId?: string
}
type ClickStackDataSourceFilter = ClickStackDataSourceFilterInput & { id: string }
type ClickStackConnectionFilterInput = {
  type: 'CONNECTION'
  name: string
  variableName?: string
  isGlobalRequirement?: boolean
  minSelections?: 1
  maxSelections?: 1
  isBroadcastEnabled?: boolean
  isVariableEnabled?: boolean
}
type ClickStackConnectionFilter = ClickStackConnectionFilterInput & { id: string }
type ClickStackSqlQueryFilterInput = {
  type: 'SQL_QUERY'
  name: string
  connectionId: string
  sourceId?: string
  sqlTemplate: string
  isBroadcastEnabled?: boolean
  isVariableEnabled?: boolean
  variableName?: string
  minSelections?: 0 | 1
  isGlobalRequirement?: boolean
  maxSelections?: 1
}
type ClickStackSqlQueryFilter = ClickStackSqlQueryFilterInput & { id: string }
type ClickStackAdhocFilterInput = {
  type: 'ADHOC'
  name: string
  sourceType: string
  sources: string[]
  where?: string
  whereLanguage?: string
  appliesToSourceIds?: string[]
  isBroadcastEnabled?: boolean
  isVariableEnabled?: boolean
  variableName?: string
}
type ClickStackAdhocFilter = ClickStackAdhocFilterInput & { id: string }
type ClickStackFilter =
  | ClickStackQueryExpressionFilter
  | ClickStackStaticListFilter
  | ClickStackPrometheusLabelFilter
  | ClickStackSourceFilter
  | ClickStackDataSourceFilter
  | ClickStackConnectionFilter
  | ClickStackSqlQueryFilter
  | ClickStackAdhocFilter
type ClickStackSqlSavedFilterValue = { type?: 'sql'; condition: string }
type ClickStackVariableSavedFilterValue = {
  type: 'variable'
  name: string
  values: string[]
  all?: boolean
}
type ClickStackAdhocFilterCondition = { key: string; operator: string; value: string }
type ClickStackAdhocSavedFilterValue = {
  type: 'adhoc'
  name: string
  conditions: ClickStackAdhocFilterCondition[]
}
type ClickStackSavedFilterValue =
  | ClickStackSqlSavedFilterValue
  | ClickStackVariableSavedFilterValue
  | ClickStackAdhocSavedFilterValue
type ClickStackDashboardContainerTab = { id: string; title: string }
type ClickStackDashboardContainer = {
  id: string
  title: string
  collapsed: boolean
  collapsible?: boolean
  bordered?: boolean
  tabs?: ClickStackDashboardContainerTab[]
}
type ClickStackDashboardResponse = {
  id?: string
  name?: string
  tiles?: ClickStackTileOutput[]
  tags?: string[]
  filters?: ClickStackFilter[]
  savedQuery?: string | null
  savedQueryLanguage?: 'sql' | 'lucene' | null
  savedFilterValues?: ClickStackSavedFilterValue[]
  containers?: ClickStackDashboardContainer[]
}
type ClickStackTimeChartSeries = {
  type: 'time'
  sourceId: string
  aggFn:
    | 'avg'
    | 'count'
    | 'count_distinct'
    | 'last_value'
    | 'max'
    | 'min'
    | 'quantile'
    | 'sum'
    | 'any'
    | 'none'
  level?: number
  field?: string
  alias?: string
  where: string
  whereLanguage: 'sql' | 'lucene'
  groupBy: string[]
  numberFormat?: ClickStackNumberFormat
  metricDataType?: 'sum' | 'gauge' | 'histogram' | 'summary' | 'exponential histogram'
  metricName?: string
  displayType?: 'stacked_bar' | 'stacked_line' | 'line'
}
type ClickStackTableChartSeries = {
  type: 'table'
  sourceId: string
  aggFn:
    | 'avg'
    | 'count'
    | 'count_distinct'
    | 'last_value'
    | 'max'
    | 'min'
    | 'quantile'
    | 'sum'
    | 'any'
    | 'none'
  level?: number
  field?: string
  alias?: string
  where: string
  whereLanguage: 'sql' | 'lucene'
  groupBy: string[]
  sortOrder?: 'desc' | 'asc'
  numberFormat?: ClickStackNumberFormat
  metricDataType?: 'sum' | 'gauge' | 'histogram' | 'summary' | 'exponential histogram'
  metricName?: string
}
type ClickStackNumberChartSeries = {
  type: 'number'
  sourceId: string
  aggFn:
    | 'avg'
    | 'count'
    | 'count_distinct'
    | 'last_value'
    | 'max'
    | 'min'
    | 'quantile'
    | 'sum'
    | 'any'
    | 'none'
  level?: number
  field?: string
  alias?: string
  where: string
  whereLanguage: 'sql' | 'lucene'
  numberFormat?: ClickStackNumberFormat
  metricDataType?: 'sum' | 'gauge' | 'histogram' | 'summary' | 'exponential histogram'
  metricName?: string
}
type ClickStackSearchChartSeries = {
  type: 'search'
  sourceId: string
  fields: string[]
  where: string
  whereLanguage: 'sql' | 'lucene'
}
type ClickStackMarkdownChartSeries = { type: 'markdown'; content: string }
type ClickStackDashboardChartSeries =
  | ClickStackTimeChartSeries
  | ClickStackTableChartSeries
  | ClickStackNumberChartSeries
  | ClickStackSearchChartSeries
  | ClickStackMarkdownChartSeries
type ClickStackTileInput = {
  name: string
  x: number
  y: number
  w: number
  h: number
  config?: ClickStackTileConfig
  containerId?: string
  tabId?: string
  description?: string
  id?: string
  asRatio?: boolean
  series?: ClickStackDashboardChartSeries[]
}
type ClickStackFilterInput =
  | ClickStackQueryExpressionFilterInput
  | ClickStackStaticListFilterInput
  | ClickStackPrometheusLabelFilterInput
  | ClickStackSourceFilterInput
  | ClickStackDataSourceFilterInput
  | ClickStackConnectionFilterInput
  | ClickStackSqlQueryFilterInput
  | ClickStackAdhocFilterInput
type ClickStackCreateDashboardRequest = {
  name: string
  tiles: ClickStackTileInput[]
  tags?: string[]
  filters?: ClickStackFilterInput[]
  savedQuery?: string | null
  savedQueryLanguage?: 'sql' | 'lucene' | null
  savedFilterValues?: ClickStackSavedFilterValue[]
  containers?: ClickStackDashboardContainer[]
}
type ClickStackUpdateDashboardRequest = {
  name: string
  tiles: ClickStackTileInput[]
  tags?: string[]
  filters?: ClickStackFilter[]
  savedQuery?: string | null
  savedQueryLanguage?: 'sql' | 'lucene' | null
  savedFilterValues?: ClickStackSavedFilterValue[]
  containers?: ClickStackDashboardContainer[]
}
type ClickStackValidateDashboardError = { path: string; message: string }
type ClickStackValidateDashboardResponseNormalized = { [key: string]: unknown }
type ClickStackValidateDashboardResponse = {
  valid: boolean
  errors: ClickStackValidateDashboardError[]
  normalized: ClickStackValidateDashboardResponseNormalized | null
}
type ClickStackAlertChartConfigOverlay = {
  name?: string
  where?: string
  whereLanguage?: 'sql' | 'lucene'
}
type ClickStackAlertLineBuilderChartConfig = ClickStackLineBuilderChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertLineRawSqlChartConfig = ClickStackLineRawSqlChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertLinePromqlChartConfig = ClickStackLinePromqlChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertLineChartConfig =
  | ClickStackAlertLineBuilderChartConfig
  | ClickStackAlertLineRawSqlChartConfig
  | ClickStackAlertLinePromqlChartConfig
type ClickStackAlertBarBuilderChartConfig = ClickStackBarBuilderChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertBarRawSqlChartConfig = ClickStackBarRawSqlChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertBarPromqlChartConfig = ClickStackBarPromqlChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertBarChartConfig =
  | ClickStackAlertBarBuilderChartConfig
  | ClickStackAlertBarRawSqlChartConfig
  | ClickStackAlertBarPromqlChartConfig
type ClickStackAlertStackedLineBuilderChartConfig = ClickStackStackedLineBuilderChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertStackedLineRawSqlChartConfig = ClickStackStackedLineRawSqlChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertStackedLinePromqlChartConfig = ClickStackStackedLinePromqlChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertStackedLineChartConfig =
  | ClickStackAlertStackedLineBuilderChartConfig
  | ClickStackAlertStackedLineRawSqlChartConfig
  | ClickStackAlertStackedLinePromqlChartConfig
type ClickStackAlertNumberBuilderChartConfig = ClickStackNumberBuilderChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertNumberRawSqlChartConfig = ClickStackNumberRawSqlChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertNumberPromqlChartConfig = ClickStackNumberPromqlChartConfig &
  ClickStackAlertChartConfigOverlay
type ClickStackAlertNumberChartConfig =
  | ClickStackAlertNumberBuilderChartConfig
  | ClickStackAlertNumberRawSqlChartConfig
  | ClickStackAlertNumberPromqlChartConfig
type ClickStackAlertChartConfig =
  | ClickStackAlertLineChartConfig
  | ClickStackAlertBarChartConfig
  | ClickStackAlertStackedLineChartConfig
  | ClickStackAlertNumberChartConfig
type ClickStackAlertChannelEmail = { type: 'webhook' | 'email'; emailRecipients: string[] }
type ClickStackAlertChannelWebhook = {
  type: 'webhook' | 'email'
  webhookId: string
  webhookService?: string | null
  slackChannelId?: string | null
  severity?: 'critical' | 'error' | 'warning' | 'info' | null
}
type ClickStackAlertChannel = ClickStackAlertChannelEmail | ClickStackAlertChannelWebhook
type ClickStackAlertChannels = ClickStackAlertChannel[]
type ClickStackAlertSilenced = { by?: string | null; at?: string; until?: string }
type ClickStackAlertExecutionError = {
  timestamp: string
  type: 'QUERY_ERROR' | 'QUERY_TIMEOUT' | 'WEBHOOK_ERROR' | 'INVALID_ALERT' | 'UNKNOWN'
  message: string
}
type ClickStackAlertResponse = {
  dashboardId?: string | null
  tileId?: string | null
  savedSearchId?: string | null
  groupBy?: string | null
  chartConfig?: ClickStackAlertChartConfig
  threshold?: number
  thresholdMax?: number | null
  interval?: '30s' | '1m' | '5m' | '15m' | '30m' | '1h' | '6h' | '12h' | '1d'
  scheduleOffsetMinutes?: number | null
  scheduleStartAt?: string | null
  source?: 'saved_search' | 'tile' | 'inline'
  thresholdType?:
    | 'above'
    | 'below'
    | 'above_exclusive'
    | 'below_or_equal'
    | 'equal'
    | 'not_equal'
    | 'between'
    | 'not_between'
  channel?: ClickStackAlertChannel
  channels?: ClickStackAlertChannels
  name?: string | null
  message?: string | null
  note?: string | null
  numConsecutiveWindows?: number | null
  displayName: string
  tags: string[]
  id?: string
  state?: 'ALERT' | 'OK' | 'INSUFFICIENT_DATA' | 'DISABLED' | 'PENDING'
  teamId?: string
  silenced?: ClickStackAlertSilenced | null
  executionErrors?: ClickStackAlertExecutionError[]
  createdAt?: string | null
  updatedAt?: string | null
}
type ClickStackCreateAlertRequest = {
  dashboardId?: string | null
  tileId?: string | null
  savedSearchId?: string | null
  groupBy?: string | null
  chartConfig?: ClickStackAlertChartConfig
  threshold: number
  thresholdMax?: number | null
  interval: '30s' | '1m' | '5m' | '15m' | '30m' | '1h' | '6h' | '12h' | '1d'
  scheduleOffsetMinutes?: number | null
  scheduleStartAt?: string | null
  source?: 'saved_search' | 'tile' | 'inline'
  thresholdType:
    | 'above'
    | 'below'
    | 'above_exclusive'
    | 'below_or_equal'
    | 'equal'
    | 'not_equal'
    | 'between'
    | 'not_between'
  channel?: ClickStackAlertChannel
  channels?: ClickStackAlertChannels
  name?: string | null
  displayName?: string | null
  tags?: string[]
  message?: string | null
  note?: string | null
  numConsecutiveWindows?: number | null
}
type ClickStackSourceFrom = { databaseName: string; tableName: string }
type ClickStackQuerySetting = { setting: string; value: string }
type ClickStackFilterSettingsColumn = {
  name: string
  label: string
  valueExpression?: string | null
  allowAll?: boolean
}
type ClickStackSourceFilterSettings = {
  databaseName: string
  tableName: string
  columns: ClickStackFilterSettingsColumn[]
}
type ClickStackHighlightedAttributeExpression = {
  sqlExpression: string
  luceneExpression?: string | null
  alias?: string | null
}
type ClickStackAggregatedColumn = { sourceColumn?: string | null; aggFn: string; mvColumn: string }
type ClickStackMaterializedView = {
  databaseName: string
  tableName: string
  dimensionColumns: string
  minGranularity: string
  minDate?: string | null
  timestampColumn: string
  aggregatedColumns: ClickStackAggregatedColumn[]
}
type ClickStackLogSourceMetadataMaterializedViews = {
  keyRollupTable?: string
  kvRollupTable?: string
  granularity?: string
}
type ClickStackLogSource = {
  id?: string
  name: string
  section?: string
  disabled?: boolean | null
  kind: 'log'
  connection: string
  from: ClickStackSourceFrom
  querySettings?: ClickStackQuerySetting[]
  filterSettings?: ClickStackSourceFilterSettings | null
  defaultTableSelectExpression: string
  timestampValueExpression: string
  serviceNameExpression?: string | null
  serviceVersionExpression?: string | null
  severityTextExpression?: string | null
  severityNumberExpression?: string | null
  bodyExpression?: string | null
  eventNameExpression?: string | null
  eventAttributesExpression?: string | null
  resourceAttributesExpression?: string | null
  displayedTimestampValueExpression?: string | null
  orderByExpression?: string
  metricSourceId?: string | null
  traceSourceId?: string | null
  traceIdExpression?: string | null
  spanIdExpression?: string | null
  implicitColumnExpression?: string | null
  knownColumnsListExpression?: string | null
  rowKeyExpression?: string | null
  useTextIndexForImplicitColumn?: 'auto' | 'enabled' | 'disabled' | null
  mapKeyIndexMaxParts?: number | null
  mapKeyIndexPartSelection?: string | null
  highlightedTraceAttributeExpressions?: ClickStackHighlightedAttributeExpression[]
  highlightedRowAttributeExpressions?: ClickStackHighlightedAttributeExpression[]
  materializedViews?: ClickStackMaterializedView[]
  metadataMaterializedViews?: ClickStackLogSourceMetadataMaterializedViews | null
}
type ClickStackTraceSourceMetadataMaterializedViews = {
  keyRollupTable?: string
  kvRollupTable?: string
  granularity?: string
}
type ClickStackTraceSource = {
  id?: string
  name: string
  section?: string
  disabled?: boolean | null
  kind: 'trace'
  connection: string
  from: ClickStackSourceFrom
  querySettings?: ClickStackQuerySetting[]
  filterSettings?: ClickStackSourceFilterSettings | null
  defaultTableSelectExpression: string
  timestampValueExpression: string
  durationExpression: string
  durationPrecision: number
  traceIdExpression: string
  spanIdExpression: string
  parentSpanIdExpression: string
  spanNameExpression: string
  spanKindExpression: string
  logSourceId?: string | null
  sessionSourceId?: string | null
  metricSourceId?: string | null
  statusCodeExpression?: string | null
  statusMessageExpression?: string | null
  serviceNameExpression?: string | null
  serviceVersionExpression?: string | null
  sampleRateExpression?: string
  resourceAttributesExpression?: string | null
  eventAttributesExpression?: string | null
  spanEventsValueExpression?: string | null
  spanLinksValueExpression?: string
  implicitColumnExpression?: string | null
  knownColumnsListExpression?: string | null
  rowKeyExpression?: string | null
  useTextIndexForImplicitColumn?: 'auto' | 'enabled' | 'disabled' | null
  mapKeyIndexMaxParts?: number | null
  mapKeyIndexPartSelection?: string | null
  highlightedTraceAttributeExpressions?: ClickStackHighlightedAttributeExpression[]
  highlightedRowAttributeExpressions?: ClickStackHighlightedAttributeExpression[]
  displayedTimestampValueExpression?: string
  orderByExpression?: string
  materializedViews?: ClickStackMaterializedView[]
  metadataMaterializedViews?: ClickStackTraceSourceMetadataMaterializedViews | null
}
type ClickStackMetricSourceFrom = { databaseName: string; tableName?: string | null }
type ClickStackMetricTables = {
  gauge?: string
  histogram?: string
  sum?: string
  summary?: string
  'exponential histogram'?: string
}
type ClickStackMetricSource = {
  id?: string
  name: string
  section?: string
  disabled?: boolean | null
  kind: 'metric'
  connection: string
  from: ClickStackMetricSourceFrom
  querySettings?: ClickStackQuerySetting[]
  metricTables: ClickStackMetricTables
  timestampValueExpression: string
  resourceAttributesExpression: string
  logSourceId?: string | null
  minAutoGranularity?: string
}
type ClickStackSessionSource = {
  id?: string
  name: string
  section?: string
  disabled?: boolean | null
  kind: 'session'
  connection: string
  from: ClickStackSourceFrom
  querySettings?: ClickStackQuerySetting[]
  timestampValueExpression?: string | null
  traceSourceId: string
  resourceAttributesExpression?: string
}
type ClickStackPromqlSource = {
  id?: string
  name: string
  section?: string
  disabled?: boolean | null
  kind: 'promql'
  connection: string
  from: ClickStackSourceFrom
  querySettings?: ClickStackQuerySetting[]
  timestampValueExpression: string
  minAutoGranularity?: string
  promqlBackend?: 'auto' | 'clickhouse-http' | 'table-function'
}
type ClickStackSource =
  | ClickStackLogSource
  | ClickStackTraceSource
  | ClickStackMetricSource
  | ClickStackSessionSource
  | ClickStackPromqlSource
type ClickStackUpdateAlertRequest = {
  dashboardId?: string | null
  tileId?: string | null
  savedSearchId?: string | null
  groupBy?: string | null
  chartConfig?: ClickStackAlertChartConfig
  threshold: number
  thresholdMax?: number | null
  interval: '30s' | '1m' | '5m' | '15m' | '30m' | '1h' | '6h' | '12h' | '1d'
  scheduleOffsetMinutes?: number | null
  scheduleStartAt?: string | null
  source?: 'saved_search' | 'tile' | 'inline'
  thresholdType:
    | 'above'
    | 'below'
    | 'above_exclusive'
    | 'below_or_equal'
    | 'equal'
    | 'not_equal'
    | 'between'
    | 'not_between'
  channel?: ClickStackAlertChannel
  channels?: ClickStackAlertChannels
  name?: string | null
  displayName?: string | null
  tags?: string[]
  message?: string | null
  note?: string | null
  numConsecutiveWindows?: number | null
}
type ClickStackSilenceAlertRequest = { mutedUntil: string }
type ClickStackSlackWebhook = {
  id: string
  name: string
  service: 'slack'
  url?: string
  description?: string
  updatedAt: string
  createdAt: string
}
type ClickStackIncidentIOWebhook = {
  id: string
  name: string
  service: 'incidentio'
  url?: string
  description?: string
  updatedAt: string
  createdAt: string
}
type ClickStackGenericWebhook = {
  id: string
  name: string
  service: 'generic'
  url?: string
  description?: string
  body?: string
  updatedAt: string
  createdAt: string
}
type ClickStackSlackAPIWebhook = {
  id: string
  name: string
  service: 'slack_api'
  url?: string
  description?: string
  updatedAt: string
  createdAt: string
}
type ClickStackPagerDutyAPIWebhook = {
  id: string
  name: string
  service: 'pagerduty_api'
  url?: string
  description?: string
  updatedAt: string
  createdAt: string
}
type ClickStackWebhook =
  | ClickStackSlackWebhook
  | ClickStackIncidentIOWebhook
  | ClickStackGenericWebhook
  | ClickStackSlackAPIWebhook
  | ClickStackPagerDutyAPIWebhook
type ClickStackWebhookInputHeaders = { [key: string]: string }
type ClickStackWebhookInputQueryParams = { [key: string]: string }
type ClickStackWebhookInput = {
  name: string
  service: 'slack' | 'incidentio' | 'generic'
  url: string
  description?: string
  body?: string
  headers?: ClickStackWebhookInputHeaders
  queryParams?: ClickStackWebhookInputQueryParams
}
type ClickStackValidateWebhookResponseErrorsItem = { path: string; message: string }
type ClickStackValidateWebhookResponseNormalized = { [key: string]: unknown }
type ClickStackValidateWebhookResponse = {
  valid: boolean
  errors: ClickStackValidateWebhookResponseErrorsItem[]
  normalized: ClickStackValidateWebhookResponseNormalized | null
}
type ClickStackMongoDBCASLPermissionConditions = {
  [key: string]: string | { $regex: string; $options?: string }
}
type ClickStackMongoDBCASLPermission = {
  action: 'create' | 'read' | 'update' | 'delete' | 'manage'
  subject:
    | 'Alert'
    | 'Connection'
    | 'Dashboard'
    | 'SavedSearch'
    | 'Source'
    | 'Team'
    | 'User'
    | 'Webhook'
    | 'Role'
    | 'Notebook'
    | 'SchemaMigration'
    | 'App'
    | 'all'
  fields?: string[]
  inverted?: boolean
  integration: 'mongodb'
  conditions?: ClickStackMongoDBCASLPermissionConditions
}
type ClickStackClickHouseCASLPermissionConditionsFrom = { databaseName: string; tableName: string }
type ClickStackClickHouseCASLPermissionConditions = {
  connection: string
  from: ClickStackClickHouseCASLPermissionConditionsFrom
  where: string
  whereLanguage: 'sql' | 'lucene'
}
type ClickStackClickHouseCASLPermission = {
  action: 'create' | 'read' | 'update' | 'delete' | 'manage'
  subject:
    | 'Alert'
    | 'Connection'
    | 'Dashboard'
    | 'SavedSearch'
    | 'Source'
    | 'Team'
    | 'User'
    | 'Webhook'
    | 'Role'
    | 'Notebook'
    | 'SchemaMigration'
    | 'App'
    | 'all'
  fields?: string[]
  inverted?: boolean
  integration: 'clickhouse'
  conditions?: ClickStackClickHouseCASLPermissionConditions
}
type ClickStackCASLPermission = ClickStackMongoDBCASLPermission | ClickStackClickHouseCASLPermission
type ClickStackRole = {
  id: string
  name: string
  description?: string
  permissions: ClickStackCASLPermission[]
  isPredefined: boolean
  createdAt?: string
  updatedAt?: string
}
type ClickStackCreateRoleRequest = {
  name: string
  description?: string
  permissions: ClickStackCASLPermission[]
}
type ClickStackUpdateRoleRequest = {
  name?: string
  description?: string
  permissions: ClickStackCASLPermission[]
}
type ClickStackSavedSearchFilter = { type?: 'sql'; condition: string }
type ClickStackSavedSearch = {
  id: string
  name: string
  sourceId: string
  select?: string
  where?: string
  whereLanguage?: 'lucene' | 'sql'
  orderBy?: string
  tags?: string[]
  filters?: ClickStackSavedSearchFilter[]
  teamId?: string
  createdAt?: string
  updatedAt?: string
}
type ClickStackSavedSearchInput = {
  name: string
  sourceId: string
  select?: string
  where?: string
  whereLanguage?: 'lucene' | 'sql'
  orderBy?: string
  tags?: string[]
  filters?: ClickStackSavedSearchFilter[]
}
type ClickStackAppListItem = {
  id: string
  name: string
  isShared: boolean
  versionId: string | null
  createdAt: string
  updatedAt: string
}
type ClickStackAppInput = { name: string; isShared?: boolean; code: string; purpose?: string }
type ClickStackAppManifestQuery = {
  title?: string
  line?: number
  query: string
  unresolved?: boolean
  sourceId?: string
  connectionId?: string
}
type ClickStackAppManifest = {
  purpose: string
  requests: string[]
  queries: ClickStackAppManifestQuery[]
  runtimeVersion: number
  builtAt: string
}
type ClickStackApp = {
  id: string
  name: string
  isShared: boolean
  versionId: string | null
  createdAt: string
  updatedAt: string
  code: string | null
  purpose: string | null
  manifest: ClickStackAppManifest | null
  canChangeIsShared: boolean
}
type ClickStackAppUpdateInput = { name: string; isShared: boolean; code: string; purpose?: string }
type ClickStackAppValidateResponseErrorsItem = { path: string; message: string }
type ClickStackAppValidateResponse = {
  valid: boolean
  errors: ClickStackAppValidateResponseErrorsItem[]
  normalized: ClickStackAppInput | null
}
type PgNameProperty = string
type PgProvider = 'aws' | 'gcp'
type PgRegion = string
type PgVersion = '19' | '18' | '17'
type PgSize =
  | 'c6gd.large'
  | 'c6gd.xlarge'
  | 'c6gd.2xlarge'
  | 'c6gd.4xlarge'
  | 'c6gd.8xlarge'
  | 'c6gd.16xlarge'
  | 'i7i.large'
  | 'i7i.xlarge'
  | 'i7i.2xlarge'
  | 'i7i.4xlarge'
  | 'i7i.8xlarge'
  | 'i7i.12xlarge'
  | 'i7i.16xlarge'
  | 'i7i.24xlarge'
  | 'i7ie.large'
  | 'i7ie.xlarge'
  | 'i7ie.2xlarge'
  | 'i7ie.3xlarge'
  | 'i7ie.6xlarge'
  | 'i7ie.12xlarge'
  | 'i7ie.18xlarge'
  | 'i7ie.24xlarge'
  | 'i8g.large'
  | 'i8g.xlarge'
  | 'i8g.2xlarge'
  | 'i8g.4xlarge'
  | 'i8g.8xlarge'
  | 'i8g.16xlarge'
  | 'i8g.24xlarge'
  | 'i8ge.large'
  | 'i8ge.xlarge'
  | 'i8ge.2xlarge'
  | 'i8ge.3xlarge'
  | 'i8ge.6xlarge'
  | 'i8ge.12xlarge'
  | 'i8ge.18xlarge'
  | 'i8ge.24xlarge'
  | 'm6gd.large'
  | 'm6gd.xlarge'
  | 'm6gd.2xlarge'
  | 'm6gd.4xlarge'
  | 'm6gd.8xlarge'
  | 'm6gd.16xlarge'
  | 'm6id.large'
  | 'm6id.xlarge'
  | 'm6id.2xlarge'
  | 'm6id.4xlarge'
  | 'm6id.8xlarge'
  | 'm6id.16xlarge'
  | 'm8gd.large'
  | 'm8gd.xlarge'
  | 'm8gd.2xlarge'
  | 'm8gd.4xlarge'
  | 'm8gd.8xlarge'
  | 'm8gd.16xlarge'
  | 'r6gd.medium'
  | 'r6gd.large'
  | 'r6gd.xlarge'
  | 'r6gd.2xlarge'
  | 'r6gd.4xlarge'
  | 'r6gd.8xlarge'
  | 'r6gd.12xlarge'
  | 'r6gd.16xlarge'
  | 'r6id.large'
  | 'r6id.xlarge'
  | 'r6id.2xlarge'
  | 'r6id.4xlarge'
  | 'r6id.8xlarge'
  | 'r6id.12xlarge'
  | 'r6id.16xlarge'
  | 'r6id.24xlarge'
  | 'r6id.32xlarge'
  | 'r8gd.medium'
  | 'r8gd.large'
  | 'r8gd.xlarge'
  | 'r8gd.2xlarge'
  | 'r8gd.4xlarge'
  | 'r8gd.8xlarge'
  | 'r8gd.12xlarge'
  | 'r8gd.16xlarge'
  | 'r8gd.24xlarge'
  | 'r8gd.48xlarge'
  | 'c4a-highmem-lssd-4'
  | 'c4a-highmem-lssd-8'
  | 'c4a-highmem-lssd-16'
  | 'c4a-highmem-lssd-32'
  | 'c4a-highmem-lssd-48'
  | 'c4a-highmem-lssd-64'
  | 'c4a-highmem-lssd-72'
  | 'c4a-standard-lssd-4'
  | 'c4a-standard-lssd-8'
  | 'c4a-standard-lssd-16'
  | 'c4a-standard-lssd-32'
  | 'c4a-standard-lssd-48'
  | 'c4a-standard-lssd-64'
  | 'c4a-standard-lssd-72'
  | 'c4-highmem-lssd-4'
  | 'c4-highmem-lssd-8'
  | 'c4-highmem-lssd-16'
  | 'c4-highmem-lssd-24'
  | 'c4-highmem-lssd-32'
  | 'c4-highmem-lssd-48'
  | 'c4-highmem-lssd-96'
  | 'c4-highmem-lssd-144'
  | 'c4-highmem-lssd-192'
  | 'c4-highmem-lssd-288'
  | 'c4-standard-lssd-4'
  | 'c4-standard-lssd-8'
  | 'c4-standard-lssd-16'
  | 'c4-standard-lssd-24'
  | 'c4-standard-lssd-32'
  | 'c4-standard-lssd-48'
  | 'c4-standard-lssd-96'
  | 'c4-standard-lssd-144'
  | 'c4-standard-lssd-192'
  | 'c4-standard-lssd-288'
  | 'c4d-highmem-lssd-8'
  | 'c4d-highmem-lssd-16'
  | 'c4d-highmem-lssd-32'
  | 'c4d-highmem-lssd-48'
  | 'c4d-highmem-lssd-64'
  | 'c4d-highmem-lssd-96'
  | 'c4d-highmem-lssd-192'
  | 'c4d-highmem-lssd-384'
  | 'c4d-standard-lssd-8'
  | 'c4d-standard-lssd-16'
  | 'c4d-standard-lssd-32'
  | 'c4d-standard-lssd-48'
  | 'c4d-standard-lssd-64'
  | 'c4d-standard-lssd-96'
  | 'c4d-standard-lssd-192'
  | 'c4d-standard-lssd-384'
  | 'c3-standard-lssd-4'
  | 'c3-standard-lssd-8'
  | 'c3-standard-lssd-22'
  | 'c3-standard-lssd-44'
  | 'c3-standard-lssd-88'
  | 'c3-standard-lssd-176'
  | 'c3d-highmem-lssd-8'
  | 'c3d-highmem-lssd-16'
  | 'c3d-highmem-lssd-30'
  | 'c3d-highmem-lssd-60'
  | 'c3d-highmem-lssd-90'
  | 'c3d-highmem-lssd-180'
  | 'c3d-highmem-lssd-360'
  | 'c3d-standard-lssd-8'
  | 'c3d-standard-lssd-16'
  | 'c3d-standard-lssd-30'
  | 'c3d-standard-lssd-60'
  | 'c3d-standard-lssd-90'
  | 'c3d-standard-lssd-180'
  | 'c3d-standard-lssd-360'
  | 'z3-highmem-highlssd-8'
  | 'z3-highmem-highlssd-16'
  | 'z3-highmem-highlssd-22'
  | 'z3-highmem-highlssd-32'
  | 'z3-highmem-highlssd-44'
  | 'z3-highmem-highlssd-88'
  | 'z3-highmem-standardlssd-14'
  | 'z3-highmem-standardlssd-22'
  | 'z3-highmem-standardlssd-44'
  | 'z3-highmem-standardlssd-88'
  | 'z3-highmem-standardlssd-176'
  | 'n2-highmem-2xlssd-4'
  | 'n2-highmem-2xlssd-8'
  | 'n2-highmem-2xlssd-16'
  | 'n2-highmem-2xlssd-32'
  | 'n2-highmem-2xlssd-48'
  | 'n2-highmem-2xlssd-64'
  | 'n2-highmem-2xlssd-96'
  | 'n2-standard-2xlssd-4'
  | 'n2-standard-2xlssd-8'
  | 'n2-standard-2xlssd-16'
  | 'n2-standard-2xlssd-32'
  | 'n2-standard-2xlssd-48'
  | 'n2-standard-2xlssd-64'
  | 'n2-standard-2xlssd-96'
  | 'n2-highmem-4xlssd-2'
  | 'n2-highmem-4xlssd-4'
  | 'n2-highmem-4xlssd-8'
  | 'n2-highmem-4xlssd-16'
  | 'n2-highmem-4xlssd-32'
  | 'n2-highmem-4xlssd-48'
  | 'n2-highmem-8xlssd-2'
  | 'n2-highmem-8xlssd-4'
  | 'n2-highmem-8xlssd-8'
  | 'n2-highmem-8xlssd-16'
  | 'n2-highmem-8xlssd-32'
  | 'n2-highmem-16xlssd-2'
  | 'n2-highmem-16xlssd-4'
  | 'n2-highmem-16xlssd-8'
  | 'n2-highmem-16xlssd-16'
type PgHaType = 'none' | 'async' | 'sync'
type PgStandbyCount = 0 | 1 | 2
type PgTags = ResourceTagsV1[]
type PostgresIpAccessListEntry = {
  id?: string
  source: string
  portRange: string
  description?: string
}
type PgConfig = {
  max_connections?: string | number
  default_transaction_isolation?: 'read committed' | 'repeatable read' | 'serializable'
  ssl_min_protocol_version?: 'TLSv1' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'
  default_toast_compression?: 'pglz' | 'lz4'
  maintenance_work_mem?: string | number
  work_mem?: string | number
  effective_cache_size?: string | number
  random_page_cost?: string | number
  effective_io_concurrency?: string | number
  max_worker_processes?: string | number
  max_parallel_workers?: string | number
  max_parallel_workers_per_gather?: string | number
  max_parallel_maintenance_workers?: string | number
  shared_memory_percent?: string | number
  temp_buffers?: string | number
  hash_mem_multiplier?: string | number
  enable_parallel_hash?: 'on' | 'off'
  maintenance_io_concurrency?: string | number
  io_method?: 'sync' | 'worker' | 'io_uring'
  io_workers?: string | number
  io_min_workers?: string | number
  io_max_workers?: string | number
  bgwriter_delay?: string | number
  bgwriter_flush_after?: string | number
  bgwriter_lru_maxpages?: string | number
  bgwriter_lru_multiplier?: string | number
  statement_timeout?: string | number
  lock_timeout?: string | number
  idle_session_timeout?: string | number
  idle_in_transaction_session_timeout?: string | number
  transaction_timeout?: string | number
  wal_sender_timeout?: string | number
  wal_keep_size?: string | number
  min_wal_size?: string | number
  max_wal_size?: string | number
  checkpoint_timeout?: string | number
  max_slot_wal_keep_size?: string | number
  wal_compression?: 'off' | 'on' | 'lz4' | 'zstd'
  wal_buffers?: string | number
  max_replication_slots?: string | number
  max_wal_senders?: string | number
  max_logical_replication_workers?: string | number
  max_repack_replication_slots?: string | number
  max_sync_workers_per_subscription?: string | number
  logical_decoding_work_mem?: string | number
  autovacuum_max_workers?: string | number
  autovacuum_max_parallel_workers?: string | number
  autovacuum_naptime?: string | number
  autovacuum_work_mem?: string | number
  autovacuum_vacuum_scale_factor?: string | number
  autovacuum_analyze_scale_factor?: string | number
  autovacuum_vacuum_insert_scale_factor?: string | number
  autovacuum_vacuum_threshold?: string | number
  autovacuum_analyze_threshold?: string | number
  autovacuum_vacuum_insert_threshold?: string | number
  autovacuum_freeze_max_age?: string | number
  autovacuum_vacuum_cost_limit?: string | number
  autovacuum_vacuum_cost_delay?: string | number
  vacuum_cost_delay?: string | number
  log_min_duration_statement?: string | number
  log_temp_files?: string | number
  log_lock_waits?: 'on' | 'off'
  log_parameter_max_length?: string | number
  track_activity_query_size?: string | number
}
type PgBouncerConfig = { [key: string]: string }
type PostgresServicePostRequest = {
  name: PgNameProperty
  provider: PgProvider
  region: PgRegion
  postgresVersion?: PgVersion
  size: PgSize
  haType?: PgHaType
  standbyCount?: PgStandbyCount
  tags?: PgTags
  ipAccessList?: PostgresIpAccessListEntry[]
  pgConfig?: PgConfig
  pgBouncerConfig?: PgBouncerConfig
}
type PgIdProperty = string
type PgStorageSize = number
type PgStateProperty =
  | 'creating'
  | 'restarting'
  | 'running'
  | 'replaying_wal'
  | 'restoring_backup'
  | 'finalizing_restore'
  | 'unavailable'
  | 'stopped'
  | 'deleting'
type PgCreatedAtProperty = string
type PgIsPrimaryProperty = boolean
type PgDeletionProtectionProperty = boolean
type PostgresService = {
  name?: PgNameProperty
  provider?: PgProvider
  region?: PgRegion
  postgresVersion?: PgVersion
  size?: PgSize
  haType?: PgHaType
  standbyCount?: PgStandbyCount
  tags?: PgTags
  ipAccessList?: PostgresIpAccessListEntry[]
  id?: PgIdProperty
  storageSize?: PgStorageSize
  state?: PgStateProperty
  createdAt?: PgCreatedAtProperty
  isPrimary?: PgIsPrimaryProperty
  connectionString?: string
  username?: string
  password?: string
  hostname?: string
  deletionProtection?: PgDeletionProtectionProperty
  earliestRestoreTime?: string
}
type PostgresServiceListItem = {
  name?: PgNameProperty
  provider?: PgProvider
  region?: PgRegion
  postgresVersion?: PgVersion
  size?: PgSize
  haType?: PgHaType
  standbyCount?: PgStandbyCount
  tags?: PgTags
  id?: PgIdProperty
  state?: PgStateProperty
  createdAt?: PgCreatedAtProperty
  isPrimary?: PgIsPrimaryProperty
  deletionProtection?: PgDeletionProtectionProperty
}
type PostgresIpAccessListRuleReference = { id: string }
type PostgresIpAccessListPatch = {
  add?: PostgresIpAccessListEntry[]
  remove?: PostgresIpAccessListRuleReference[]
}
type PostgresServicePatchRequest = {
  ipAccessList?: PostgresIpAccessListPatch
  name?: PgNameProperty
  size?: PgSize
  haType?: PgHaType
  standbyCount?: PgStandbyCount
  tags?: PgTags
  deletionProtection?: PgDeletionProtectionProperty
}
type PgPitrRestoreTargetProperty = string
type PostgresServiceRestoreRequest = {
  name: PgNameProperty
  restoreTarget: PgPitrRestoreTargetProperty
  pgConfig?: PgConfig
  pgBouncerConfig?: PgBouncerConfig
  tags?: PgTags
}
type PgPassword = string & string & string
type PostgresServiceSetPassword = { password?: PgPassword }
type PostgresServicePasswordResource = { password?: string }
type PostgresServiceSetState = { command?: 'restart' | 'promote' | 'switchover' }
type PostgresServiceReadReplicaRequest = {
  name: PgNameProperty
  pgConfig?: PgConfig
  pgBouncerConfig?: PgBouncerConfig
  tags?: PgTags
}
type PostgresInstanceConfig = { pgConfig: PgConfig; pgBouncerConfig: PgBouncerConfig }
type PostgresInstanceUpdateConfigResponse = {
  pgConfig: PgConfig
  pgBouncerConfig: PgBouncerConfig
  message?: string
}
type PostgresMetricDataPoint = { timestamp: number; value: number }
type PostgresMetricSeries = { label: string; dataPoints: PostgresMetricDataPoint[] }
type PostgresMetric = {
  key: string
  name: string
  unit: string
  description: string
  series: PostgresMetricSeries[]
}
type PostgresMetrics = { metrics: PostgresMetric[] }
type PostgresPrivateEndpointPort = { port: number; targetPort: number }
type PostgresPrivateEndpointVpcEndpoint = { vpcEndpointId: string; description?: string }
type PostgresPrivateEndpoint = {
  state: string
  endpointServiceName?: string
  endpointServiceId?: string
  privateHostname?: string
  privateDnsName?: string
  privateDnsVerificationState?: string
  ipAddressType: string
  ports: PostgresPrivateEndpointPort[]
  supportedRegions: string[]
  allowedVpcEndpoints: PostgresPrivateEndpointVpcEndpoint[]
}
type PostgresPrivateEndpointPostRequest = { supportedRegions?: string[] }
type PostgresPrivateEndpointPatchRequest = {
  allowedVpcEndpoints?: PostgresPrivateEndpointVpcEndpoint[]
  supportedRegions?: string[]
}
type PostgresBackup = { key: string; status: string; lastModified: string }
type PostgresSlowQueryPattern = {
  queryId: string
  queryText: string
  dbName: string
  dbUser: string
  dbOperation: string
  app: string
  callCount: number
  errorCount: number
  totalDurationUs: number
  avgDurationUs: number
  maxDurationUs: number
  p50DurationUs: number
  p95DurationUs: number
  p99DurationUs: number
  totalRows: number
  totalSharedBlksRead: number
  totalSharedBlksHit: number
  totalCpuTimeUs: number
  totalWalBytes: number
}
type PostgresQueryExecution = {
  timestamp: string
  queryId: string
  dbName: string
  dbUser: string
  dbOperation: string
  app: string
  queryText: string
  pid: string
  durationUs: number
  rows: number
  sharedBlksHit: number
  sharedBlksRead: number
  sharedBlksWritten: number
  sharedBlksDirtied: number
  sharedBlkReadTimeUs: number
  sharedBlkWriteTimeUs: number
  localBlksHit: number
  localBlksRead: number
  localBlksWritten: number
  localBlksDirtied: number
  tempBlksRead: number
  tempBlksWritten: number
  tempBlkReadTimeUs: number
  tempBlkWriteTimeUs: number
  walRecords: number
  walBytes: number
  walFpi: number
  cpuUserTimeUs: number
  cpuSysTimeUs: number
  jitFunctions: number
  jitGenerationTimeUs: number
  jitInliningTimeUs: number
  jitOptimizationTimeUs: number
  jitEmissionTimeUs: number
  jitDeformTimeUs: number
  parallelWorkersPlanned: number
  parallelWorkersLaunched: number
  errMessage?: string
  errSqlstate?: string
  errElevel?: number
  serverRole: string
  traceId?: string
  spanId?: string
}
type PostgresSlowQueryPatternDetail = {
  aggregate?: PostgresSlowQueryPattern
  recentExecutions: PostgresQueryExecution[]
}
type PostgresBlockingQuery = {
  database: string
  blockedQueryId: string
  blockedQuery: string
  blockedUsers: string[]
  blockedApps: string[]
  blockedPids: number[]
  lockType: string
  blockedMode: string
  blockingDatabase: string
  blockingQueryId: string
  blockingQuery: string
  blockingUsers: string[]
  blockingApps: string[]
  blockingPids: number[]
  blockingPrepared: boolean
  blockingInternal: boolean
  latestBlockingState: string
  latestBlockingXactSeconds: number | null
  latestBlockingBackendType: string
  blockingSeenWaiting: boolean
  sessions: number
  samples: number
  longestWaitSeconds: number | null
  lastSeen: string
}
type PostgresLogEntry = { timestamp: string; severity: string; body: string }
type OrganizationCloudRegionPrivateEndpointConfig = { endpointServiceId?: string }
type ByocInfrastructureTags = { [key: string]: string }
type ByocRestrictedFacts = {
  clusterName: string
  platformNodeGroup?: string
  availabilityZones?: string[]
  namespacePrefix?: string
  executorRoleArn?: string
  nodeRoleArns?: string[]
  imageMode: string
  imageRegistry?: string
  dataBucket: string
  backupBucket: string
  storageRoleArn: string
  scraperEndpoint?: string
  enableMonitoring?: boolean
  enableSnapshotController?: boolean
  enableAutoscaler?: boolean
}
type ByocInfrastructurePostRequest = {
  regionId:
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-southeast-2'
    | 'ca-central-1'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'il-central-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'us-west-2'
    | 'us-east1'
    | 'us-central1'
    | 'europe-west2'
    | 'europe-west4'
    | 'asia-southeast1'
    | 'asia-northeast1'
    | 'eastus'
    | 'eastus2'
    | 'westus3'
    | 'germanywestcentral'
    | 'centralus'
  accountId: string
  availabilityZoneSuffixes?: ('a' | 'b' | 'c' | 'd' | 'e' | 'f')[]
  vpcCidrRange?: string
  externalId?: string
  tenantId?: string
  servicePrincipalClientId?: string
  vpcId?: string
  privateSubnetIds?: string[]
  publicSubnetIds?: string[]
  gcpPodCidrRangeNames?: string[]
  gcpSharedVpcHostProjectId?: string
  tags?: ByocInfrastructureTags
  accessModel?: string
  restrictedFacts?: ByocRestrictedFacts
  displayName?: string
}
type ByocInfrastructureValidatePostRequest = {
  regionId:
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-southeast-2'
    | 'ca-central-1'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'il-central-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'us-west-2'
    | 'us-east1'
    | 'us-central1'
    | 'europe-west2'
    | 'europe-west4'
    | 'asia-southeast1'
    | 'asia-northeast1'
    | 'eastus'
    | 'eastus2'
    | 'westus3'
    | 'germanywestcentral'
    | 'centralus'
  accountId: string
  availabilityZoneSuffixes?: ('a' | 'b' | 'c' | 'd' | 'e' | 'f')[]
  vpcCidrRange?: string
  externalId?: string
  tenantId?: string
  servicePrincipalClientId?: string
  vpcId?: string
  privateSubnetIds?: string[]
  publicSubnetIds?: string[]
  gcpPodCidrRangeNames?: string[]
  gcpSharedVpcHostProjectId?: string
  tags?: ByocInfrastructureTags
  accessModel?: string
  restrictedFacts?: ByocRestrictedFacts
}
type ByocInfrastructureValidationCheck = {
  name?: string
  action?: string
  allowed?: boolean
  reason?: string
  group?: string
}
type ByocInfrastructureValidation = {
  cloudProvider?: 'gcp' | 'aws' | 'azure'
  allPassed?: boolean
  anyPassed?: boolean
  supported?: boolean
  checks?: ByocInfrastructureValidationCheck[]
}
type ByocInfrastructureEnrollmentTokenPostRequest = { ttlSeconds?: number }
type ByocInfrastructureEnrollmentToken = { token: string; expiresAt: string }
type ByocReportedRestrictedFacts = {
  clusterName?: string
  platformNodeGroup?: string
  availabilityZones?: string[]
  namespacePrefix?: string
  executorRoleArn?: string
  nodeRoleArns?: string[]
  imageMode?: string
  imageRegistry?: string
  dataBucket?: string
  backupBucket?: string
  storageRoleArn?: string
  scraperEndpoint?: string
  enableMonitoring?: boolean
  enableSnapshotController?: boolean
  enableAutoscaler?: boolean
}
type ByocConnectorComponent = {
  name?: string
  state?: string
  version?: string
  lastHeartbeatAt?: string
}
type ByocConnector = {
  lastHeartbeatAt?: string
  components?: ByocConnectorComponent[]
  platformState?: string
  platformDetail?: string
}
type ByocInfrastructureDetails = {
  id?: string
  state?: string
  accountId?: string
  regionId?:
    | 'ap-northeast-1'
    | 'ap-northeast-2'
    | 'ap-south-1'
    | 'ap-southeast-1'
    | 'ap-southeast-2'
    | 'ca-central-1'
    | 'eu-central-1'
    | 'eu-west-1'
    | 'eu-west-2'
    | 'il-central-1'
    | 'us-east-1'
    | 'us-east-2'
    | 'us-west-2'
    | 'us-east1'
    | 'us-central1'
    | 'europe-west2'
    | 'europe-west4'
    | 'asia-southeast1'
    | 'asia-northeast1'
    | 'eastus'
    | 'eastus2'
    | 'westus3'
    | 'germanywestcentral'
    | 'centralus'
  cloudProvider?: 'gcp' | 'aws' | 'azure'
  displayName?: string
  enablePrivateLink?: boolean
  enablePrivateLoadBalancer?: boolean
  enablePublicLoadBalancer?: boolean
  vpcCidrRange?: string
  vpcAvailabilityZoneList?: string[]
  isByoVpc?: boolean
  byoVpcId?: string
  byoVpcPrivateSubnetIds?: string[]
  byoVpcPodCidrRangeNames?: string[]
  byoVpcSharedVpcHostProjectId?: string
  gcpPscSubnetId?: string
  accessModel?: string
  restrictedFacts?: ByocReportedRestrictedFacts
  connector?: ByocConnector
}
type ByocInfrastructurePatchRequest = {
  displayName?: string
  enablePrivateLink?: boolean
  gcpPscSubnetId?: string
  enablePrivateLoadBalancer?: boolean
  enablePublicLoadBalancer?: boolean
  tags?: ByocInfrastructureTags
}
type ByocInfrastructureProgressStage = {
  name?: string
  status?: 'not_started' | 'pending' | 'waiting' | 'in_progress' | 'ready' | 'failed'
  updatedAt?: string
  message?: string
  subStages?: ByocInfrastructureProgressStage[]
}
type ByocInfrastructureProgress = {
  id?: string
  status?: 'not_started' | 'pending' | 'waiting' | 'in_progress' | 'ready' | 'failed'
  updatedAt?: string
  stages?: ByocInfrastructureProgressStage[]
}
type ByocInfrastructureTagsResponse = { tags: ByocInfrastructureTags }
type ByocInfrastructurePrivateEndpointConfig = { endpointName: string; privateDnsHostname: string }
type ByocCustomerAuthorizedAccess = {
  mode: string
  startTimestamp?: string
  durationSeconds?: number
  allowed: boolean
  windowEndTimestamp?: string
}
type ByocCustomerAuthorizedAccessPatchRequest = {
  mode: string
  startTimestamp?: string
  durationSeconds?: number
}
type CustomPrivateDnsMapping = { privateDnsName?: string; targetId?: string }
type ReversePrivateEndpointPrivateDnsMapping = { privateDnsName?: string; internalDnsName?: string }
type ReversePrivateEndpointDnsTarget = { id?: string; kind?: string; internalDnsName?: string }
type ReversePrivateEndpoint = {
  description?: string
  type?: 'VPC_ENDPOINT_SERVICE' | 'VPC_RESOURCE' | 'MSK_MULTI_VPC' | 'GCP_PSC_SERVICE_ATTACHMENT'
  vpcEndpointServiceName?: string | null
  vpcResourceConfigurationId?: string | null
  vpcResourceShareArn?: string | null
  mskClusterArn?: string | null
  mskAuthentication?: 'SASL_IAM' | 'SASL_SCRAM' | null
  gcpServiceAttachment?: string | null
  customPrivateDnsMappings?: CustomPrivateDnsMapping[]
  id?: string
  serviceId?: string
  endpointId?: string
  dnsNames?: string[]
  privateDnsNames?: string[]
  privateDnsMappings?: ReversePrivateEndpointPrivateDnsMapping[]
  dnsTargets?: ReversePrivateEndpointDnsTarget[]
  status?:
    | 'Unknown'
    | 'Provisioning'
    | 'Deleting'
    | 'Ready'
    | 'Failed'
    | 'PendingAcceptance'
    | 'Rejected'
    | 'Expired'
}
type CreateReversePrivateEndpoint = {
  description: string
  type: 'VPC_ENDPOINT_SERVICE' | 'VPC_RESOURCE' | 'MSK_MULTI_VPC' | 'GCP_PSC_SERVICE_ATTACHMENT'
  vpcEndpointServiceName?: string
  vpcResourceConfigurationId?: string
  vpcResourceShareArn?: string
  mskClusterArn?: string
  mskAuthentication?: 'SASL_IAM' | 'SASL_SCRAM'
  gcpServiceAttachment?: string
  customPrivateDnsMappings?: CustomPrivateDnsMapping[]
}
type UpdateReversePrivateEndpoint = { customPrivateDnsMappings?: CustomPrivateDnsMapping[] }
type PublicQueryApiEndpointListItem = {
  id: string
  name: string
  database: string
  apiKeyIds: string[]
  roles: string[]
  allowedOrigins: string[]
  url: string
  ownerType: 'user' | 'queryApiEndpoint'
}
type PublicQueryApiEndpointRequest = {
  name: string
  sql: string
  database: string
  parameters?: { [key: string]: string }
  apiKeyIds: string[]
  roles: string[]
  allowedOrigins?: string[]
}
type PublicQueryApiEndpoint = {
  id: string
  name: string
  sql: string
  database: string
  parameters: { [key: string]: string }
  apiKeyIds: string[]
  roles: string[]
  allowedOrigins: string[]
  url: string
  ownerType: 'user' | 'queryApiEndpoint'
}
type PublicSavedQueryListItem = { id: string; name: string; database: string }
type PublicSavedQueryRequest = {
  name: string
  sql: string
  database: string
  parameters?: { [key: string]: string }
}
type PublicSavedQuery = {
  id: string
  name: string
  sql: string
  database: string
  parameters: { [key: string]: string }
}
type UdfUploadSession = { uploadId: string; uploadUrl: string; expiresAt: string }
type UdfArgumentOutput = { name: string; type: string }
type Udf = {
  functionName: string
  version: number
  status: 'building' | 'error' | 'ready'
  runtime: 'python3.11' | 'native'
  type: 'executable' | 'executable_pool'
  arguments: UdfArgumentOutput[]
  returnType: string
  returnName: string | null
  poolSize: number | null
  commandReadTimeout: number
  commandWriteTimeout: number
  maxCommandExecutionTime: number | null
  memoryLimitMib: (number | null) | null
  sendChunkHeader: boolean
  deterministic: boolean
  format: string
  sandboxType: 'basic' | 'netenable'
  sandboxVersion: 'v1' | 'v2' | 'v3'
  error: string | null
  createdAt: string
  updatedAt: string
}
type UdfArgument = { name: string; type: string }
type UdfCreateRequest =
  | {
      uploadId: string
      runtime: 'python3.11' | 'native'
      arguments: UdfArgument[]
      returnType: string
      returnName?: (string | null) | null
      commandReadTimeout?: number
      commandWriteTimeout?: number
      memoryLimitMib?: (number | null) | null
      sendChunkHeader?: boolean
      deterministic?: boolean
      format?: string
      sandboxType?: 'basic' | 'netenable'
      type: 'executable'
      poolSize?: null
      maxCommandExecutionTime?: number | null
      functionName: string
    }
  | {
      uploadId: string
      runtime: 'python3.11' | 'native'
      arguments: UdfArgument[]
      returnType: string
      returnName?: (string | null) | null
      commandReadTimeout?: number
      commandWriteTimeout?: number
      memoryLimitMib?: (number | null) | null
      sendChunkHeader?: boolean
      deterministic?: boolean
      format?: string
      sandboxType?: 'basic' | 'netenable'
      type: 'executable_pool'
      poolSize?: number
      maxCommandExecutionTime?: number
      functionName: string
    }
type UdfAttachment = {
  functionName: string
  serviceId: string
  status: 'deployed' | 'deprovisioning' | 'error' | 'provisioning' | 'standby'
  version: number
}
type UdfVersionCreateRequest =
  | {
      uploadId: string
      runtime: 'python3.11' | 'native'
      arguments: UdfArgument[]
      returnType: string
      returnName?: (string | null) | null
      commandReadTimeout?: number
      commandWriteTimeout?: number
      memoryLimitMib?: (number | null) | null
      sendChunkHeader?: boolean
      deterministic?: boolean
      format?: string
      sandboxType?: 'basic' | 'netenable'
      type: 'executable'
      poolSize?: null
      maxCommandExecutionTime?: number | null
    }
  | {
      uploadId: string
      runtime: 'python3.11' | 'native'
      arguments: UdfArgument[]
      returnType: string
      returnName?: (string | null) | null
      commandReadTimeout?: number
      commandWriteTimeout?: number
      memoryLimitMib?: (number | null) | null
      sendChunkHeader?: boolean
      deterministic?: boolean
      format?: string
      sandboxType?: 'basic' | 'netenable'
      type: 'executable_pool'
      poolSize?: number
      maxCommandExecutionTime?: number
    }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v1/whoami': {
      $get:
        | {
            input: {}
            output: { status?: number; requestId?: string; result?: Whoami }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {}
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {}
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations': {
      $get:
        | {
            input: { query: { limit?: unknown; cursor?: string } }
            output: {
              status?: number
              requestId?: string
              result?: Organization[]
              limit?: number
              nextCursor?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; cursor?: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; cursor?: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId': {
      $get:
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; requestId?: string; result?: Organization }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string } } & { json: OrganizationPatchRequest }
            output: { status?: number; requestId?: string; result?: Organization }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & { json: OrganizationPatchRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { json: OrganizationPatchRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/prometheus': {
      $get:
        | {
            input: { param: { organizationId: string } } & { query: { filtered_metrics?: string } }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & { query: { filtered_metrics?: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { query: { filtered_metrics?: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/prometheus/discovery': {
      $get:
        | {
            input: { param: { organizationId: string } } & { query: { filtered_metrics?: string } }
            output: PrometheusDiscoveryTargetGroup[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & { query: { filtered_metrics?: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { query: { filtered_metrics?: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/roles': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: {
              status?: number
              requestId?: string
              result?: RBACRole[]
              limit?: number
              nextCursor?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string } } & { json: RoleCreateRequest }
            output: { status?: number; requestId?: string; result?: RBACRole }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & { json: RoleCreateRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { json: RoleCreateRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/roles/:roleId': {
      $get:
        | {
            input: { param: { organizationId: string; roleId: string } }
            output: { status?: number; requestId?: string; result?: RBACRole }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; roleId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; roleId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; roleId: string } } & {
              json: RoleUpdateRequest
            }
            output: { status?: number; requestId?: string; result?: RBACRole }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; roleId: string } } & {
              json: RoleUpdateRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; roleId: string } } & {
              json: RoleUpdateRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; roleId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; roleId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; roleId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/quotas': {
      $get:
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; requestId?: string; result?: OrganizationQuota[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/quotas/:quotaCode': {
      $get:
        | {
            input: { param: { organizationId: string; quotaCode: string } }
            output: { status?: number; requestId?: string; result?: OrganizationQuota }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; quotaCode: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; quotaCode: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/serviceProfiles': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: { region_id?: string; byoc_id?: string }
            }
            output: { status?: number; requestId?: string; result?: ServiceProfile[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { region_id?: string; byoc_id?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { region_id?: string; byoc_id?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/previews': {
      $get:
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; requestId?: string; result?: PublicPreview[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/previews/:previewId': {
      $patch:
        | {
            input: { param: { organizationId: string; previewId: string } } & {
              json: PublicPreviewPatchRequest
            }
            output: { status?: number; requestId?: string; result?: PublicPreview }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; previewId: string } } & {
              json: PublicPreviewPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; previewId: string } } & {
              json: PublicPreviewPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services': {
      $get:
        | {
            input: { param: { organizationId: string } } & { query: { filter?: unknown } }
            output: { status?: number; requestId?: string; result?: Service[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & { query: { filter?: unknown } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { query: { filter?: unknown } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string } } & { json: ServicePostRequest }
            output: { status?: number; requestId?: string; result?: ServicePostResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & { json: ServicePostRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { json: ServicePostRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: Service }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServicePatchRequest
            }
            output: { status?: number; requestId?: string; result?: Service }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServicePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServicePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpointConfig': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: PrivateEndpointConfig }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: ServiceQueryAPIEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: InstanceServiceQueryApiEndpointsPostRequest
            }
            output: { status?: number; requestId?: string; result?: ServiceQueryAPIEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: InstanceServiceQueryApiEndpointsPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: InstanceServiceQueryApiEndpointsPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/state': {
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceStatePatchRequest
            }
            output: { status?: number; requestId?: string; result?: Service }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceStatePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceStatePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/scaling': {
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceScalingPatchRequest
            }
            output: { status?: number; requestId?: string; result?: Service }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceScalingPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceScalingPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/replicaScaling': {
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceReplicaScalingPatchRequest
            }
            output: { status?: number; requestId?: string; result?: ServiceScalingPatchResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceReplicaScalingPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceReplicaScalingPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/password': {
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServicePasswordPatchRequest
            }
            output: { status?: number; requestId?: string; result?: ServicePasswordPatchResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServicePasswordPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServicePasswordPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpoint': {
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServicPrivateEndpointePostRequest
            }
            output: { status?: number; requestId?: string; result?: InstancePrivateEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServicPrivateEndpointePostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServicPrivateEndpointePostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/prometheus': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { filtered_metrics?: string }
            }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { filtered_metrics?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { filtered_metrics?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: ScalingSchedule }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ScalingSchedulePostRequest
            }
            output: { status?: number; requestId?: string; result?: ScalingSchedule }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ScalingSchedulePostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ScalingSchedulePostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: UpgradeWindow }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: UpgradeWindowPutRequest
            }
            output: { status?: number; requestId?: string; result?: UpgradeWindow }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: UpgradeWindowPutRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: UpgradeWindowPutRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: JwtProvider[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: JwtProviderPostRequest
            }
            output: { status?: number; requestId?: string; result?: JwtProvider }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: JwtProviderPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: JwtProviderPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string; jwtProviderName: string } }
            output: { status?: number; requestId?: string; result?: JwtProvider }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; jwtProviderName: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; jwtProviderName: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: {
              param: { organizationId: string; serviceId: string; jwtProviderName: string }
            } & { json: JwtProviderPutRequest }
            output: { status?: number; requestId?: string; result?: JwtProvider }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; jwtProviderName: string }
            } & { json: JwtProviderPutRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; jwtProviderName: string }
            } & { json: JwtProviderPutRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string; jwtProviderName: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; jwtProviderName: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; jwtProviderName: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: ServiceClickhouseSettingsList }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceClickhouseSettingsPatchRequest
            }
            output: {
              status?: number
              requestId?: string
              result?: ServiceClickhouseSettingsPatchResponse
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceClickhouseSettingsPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ServiceClickhouseSettingsPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/schema': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: {
              status?: number
              requestId?: string
              result?: ServiceClickhouseSettingsSchema
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string; settingName: string } }
            output: { status?: number; requestId?: string; result?: ServiceClickhouseSetting }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; settingName: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; settingName: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string; settingName: string } }
            output: {
              status?: number
              requestId?: string
              result?: ServiceClickhouseSettingDeleteResponse
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; settingName: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; settingName: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/backups': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: Backup[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/backups/:backupId': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string; backupId: string } }
            output: { status?: number; requestId?: string; result?: Backup }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; backupId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; backupId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/snapshots': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: {
              status?: number
              requestId?: string
              result?: Snapshot[]
              limit?: number
              totalCount?: number | null
              nextCursor?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/snapshots/:snapshotId': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string; snapshotId: string } }
            output: { status?: number; requestId?: string; result?: Snapshot }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; snapshotId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; snapshotId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: BackupConfiguration }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: BackupConfigurationPatchRequest
            }
            output: { status?: number; requestId?: string; result?: BackupConfiguration }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: BackupConfigurationPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: BackupConfigurationPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: SnapshotConfiguration }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: SnapshotConfigurationPatchRequest
            }
            output: { status?: number; requestId?: string; result?: SnapshotConfiguration }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: SnapshotConfigurationPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: SnapshotConfigurationPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: ReplicaAwareRouting }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ReplicaAwareRoutingPatchRequest
            }
            output: { status?: number; requestId?: string; result?: ReplicaAwareRouting }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ReplicaAwareRoutingPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ReplicaAwareRoutingPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: BackupBucket }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: BackupBucketPostRequest
            }
            output: { status?: number; requestId?: string; result?: BackupBucket }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: BackupBucketPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: BackupBucketPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: BackupBucketPatchRequest
            }
            output: { status?: number; requestId?: string; result?: BackupBucket }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: BackupBucketPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: BackupBucketPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/keys': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: {
              status?: number
              requestId?: string
              result?: ApiKey[]
              limit?: number
              totalCount?: number | null
              nextCursor?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string } } & { json: ApiKeyPostRequest }
            output: { status?: number; requestId?: string; result?: ApiKeyPostResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & { json: ApiKeyPostRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { json: ApiKeyPostRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/keys/:keyId': {
      $get:
        | {
            input: { param: { organizationId: string; keyId: string } }
            output: { status?: number; requestId?: string; result?: ApiKey }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; keyId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; keyId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; keyId: string } } & {
              json: ApiKeyPatchRequest
            }
            output: { status?: number; requestId?: string; result?: ApiKey }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; keyId: string } } & {
              json: ApiKeyPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; keyId: string } } & {
              json: ApiKeyPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; keyId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; keyId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; keyId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/members': {
      $get:
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; requestId?: string; result?: Member[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/members/:userId': {
      $get:
        | {
            input: { param: { organizationId: string; userId: string } }
            output: { status?: number; requestId?: string; result?: Member }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; userId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; userId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; userId: string } } & {
              json: MemberPatchRequest
            }
            output: { status?: number; requestId?: string; result?: Member }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; userId: string } } & {
              json: MemberPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; userId: string } } & {
              json: MemberPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; userId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; userId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; userId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/invitations': {
      $get:
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; requestId?: string; result?: Invitation[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string } } & { json: InvitationPostRequest }
            output: { status?: number; requestId?: string; result?: Invitation }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & { json: InvitationPostRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { json: InvitationPostRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/invitations/:invitationId': {
      $get:
        | {
            input: { param: { organizationId: string; invitationId: string } }
            output: { status?: number; requestId?: string; result?: Invitation }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; invitationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; invitationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; invitationId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; invitationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; invitationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/activities': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date?: string; to_date?: string }
            }
            output: { status?: number; requestId?: string; result?: Activity[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date?: string; to_date?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date?: string; to_date?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/activities/:activityId': {
      $get:
        | {
            input: { param: { organizationId: string; activityId: string } }
            output: { status?: number; requestId?: string; result?: Activity }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; activityId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; activityId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/notifications': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: {
                limit?: unknown
                cursor?: string
                severity?: string
                type?: string
                resource_id?: string
                resource_type?: string
                from_date?: string
                to_date?: string
              }
            }
            output: {
              status?: number
              requestId?: string
              result?: Notification[]
              limit?: number
              nextCursor?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: {
                limit?: unknown
                cursor?: string
                severity?: string
                type?: string
                resource_id?: string
                resource_type?: string
                from_date?: string
                to_date?: string
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: {
                limit?: unknown
                cursor?: string
                severity?: string
                type?: string
                resource_id?: string
                resource_type?: string
                from_date?: string
                to_date?: string
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/notificationTypes': {
      $get:
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; requestId?: string; result?: NotificationType[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/members/:userId/notificationSettings': {
      $get:
        | {
            input: { param: { organizationId: string; userId: string } } & {
              query: {
                limit?: unknown
                cursor?: string
                type?: string
                resource_id?: string
                resource_type?: string
              }
            }
            output: {
              status?: number
              requestId?: string
              result?: NotificationSetting[]
              limit?: number
              nextCursor?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; userId: string } } & {
              query: {
                limit?: unknown
                cursor?: string
                type?: string
                resource_id?: string
                resource_type?: string
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; userId: string } } & {
              query: {
                limit?: unknown
                cursor?: string
                type?: string
                resource_id?: string
                resource_type?: string
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; userId: string } } & {
              json: MemberNotificationSettingsPatchRequest
            }
            output: {
              status?: number
              requestId?: string
              result?: MemberNotificationSettingsPatchResponse
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; userId: string } } & {
              json: MemberNotificationSettingsPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; userId: string } } & {
              json: MemberNotificationSettingsPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/usageCost': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date: string; to_date: string; filter?: unknown }
            }
            output: { status?: number; requestId?: string; result?: UsageCost }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date: string; to_date: string; filter?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date: string; to_date: string; filter?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/observabilityUsageCost': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date: string; to_date: string }
            }
            output: { status?: number; requestId?: string; result?: ObservabilityUsageCost }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date: string; to_date: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date: string; to_date: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/inferenceUsageCost': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date: string; to_date: string }
            }
            output: { status?: number; requestId?: string; result?: InferenceUsageCost }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date: string; to_date: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { from_date: string; to_date: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/activeBalances': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; requestId?: string; result?: ActiveBalances }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/creditBalances': {
      $get:
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; requestId?: string; result?: CreditBalances }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: {
              status?: number
              requestId?: string
              result?: ClickPipe[]
              limit?: number
              totalCount?: number | null
              nextCursor?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickPipePostRequest
            }
            output: { status?: number; requestId?: string; result?: ClickPipe }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickPipePostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickPipePostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/context': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: ClickPipesServiceContext }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } }
            output: { status?: number; requestId?: string; result?: ClickPipe }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipePatchRequest
            }
            output: { status?: number; requestId?: string; result?: ClickPipe }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } }
            output: { status?: number; requestId?: string; result?: ClickPipeSettings }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipeSettingsPutRequest
            }
            output: { status?: number; requestId?: string; result?: ClickPipeSettings }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipeSettingsPutRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipeSettingsPutRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/schemaDiscovery': {
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickPipeSchemaDiscoveryRequest
            }
            output: {
              status?: number
              requestId?: string
              result?: ClickPipeSchemaDiscoveryResponse
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickPipeSchemaDiscoveryRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickPipeSchemaDiscoveryRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/scaling': {
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipeScalingPatchRequest
            }
            output: { status?: number; requestId?: string; result?: ClickPipe }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipeScalingPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipeScalingPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/state': {
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipeStatePatchRequest
            }
            output: { status?: number; requestId?: string; result?: ClickPipe }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipeStatePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickPipeId: string } } & {
              json: ClickPipeStatePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: ClickPipesCdcScaling }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickPipesCdcScalingPatchRequest
            }
            output: { status?: number; requestId?: string; result?: ClickPipesCdcScaling }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickPipesCdcScalingPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickPipesCdcScalingPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: ClickStackDashboardResponse[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateDashboardRequest
            }
            output: { status?: number; requestId?: string; result?: ClickStackDashboardResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateDashboardRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateDashboardRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId': {
      $get:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackDashboardId: string }
            }
            output: { status?: number; requestId?: string; result?: ClickStackDashboardResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackDashboardId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackDashboardId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackDashboardId: string }
            } & { json: ClickStackUpdateDashboardRequest }
            output: { status?: number; requestId?: string; result?: ClickStackDashboardResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackDashboardId: string }
            } & { json: ClickStackUpdateDashboardRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackDashboardId: string }
            } & { json: ClickStackUpdateDashboardRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackDashboardId: string }
            }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackDashboardId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackDashboardId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/validate': {
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateDashboardRequest
            }
            output: {
              status?: number
              requestId?: string
              result?: ClickStackValidateDashboardResponse
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateDashboardRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateDashboardRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                tag?: unknown
                search?: string
                source?: unknown
                state?: unknown
              }
            }
            output: { status?: number; requestId?: string; result?: ClickStackAlertResponse[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                tag?: unknown
                search?: string
                source?: unknown
                state?: unknown
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: {
                limit?: unknown
                offset?: unknown
                tag?: unknown
                search?: string
                source?: unknown
                state?: unknown
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateAlertRequest
            }
            output: { status?: number; requestId?: string; result?: ClickStackAlertResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateAlertRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateAlertRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: ClickStackSource[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackSource
            }
            output: { status?: number; requestId?: string; result?: ClickStackSource }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackSource
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackSource
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId': {
      $get:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSourceId: string }
            }
            output: { status?: number; requestId?: string; result?: ClickStackSource }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSourceId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSourceId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSourceId: string }
            } & { json: ClickStackSource }
            output: { status?: number; requestId?: string; result?: ClickStackSource }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSourceId: string }
            } & { json: ClickStackSource }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSourceId: string }
            } & { json: ClickStackSource }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSourceId: string }
            }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSourceId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSourceId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId': {
      $get:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            }
            output: { status?: number; requestId?: string; result?: ClickStackAlertResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            } & { json: ClickStackUpdateAlertRequest }
            output: { status?: number; requestId?: string; result?: ClickStackAlertResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            } & { json: ClickStackUpdateAlertRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            } & { json: ClickStackUpdateAlertRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced': {
      $post:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            } & { json: ClickStackSilenceAlertRequest }
            output: { status?: number; requestId?: string; result?: ClickStackAlertResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            } & { json: ClickStackSilenceAlertRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            } & { json: ClickStackSilenceAlertRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAlertId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; requestId?: string; result?: ClickStackWebhook[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackWebhookInput
            }
            output: { status?: number; requestId?: string; result?: ClickStackWebhook }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackWebhookInput
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackWebhookInput
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/validate': {
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackWebhookInput
            }
            output: {
              status?: number
              requestId?: string
              result?: ClickStackValidateWebhookResponse
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackWebhookInput
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackWebhookInput
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId': {
      $put:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackWebhookId: string }
            } & { json: ClickStackWebhookInput }
            output: { status?: number; requestId?: string; result?: ClickStackWebhook }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackWebhookId: string }
            } & { json: ClickStackWebhookInput }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackWebhookId: string }
            } & { json: ClickStackWebhookInput }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackWebhookId: string }
            }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackWebhookId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackWebhookId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: ClickStackRole[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateRoleRequest
            }
            output: { status?: number; requestId?: string; result?: ClickStackRole }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateRoleRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackCreateRoleRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId': {
      $get:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackRoleId: string }
            }
            output: { status?: number; requestId?: string; result?: ClickStackRole }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackRoleId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackRoleId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackRoleId: string }
            } & { json: ClickStackUpdateRoleRequest }
            output: { status?: number; requestId?: string; result?: ClickStackRole }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackRoleId: string }
            } & { json: ClickStackUpdateRoleRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackRoleId: string }
            } & { json: ClickStackUpdateRoleRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackRoleId: string }
            }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackRoleId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackRoleId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; requestId?: string; result?: ClickStackSavedSearch[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackSavedSearchInput
            }
            output: { status?: number; requestId?: string; result?: ClickStackSavedSearch }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackSavedSearchInput
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackSavedSearchInput
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId': {
      $get:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSavedSearchId: string }
            }
            output: { status?: number; requestId?: string; result?: ClickStackSavedSearch }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSavedSearchId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSavedSearchId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSavedSearchId: string }
            } & { json: ClickStackSavedSearchInput }
            output: { status?: number; requestId?: string; result?: ClickStackSavedSearch }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSavedSearchId: string }
            } & { json: ClickStackSavedSearchInput }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSavedSearchId: string }
            } & { json: ClickStackSavedSearchInput }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSavedSearchId: string }
            }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSavedSearchId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackSavedSearchId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/apps': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; requestId?: string; result?: ClickStackAppListItem[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { limit?: unknown; offset?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackAppInput
            }
            output: { status?: number; requestId?: string; result?: ClickStackApp }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackAppInput
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackAppInput
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/apps/:clickStackAppId': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string; clickStackAppId: string } }
            output: { status?: number; requestId?: string; result?: ClickStackApp }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickStackAppId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickStackAppId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAppId: string }
            } & { json: ClickStackAppUpdateInput }
            output: { status?: number; requestId?: string; result?: ClickStackApp }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAppId: string }
            } & { json: ClickStackAppUpdateInput }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; clickStackAppId: string }
            } & { json: ClickStackAppUpdateInput }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string; clickStackAppId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickStackAppId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; clickStackAppId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/apps/validate': {
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackAppInput
            }
            output: { status?: number; requestId?: string; result?: ClickStackAppValidateResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackAppInput
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: ClickStackAppInput
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres': {
      $post:
        | {
            input: { param: { organizationId: string } } & { json: PostgresServicePostRequest }
            output: { status?: number; requestId?: string; result?: PostgresService }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & { json: PostgresServicePostRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { json: PostgresServicePostRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; requestId?: string; result?: PostgresServiceListItem[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/prometheus': {
      $get:
        | {
            input: { param: { organizationId: string } }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; requestId?: string; result?: PostgresService }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServicePatchRequest
            }
            output: { status?: number; requestId?: string; result?: PostgresService }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServicePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServicePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/caCertificates': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/restoredService': {
      $post:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceRestoreRequest
            }
            output: { status?: number; requestId?: string; result?: PostgresService }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceRestoreRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceRestoreRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/password': {
      $patch:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceSetPassword
            }
            output: {
              status?: number
              requestId?: string
              result?: PostgresServicePasswordResource
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceSetPassword
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceSetPassword
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/state': {
      $patch:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceSetState
            }
            output: { status?: number; requestId?: string; result?: PostgresService }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceSetState
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceSetState
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/readReplica': {
      $post:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceReadReplicaRequest
            }
            output: { status?: number; requestId?: string; result?: PostgresService }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceReadReplicaRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresServiceReadReplicaRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/config': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; requestId?: string; result?: PostgresInstanceConfig }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresInstanceConfig
            }
            output: {
              status?: number
              requestId?: string
              result?: PostgresInstanceUpdateConfigResponse
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresInstanceConfig
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresInstanceConfig
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresInstanceConfig
            }
            output: {
              status?: number
              requestId?: string
              result?: PostgresInstanceUpdateConfigResponse
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresInstanceConfig
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresInstanceConfig
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/prometheus': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/metrics': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: { from_date: string; to_date: string; bucket_size_seconds?: unknown }
            }
            output: { status?: number; requestId?: string; result?: PostgresMetrics }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: { from_date: string; to_date: string; bucket_size_seconds?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: { from_date: string; to_date: string; bucket_size_seconds?: unknown }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; requestId?: string; result?: PostgresPrivateEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPostRequest
            }
            output: { status?: number; requestId?: string; result?: PostgresPrivateEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPatchRequest
            }
            output: { status?: number; requestId?: string; result?: PostgresPrivateEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              json: PostgresPrivateEndpointPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; postgresId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/backups': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: {
              status?: number
              requestId?: string
              result?: PostgresBackup[]
              limit?: number
              totalCount?: number | null
              nextCursor?: string | null
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: {
                from_date: string
                to_date: string
                db_name?: string
                db_user?: string
                db_operation?: string
                app?: string
                sort_by?:
                  | 'total_duration'
                  | 'avg_duration'
                  | 'call_count'
                  | 'total_blks_read'
                  | 'total_cpu_time'
                  | 'error_count'
                  | 'max_duration'
                  | 'p50_duration'
                  | 'p95_duration'
                  | 'p99_duration'
                  | 'total_rows'
                  | 'total_shared_blks_hit'
                  | 'total_wal_bytes'
                sort_order?: 'asc' | 'desc'
                limit?: unknown
                offset?: unknown
              }
            }
            output: { status?: number; requestId?: string; result?: PostgresSlowQueryPattern[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: {
                from_date: string
                to_date: string
                db_name?: string
                db_user?: string
                db_operation?: string
                app?: string
                sort_by?:
                  | 'total_duration'
                  | 'avg_duration'
                  | 'call_count'
                  | 'total_blks_read'
                  | 'total_cpu_time'
                  | 'error_count'
                  | 'max_duration'
                  | 'p50_duration'
                  | 'p95_duration'
                  | 'p99_duration'
                  | 'total_rows'
                  | 'total_shared_blks_hit'
                  | 'total_wal_bytes'
                sort_order?: 'asc' | 'desc'
                limit?: unknown
                offset?: unknown
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: {
                from_date: string
                to_date: string
                db_name?: string
                db_user?: string
                db_operation?: string
                app?: string
                sort_by?:
                  | 'total_duration'
                  | 'avg_duration'
                  | 'call_count'
                  | 'total_blks_read'
                  | 'total_cpu_time'
                  | 'error_count'
                  | 'max_duration'
                  | 'p50_duration'
                  | 'p95_duration'
                  | 'p99_duration'
                  | 'total_rows'
                  | 'total_shared_blks_hit'
                  | 'total_wal_bytes'
                sort_order?: 'asc' | 'desc'
                limit?: unknown
                offset?: unknown
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns/:queryId': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string; queryId: string } } & {
              query: {
                db_name: string
                db_user: string
                db_operation: string
                app?: string
                timestamp?: string
              }
            }
            output: { status?: number; requestId?: string; result?: PostgresSlowQueryPatternDetail }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string; queryId: string } } & {
              query: {
                db_name: string
                db_user: string
                db_operation: string
                app?: string
                timestamp?: string
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string; queryId: string } } & {
              query: {
                db_name: string
                db_user: string
                db_operation: string
                app?: string
                timestamp?: string
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/blockingQueries': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: {
                from_date: string
                to_date: string
                db_name?: string
                db_user?: string
                app?: string
                limit?: unknown
                offset?: unknown
              }
            }
            output: { status?: number; requestId?: string; result?: PostgresBlockingQuery[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: {
                from_date: string
                to_date: string
                db_name?: string
                db_user?: string
                app?: string
                limit?: unknown
                offset?: unknown
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: {
                from_date: string
                to_date: string
                db_name?: string
                db_user?: string
                app?: string
                limit?: unknown
                offset?: unknown
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/postgres/:postgresId/logs': {
      $get:
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: {
                from_date: string
                to_date: string
                body_contains?: string
                severity?:
                  | 'DEBUG'
                  | 'LOG'
                  | 'INFO'
                  | 'NOTICE'
                  | 'WARNING'
                  | 'ERROR'
                  | 'FATAL'
                  | 'PANIC'
                sort_order?: 'asc' | 'desc'
                limit?: unknown
                offset?: unknown
              }
            }
            output: { status?: number; requestId?: string; result?: PostgresLogEntry[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: {
                from_date: string
                to_date: string
                body_contains?: string
                severity?:
                  | 'DEBUG'
                  | 'LOG'
                  | 'INFO'
                  | 'NOTICE'
                  | 'WARNING'
                  | 'ERROR'
                  | 'FATAL'
                  | 'PANIC'
                sort_order?: 'asc' | 'desc'
                limit?: unknown
                offset?: unknown
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; postgresId: string } } & {
              query: {
                from_date: string
                to_date: string
                body_contains?: string
                severity?:
                  | 'DEBUG'
                  | 'LOG'
                  | 'INFO'
                  | 'NOTICE'
                  | 'WARNING'
                  | 'ERROR'
                  | 'FATAL'
                  | 'PANIC'
                sort_order?: 'asc' | 'desc'
                limit?: unknown
                offset?: unknown
              }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/privateEndpointConfig': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: { cloud_provider: string; region_id: string }
            }
            output: {
              status?: number
              requestId?: string
              result?: OrganizationCloudRegionPrivateEndpointConfig
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { cloud_provider: string; region_id: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { cloud_provider: string; region_id: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/byocInfrastructure': {
      $post:
        | {
            input: { param: { organizationId: string } } & { json: ByocInfrastructurePostRequest }
            output: { status?: number; requestId?: string; result?: ByocConfig }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & { json: ByocInfrastructurePostRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { json: ByocInfrastructurePostRequest }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/byocInfrastructure/validate': {
      $post:
        | {
            input: { param: { organizationId: string } } & {
              json: ByocInfrastructureValidatePostRequest
            }
            output: { status?: number; requestId?: string; result?: ByocInfrastructureValidation }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              json: ByocInfrastructureValidatePostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              json: ByocInfrastructureValidatePostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/enrollmentToken': {
      $post:
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } } & {
              json: ByocInfrastructureEnrollmentTokenPostRequest
            }
            output: {
              status?: number
              requestId?: string
              result?: ByocInfrastructureEnrollmentToken
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } } & {
              json: ByocInfrastructureEnrollmentTokenPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } } & {
              json: ByocInfrastructureEnrollmentTokenPostRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId': {
      $get:
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; requestId?: string; result?: ByocInfrastructureDetails }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } } & {
              json: ByocInfrastructurePatchRequest
            }
            output: { status?: number; requestId?: string; result?: ByocConfig }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } } & {
              json: ByocInfrastructurePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } } & {
              json: ByocInfrastructurePatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/progress': {
      $get:
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; requestId?: string; result?: ByocInfrastructureProgress }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/tags': {
      $get:
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; requestId?: string; result?: ByocInfrastructureTagsResponse }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/privateEndpointConfig': {
      $get:
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: {
              status?: number
              requestId?: string
              result?: ByocInfrastructurePrivateEndpointConfig
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess': {
      $get:
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; requestId?: string; result?: ByocCustomerAuthorizedAccess }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } } & {
              json: ByocCustomerAuthorizedAccessPatchRequest
            }
            output: { status?: number; requestId?: string; result?: ByocCustomerAuthorizedAccess }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } } & {
              json: ByocCustomerAuthorizedAccessPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; byocInfrastructureId: string } } & {
              json: ByocCustomerAuthorizedAccessPatchRequest
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; requestId?: string; result?: ReversePrivateEndpoint[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: CreateReversePrivateEndpoint
            }
            output: { status?: number; requestId?: string; result?: ReversePrivateEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: CreateReversePrivateEndpoint
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: CreateReversePrivateEndpoint
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId': {
      $get:
        | {
            input: {
              param: { organizationId: string; serviceId: string; reversePrivateEndpointId: string }
            }
            output: { status?: number; requestId?: string; result?: ReversePrivateEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; reversePrivateEndpointId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; reversePrivateEndpointId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              param: { organizationId: string; serviceId: string; reversePrivateEndpointId: string }
            }
            output: { status?: number; requestId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; reversePrivateEndpointId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; reversePrivateEndpointId: string }
            }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: {
              param: { organizationId: string; serviceId: string; reversePrivateEndpointId: string }
            } & { json: UpdateReversePrivateEndpoint }
            output: { status?: number; requestId?: string; result?: ReversePrivateEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; reversePrivateEndpointId: string }
            } & { json: UpdateReversePrivateEndpoint }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; serviceId: string; reversePrivateEndpointId: string }
            } & { json: UpdateReversePrivateEndpoint }
            output: { status?: number; error?: string; requestId?: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              result: PublicQueryApiEndpointListItem[]
              limit: number
              totalCount: number | null
              nextCursor: string | null
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { status: number; requestId: string; result: PublicQueryApiEndpoint }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId': {
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: { status: number; requestId: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: { status: number; requestId: string; result: PublicQueryApiEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { status: number; requestId: string; result: PublicQueryApiEndpoint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string; serviceId: string; endpointId: string } } & {
              json: PublicQueryApiEndpointRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries': {
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              result: PublicSavedQueryListItem[]
              limit: number
              totalCount: number | null
              nextCursor: string | null
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: { status: number; requestId: string; result: PublicSavedQuery }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string; serviceId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId': {
      $delete:
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: { status: number; requestId: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: { status: number; requestId: string; result: PublicSavedQuery }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: { status: number; requestId: string; result: PublicSavedQuery }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string; serviceId: string; queryId: string } } & {
              json: PublicSavedQueryRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/udfUploads/url': {
      $post:
        | {
            input: { param: { organizationId: string } }
            output: { status: number; requestId: string; result: UdfUploadSession }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { organizationId: string } }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/udfs': {
      $get:
        | {
            input: { param: { organizationId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              result: Udf[]
              limit: number
              totalCount: number | null
              nextCursor: string | null
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string } } & { json: UdfCreateRequest }
            output: { status: number; requestId: string; result: Udf }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { organizationId: string } } & { json: UdfCreateRequest }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string } } & { json: UdfCreateRequest }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string } } & { json: UdfCreateRequest }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string } } & { json: UdfCreateRequest }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 410
          }
        | {
            input: { param: { organizationId: string } } & { json: UdfCreateRequest }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/udfs/:functionName': {
      $delete:
        | {
            input: { param: { organizationId: string; functionName: string } }
            output: { status: number; requestId: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; functionName: string } }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; functionName: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; functionName: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string; functionName: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { organizationId: string; functionName: string } }
            output: { status: number; requestId: string; result: Udf }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; functionName: string } }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; functionName: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; functionName: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/udfs/:functionName/attachments': {
      $get:
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              result: UdfAttachment[]
              limit: number
              totalCount: number | null
              nextCursor: string | null
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId': {
      $delete:
        | {
            input: { param: { organizationId: string; functionName: string; serviceId: string } }
            output: { status: number; requestId: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; functionName: string; serviceId: string } }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; functionName: string; serviceId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; functionName: string; serviceId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string; functionName: string; serviceId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $get:
        | {
            input: { param: { organizationId: string; functionName: string; serviceId: string } }
            output: { status: number; requestId: string; result: UdfAttachment }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; functionName: string; serviceId: string } }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; functionName: string; serviceId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; functionName: string; serviceId: string } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: {
              param: { organizationId: string; functionName: string; serviceId: string }
            } & { json: { version?: number } }
            output: { status: number; requestId: string; result: UdfAttachment }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              param: { organizationId: string; functionName: string; serviceId: string }
            } & { json: { version?: number } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              param: { organizationId: string; functionName: string; serviceId: string }
            } & { json: { version?: number } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { organizationId: string; functionName: string; serviceId: string }
            } & { json: { version?: number } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              param: { organizationId: string; functionName: string; serviceId: string }
            } & { json: { version?: number } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              param: { organizationId: string; functionName: string; serviceId: string }
            } & { json: { version?: number } }
            output: {
              error: string
              code: 'SERVICE_IDLE' | 'SERVICE_NOT_RUNNING' | 'SERVICE_STOPPED'
              serviceState:
                | 'starting'
                | 'stopping'
                | 'terminating'
                | 'softdeleting'
                | 'awaking'
                | 'partially_running'
                | 'provisioning'
                | 'running'
                | 'stopped'
                | 'terminated'
                | 'softdeleted'
                | 'degraded'
                | 'failed'
                | 'idle'
              canWake: boolean
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 424
          }
        | {
            input: {
              param: { organizationId: string; functionName: string; serviceId: string }
            } & { json: { version?: number } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/udfs/:functionName/versions': {
      $get:
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              result: Udf[]
              limit: number
              totalCount: number | null
              nextCursor: string | null
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              query: { cursor?: string; limit?: unknown }
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              json: UdfVersionCreateRequest
            }
            output: { status: number; requestId: string; result: Udf }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              json: UdfVersionCreateRequest
            }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              json: UdfVersionCreateRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              json: UdfVersionCreateRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              json: UdfVersionCreateRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              json: UdfVersionCreateRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 410
          }
        | {
            input: { param: { organizationId: string; functionName: string } } & {
              json: UdfVersionCreateRequest
            }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v1/organizations/:organizationId/udfs/:functionName/versions/:version': {
      $delete:
        | {
            input: { param: { organizationId: string; functionName: string; version: unknown } }
            output: { status: number; requestId: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organizationId: string; functionName: string; version: unknown } }
            output: {
              error: string
              issues?: { path: (string | number)[]; code: string; message: string }[]
              status: number
              requestId: string
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organizationId: string; functionName: string; version: unknown } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organizationId: string; functionName: string; version: unknown } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { organizationId: string; functionName: string; version: unknown } }
            output: { error: string; status: number; requestId: string }
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
