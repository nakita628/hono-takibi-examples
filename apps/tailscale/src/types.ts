type Device = {
  addresses?: string[]
  id?: string
  nodeId?: string
  user?: string
  name?: string
  hostname?: string
  clientVersion?: string
  updateAvailable?: boolean
  os?: string
  created?: string
  connectedToControl?: boolean
  lastSeen?: string
  keyExpiryDisabled?: boolean
  expires?: string
  authorized?: boolean
  isExternal?: boolean
  multipleConnections?: boolean
  machineKey?: string
  nodeKey?: string
  blocksIncomingConnections?: boolean
  enabledRoutes?: string[]
  advertisedRoutes?: string[]
  clientConnectivity?: {
    endpoints?: string[]
    mappingVariesByDestIP?: boolean
    latency?: { [key: string]: { preferred?: boolean; latencyMs?: number } }
    clientSupports?: {
      hairPinning?: boolean | null
      ipv6?: boolean | null
      pcp?: boolean | null
      pmp?: boolean | null
      udp?: boolean | null
      upnp?: boolean | null
    }
  }
  tags?: string[]
  tailnetLockError?: string
  tailnetLockKey?: string
  sshEnabled?: boolean
  postureIdentity?: { serialNumbers?: string[]; disabled?: boolean }
  postureStatus?: { passing?: boolean; impacting?: boolean; failingAssertions?: string[] }
  isEphemeral?: boolean
  distro?: { name?: string; version?: string; codeName?: string }
}
type Error = { message: string }
type DeviceRoutes = { advertisedRoutes?: string[]; enabledRoutes?: string[] }
type DevicePostureAttributes = {
  attributes?: { [key: string]: string | number | boolean }
  expiries?: { [key: string]: string }
}
type DeviceInvite = {
  id?: string
  created?: string
  tailnetId?: bigint
  deviceId?: bigint
  sharerId?: bigint
  multiUse?: boolean
  allowExitNode?: boolean
  email?: string
  lastEmailSentAt?: string
  inviteUrl?: string
  accepted?: boolean
  acceptedBy?: { id?: bigint; loginName?: string; profilePicUrl?: string }
}
type UserInvite = {
  id: string
  role: 'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor'
  tailnetId: bigint
  inviterId: bigint
  email?: string
  lastEmailSentAt?: string
  inviteUrl?: string
}
type ConfigurationAuditLog = {
  eventTime: string
  type: 'CONFIG'
  deferredAt?: string
  eventGroupID: string
  origin:
    | 'ADMIN_CONSOLE'
    | 'CONFIG_API'
    | 'CONTROL'
    | 'IDENTITY_PROVIDER'
    | 'NODE'
    | 'SUPPORT_REQUEST'
    | 'STRIPE'
    | 'SECURITY_NOTIFICATION'
    | 'LEGAL_NOTIFICATION'
    | 'BORDER0_API'
  actor: {
    id?: string
    type?:
      | 'USER'
      | 'NODE'
      | 'AUTOMATED_WORKER'
      | 'OAUTH_CLIENT'
      | 'SCIM'
      | 'MULLVAD'
      | 'LOGSTREAM'
      | 'SECRET_SCANNER'
      | 'PAM_CONNECTOR'
      | 'PAM_SERVICE_ACCOUNT'
    loginName?: string
    displayName?: string
    tags?: string[]
  }
  target: {
    id?: string
    name?: string
    type?:
      | 'TAILNET'
      | 'USER'
      | 'GROUP'
      | 'NODE'
      | 'API_KEY'
      | 'INVITE'
      | 'SHARE'
      | 'BILLING'
      | 'ADMIN_CONSOLE'
      | 'WEB_INTERFACE'
      | 'WEBHOOK_ENDPOINT'
      | 'FAILED_REQUEST'
    isEphemeral?: boolean
    property?:
      | 'ACL'
      | 'ACL_TAGS'
      | 'ACCOUNT_EMAIL'
      | 'ADDRESS'
      | 'ALLOWED_IPS'
      | 'AUTO_APPROVED_ROUTES'
      | 'ATTRIBUTES'
      | 'BILLING_OWNER'
      | 'COLLECT_SERVICES'
      | 'COLLECT_POSTURE_IDENTITY'
      | 'MULLVAD_VPN'
      | 'DNS_CONFIG'
      | 'EMAIL'
      | 'EXIT_NODE'
      | 'FEATURE'
      | 'FILE_SHARING'
      | 'HTTPS'
      | 'KEY_EXPIRY_TIME'
      | 'KEY_EXPIRY'
      | 'LOG_EXIT_FLOWS'
      | 'LOGSTREAM_ENDPOINT'
      | 'MAGIC_DNS'
      | 'MACHINE_AUTH_NEEDED'
      | 'MACHINE_APPROVAL_NEEDED'
      | 'USER_APPROVAL_REQUIRED'
      | 'MACHINE_NAME'
      | 'MAX_KEY_DURATION'
      | 'NETWORK_FLOW_LOGGING'
      | 'GEOSTEERING'
      | 'NODE_SHARE'
      | 'TAILNET_INVITE'
      | 'PAYMENT_INFO'
      | 'POSTURE_IDENTITY'
      | 'POSTURE_INTEGRATION'
      | 'USER_ROLE'
      | 'SCIM'
      | 'SECURITY_EMAIL'
      | 'STRIPE_CUSTOMER_ID'
      | 'SUBSCRIPTION'
      | 'SUBSCRIBED_EVENTS'
      | 'SUPPORT_EMAIL'
      | 'SECRET'
      | 'TCD'
      | 'TKA'
      | 'AUTH_PROVIDER'
      | 'ROUTE_SELECTION'
  }
  action:
    | 'LOGIN'
    | 'LOGOUT'
    | 'CREATE'
    | 'UPDATE'
    | 'DELETE'
    | 'CANCEL'
    | 'REVOKE'
    | 'APPROVE'
    | 'SUSPEND'
    | 'RESTORE'
    | 'ENABLE'
    | 'DISABLE'
    | 'ACCEPT'
    | 'EXPIRED'
    | 'PUSH_USER'
    | 'PUSH_GROUP'
    | 'VERIFY'
    | 'JOIN_WAITLIST'
    | 'INVITE'
    | 'JOIN'
    | 'LEAVE'
    | 'RESEND'
    | 'MIGRATE_AUTH_PROVIDER'
  old?: string | number | number | boolean | any[] | { [key: string]: unknown }
  new?: string | number | number | boolean | any[] | { [key: string]: unknown }
  actionDetails?: string
  error?: string
}
type ConnectionCounts = {
  proto?:
    | 'ah'
    | 'dccp'
    | 'egp'
    | 'esp'
    | 'gre'
    | 'icmp'
    | 'igmp'
    | 'igp'
    | 'ipv4'
    | 'ipv6-icmp'
    | 'sctp'
    | 'tcp'
    | 'udp'
  src?: string
  dst?: string
  txPkts?: number
  txBytes?: number
  rxPkts?: number
  rxBytes?: number
}
type NetworkFlowLog = {
  logged?: string
  nodeId?: string
  start?: string
  end?: string
  virtualTraffic?: ConnectionCounts[]
  subnetTraffic?: ConnectionCounts[]
  exitTraffic?: ConnectionCounts[]
  physicalTraffic?: ConnectionCounts[]
}
type LogType = 'configuration' | 'network'
type LogstreamEndpointPublishingStatus = {
  lastActivity: string
  lastError: string
  maxBodySize: number
  numBytesSent: number
  numEntriesSent: number
  numSpoofedEntries: number
  numTotalRequests: number
  numFailedRequests: number
  rateBytesSent: number
  rateEntriesSent: number
  rateTotalRequests: number
  rateFailedRequests: number
}
type LogstreamEndpointConfiguration = {
  logType?: LogType
  destinationType?:
    | 'splunk'
    | 'elastic'
    | 'panther'
    | 'cribl'
    | 'crowdstrike'
    | 'datadog'
    | 'axiom'
    | 's3'
  url?: string
  user?: string
  uploadPeriodMinutes?: number
  compressionFormat?: 'zstd' | 'gzip' | 'none'
  token?: string
  s3Bucket?: string
  s3Region?: string
  s3KeyPrefix?: string
  s3AuthenticationType?: 'accesskey' | 'rolearn'
  s3AccessKeyId?: string
  s3SecretAccessKey?: string
  s3RoleArn?: string
  s3ExternalId?: string
  gcsBucket?: string
  gcsKeyPrefix?: string
  gcsScopes?: string[]
  gcsCredentials?: string
}
type AwsExternalId = { externalId?: string; tailscaleAwsAccountId?: string }
type DnsPreferences = { magicDNS: boolean }
type DnsSearchPaths = { searchPaths: string[] }
type SplitDns = { [key: string]: string[] | null }
type DnsConfigurationResolver = { address?: string; useWithExitNode?: boolean }
type DnsConfigurationPreferences = { overrideLocalDNS?: boolean; magicDNS?: boolean }
type DnsConfiguration = {
  nameservers?: DnsConfigurationResolver[]
  splitDNS?: { [key: string]: DnsConfigurationResolver[] | null }
  searchPaths?: string[]
  preferences?: DnsConfigurationPreferences
}
type KeyCapabilities = {
  devices?: {
    create?: {
      reusable?: boolean
      ephemeral?: boolean
      preauthorized?: boolean
      tags?: string[]
      nodeAttributes?: { [key: string]: string | number | boolean }
    }
  }
}
type Key = {
  id?: string
  key?: string
  keyType?: 'auth' | 'client' | 'api' | 'federated'
  expirySeconds?: bigint
  created?: string
  updated?: string
  expires?: string
  revoked?: string
  capabilities?: KeyCapabilities
  scopes?: string[]
  tags?: string[]
  description?: string
  invalid?: boolean
  userId?: string
  audience?: string
  issuer?: string
  subject?: string
  customClaimRules?: { [key: string]: string }
}
type PostureIntegration = {
  provider?: 'falcon' | 'intune' | 'jamfpro' | 'kandji' | 'kolide' | 'sentinelone'
  cloudId?: string
  clientId?: string
  tenantId?: string
  clientSecret?: string
  id?: string
  configUpdated?: string
  status?: {
    lastSync?: string
    error?: string
    providerHostCount?: number
    matchedCount?: number
    possibleMatchedCount?: number
  }
}
type User = {
  id?: string
  displayName?: string
  loginName?: string
  profilePicUrl?: string
  tailnetId?: string
  created?: string
  type?: 'member' | 'shared'
  role?: 'owner' | 'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor'
  status?: 'active' | 'idle' | 'suspended' | 'needs-approval' | 'over-billing-limit'
  deviceCount?: number
  lastSeen?: string
  currentlyConnected?: boolean
}
type Contact = { email?: string; fallbackEmail?: string; needsVerification?: boolean }
type Webhook = {
  endpointId?: string
  endpointUrl?: string
  providerType?: 'slack' | 'mattermost' | 'googlechat' | 'discord'
  creatorLoginName?: string
  created?: string
  lastModified?: string
  subscriptions?: (
    | 'nodeCreated'
    | 'nodeNeedsApproval'
    | 'nodeApproved'
    | 'nodeKeyExpiringInOneDay'
    | 'nodeKeyExpired'
    | 'nodeDeleted'
    | 'nodeSigned'
    | 'nodeNeedsSignature'
    | 'policyUpdate'
    | 'userCreated'
    | 'userNeedsApproval'
    | 'userSuspended'
    | 'userRestored'
    | 'userDeleted'
    | 'userApproved'
    | 'userRoleUpdated'
    | 'subnetIPForwardingNotEnabled'
    | 'exitNodeIPForwardingNotEnabled'
  )[]
  secret?: string
}
type ProviderType = 'slack' | 'mattermost' | 'googlechat' | 'discord'
type Subscriptions = (
  | 'nodeCreated'
  | 'nodeNeedsApproval'
  | 'nodeApproved'
  | 'nodeKeyExpiringInOneDay'
  | 'nodeKeyExpired'
  | 'nodeDeleted'
  | 'nodeSigned'
  | 'nodeNeedsSignature'
  | 'policyUpdate'
  | 'userCreated'
  | 'userNeedsApproval'
  | 'userSuspended'
  | 'userRestored'
  | 'userDeleted'
  | 'userApproved'
  | 'userRoleUpdated'
  | 'subnetIPForwardingNotEnabled'
  | 'exitNodeIPForwardingNotEnabled'
)[]
type TailnetSettings = {
  aclsExternallyManagedOn?: boolean | null
  aclsExternalLink?: string
  adminConsoleSessionTimeoutMinutes?: number
  devicesApprovalOn?: boolean | null
  devicesAutoUpdatesOn?: boolean | null
  devicesKeyDurationDays?: number
  usersApprovalOn?: boolean | null
  usersRoleAllowedToJoinExternalTailnets?: 'none' | 'admin' | 'member'
  networkFlowLoggingOn?: boolean | null
  regionalRoutingOn?: boolean | null
  routeSelection?:
    | 'active-passive-failover'
    | 'regional-routing'
    | 'regional-routing-failover'
    | 'magicroute'
  postureIdentityCollectionOn?: boolean | null
  httpsEnabled?: boolean | null
}
type VIPServiceInfo = {
  id?: string
  name?: string
  displayName?: string
  addrs?: string[]
  comment?: string
  ports?: string[]
  tags?: string[]
}
type VIPServiceInfoPut = { addrs?: string[] } & VIPServiceInfo
type ServiceHostInfo = {
  stableNodeID?: string
  approvalLevel?: 'not-approved' | 'approved:auto' | 'approved:manual'
  configured?: string
}
type VIPServiceApproval = { approved?: boolean; autoApproved?: boolean }
type OAuthApp = {
  id?: string
  name?: string
  description?: string
  redirectURIs?: string[]
  scopes?: string[]
  allowedNodeAttributes?: string[]
  clientSecret?: string
  created?: string
  updated?: string
}
type Name = string
type Description = string
type RedirectURIs = string[]
type Scopes = string[]
type AllowedNodeAttributes = string[]
type OrganizationTailnet = { id?: string; displayName?: string; orgId?: string; createdAt?: string }
type ListOrganizationTailnetsResponse = {
  tailnets?: OrganizationTailnet[]
  cursor?: string
  totalCount?: number
}
type CreateOrganizationTailnetRequest = { displayName: string }
type TailnetOAuthClient = { id?: string; secret?: string }
type CreateOrganizationTailnetResponse = {
  id?: string
  displayName?: string
  orgId?: string
  dnsName?: string
  createdAt?: string
  oauthClient?: TailnetOAuthClient
  alreadyExists?: boolean
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/tailnet/:tailnet/devices': {
      $get:
        | {
            input: { param: { tailnet: string } } & {
              query: { fields?: 'all' | 'default'; '<field>=<value> filters'?: string }
            }
            output: { devices?: Device[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              query: { fields?: 'all' | 'default'; '<field>=<value> filters'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & {
              query: { fields?: 'all' | 'default'; '<field>=<value> filters'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { tailnet: string } } & {
              query: { fields?: 'all' | 'default'; '<field>=<value> filters'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/tailnet/:tailnet': {
      $delete:
        | { input: { param: { tailnet: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/device-attributes': {
      $patch:
        | {
            input: { param: { tailnet: string } } & {
              json: {
                nodes?: {
                  [key: string]: {
                    [key: string]: { value: string | number | boolean; expiry?: string } | null
                  }
                }
                comment?: string
              }
            }
            output: null
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                nodes?: {
                  [key: string]: {
                    [key: string]: { value: string | number | boolean; expiry?: string } | null
                  }
                }
                comment?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                nodes?: {
                  [key: string]: {
                    [key: string]: { value: string | number | boolean; expiry?: string } | null
                  }
                }
                comment?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                nodes?: {
                  [key: string]: {
                    [key: string]: { value: string | number | boolean; expiry?: string } | null
                  }
                }
                comment?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/device/:deviceId': {
      $get:
        | {
            input: { param: { deviceId: string } } & { query: { fields?: 'all' | 'default' } }
            output: Device
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & { query: { fields?: 'all' | 'default' } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { deviceId: string } } & { query: { fields?: 'all' | 'default' } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } } & { query: { fields?: 'all' | 'default' } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } } & { query: { fields?: 'all' | 'default' } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $delete:
        | { input: { param: { deviceId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/device/:deviceId/expire': {
      $post:
        | { input: { param: { deviceId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/device/:deviceId/routes': {
      $get:
        | {
            input: { param: { deviceId: string } }
            output: DeviceRoutes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $post:
        | {
            input: { param: { deviceId: string } } & { json: { routes?: string[] } }
            output: DeviceRoutes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & { json: { routes?: string[] } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } } & { json: { routes?: string[] } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } } & { json: { routes?: string[] } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/device/:deviceId/authorized': {
      $post:
        | {
            input: { param: { deviceId: string } } & { json: { authorized: boolean } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & { json: { authorized: boolean } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { deviceId: string } } & { json: { authorized: boolean } }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { deviceId: string } } & { json: { authorized: boolean } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } } & { json: { authorized: boolean } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } } & { json: { authorized: boolean } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/device/:deviceId/name': {
      $post:
        | {
            input: { param: { deviceId: string } } & { json: { name: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & { json: { name: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } } & { json: { name: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } } & { json: { name: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/device/:deviceId/tags': {
      $post:
        | {
            input: { param: { deviceId: string } } & { json: { tags?: string[] } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & { json: { tags?: string[] } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { deviceId: string } } & { json: { tags?: string[] } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } } & { json: { tags?: string[] } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/device/:deviceId/key': {
      $post:
        | {
            input: { param: { deviceId: string } } & { json: { keyExpiryDisabled: boolean } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & { json: { keyExpiryDisabled: boolean } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } } & { json: { keyExpiryDisabled: boolean } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } } & { json: { keyExpiryDisabled: boolean } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/device/:deviceId/ip': {
      $post:
        | {
            input: { param: { deviceId: string } } & { json: { ipv4: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & { json: { ipv4: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { deviceId: string } } & { json: { ipv4: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } } & { json: { ipv4: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } } & { json: { ipv4: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/device/:deviceId/attributes': {
      $get:
        | {
            input: { param: { deviceId: string } }
            output: DevicePostureAttributes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/device/:deviceId/attributes/:attributeKey': {
      $post:
        | {
            input: { param: { deviceId: string; attributeKey: string } } & {
              json: { value?: string | number | boolean; expiry?: string; comment?: string }
            }
            output: DevicePostureAttributes
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceId: string; attributeKey: string } } & {
              json: { value?: string | number | boolean; expiry?: string; comment?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string; attributeKey: string } } & {
              json: { value?: string | number | boolean; expiry?: string; comment?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { deviceId: string; attributeKey: string } } & {
              json: { value?: string | number | boolean; expiry?: string; comment?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string; attributeKey: string } } & {
              json: { value?: string | number | boolean; expiry?: string; comment?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $delete:
        | {
            input: { param: { deviceId: string; attributeKey: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { deviceId: string; attributeKey: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string; attributeKey: string } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { deviceId: string; attributeKey: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string; attributeKey: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/device/:deviceId/device-invites': {
      $get:
        | {
            input: { param: { deviceId: string } }
            output: DeviceInvite[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $post:
        | {
            input: { param: { deviceId: string } } & {
              json: { multiUse?: boolean; allowExitNode?: boolean; email?: string }[]
            }
            output: DeviceInvite[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceId: string } } & {
              json: { multiUse?: boolean; allowExitNode?: boolean; email?: string }[]
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceId: string } } & {
              json: { multiUse?: boolean; allowExitNode?: boolean; email?: string }[]
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { deviceId: string } } & {
              json: { multiUse?: boolean; allowExitNode?: boolean; email?: string }[]
            }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/tailnet/:tailnet/user-invites': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: UserInvite[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { tailnet: string } } & {
              json: {
                role?:
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
                email?: string
              }[]
            }
            output: UserInvite[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                role?:
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
                email?: string
              }[]
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                role?:
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
                email?: string
              }[]
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/user-invites/:userInviteId': {
      $get:
        | {
            input: { param: { userInviteId: string } }
            output: UserInvite
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { userInviteId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { userInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/user-invites/:userInviteId/resend': {
      $post:
        | {
            input: { param: { userInviteId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { userInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/device-invites/:deviceInviteId': {
      $get:
        | {
            input: { param: { deviceInviteId: string } }
            output: DeviceInvite
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { deviceInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { deviceInviteId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { deviceInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/device-invites/:deviceInviteId/resend': {
      $post:
        | {
            input: { param: { deviceInviteId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { deviceInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { deviceInviteId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/device-invites/-/accept': {
      $post:
        | {
            input: { json: { invite: string } }
            output: {
              device?: {
                id?: string
                os?: string
                name?: string
                fqdn?: string
                ipv4?: string
                ipv6?: string
                includeExitNode?: boolean
              }
              sharer?: {
                id?: string
                displayName?: string
                loginName?: string
                profilePicURL?: string
              }
              acceptedBy?: {
                id?: string
                displayName?: string
                loginName?: string
                profilePicURL?: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: { invite: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { json: { invite: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/tailnet/:tailnet/logging/configuration': {
      $get:
        | {
            input: { param: { tailnet: string } } & {
              query: {
                start: string
                end: string
                actor?: unknown
                target?: unknown
                event?: unknown
              }
            }
            output: { version?: string; tailnet?: string; logs?: ConfigurationAuditLog[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              query: {
                start: string
                end: string
                actor?: unknown
                target?: unknown
                event?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & {
              query: {
                start: string
                end: string
                actor?: unknown
                target?: unknown
                event?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & {
              query: {
                start: string
                end: string
                actor?: unknown
                target?: unknown
                event?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tailnet/:tailnet/logging/network': {
      $get:
        | {
            input: { param: { tailnet: string } } & { query: { start: string; end: string } }
            output: { logs?: NetworkFlowLog[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { query: { start: string; end: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & { query: { start: string; end: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & { query: { start: string; end: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & { query: { start: string; end: string } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/tailnet/:tailnet/logging/:logType/stream/status': {
      $get:
        | {
            input: { param: { tailnet: string; logType: LogType } }
            output: LogstreamEndpointPublishingStatus
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; logType: LogType } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; logType: LogType } }
            output: Error
            outputFormat: 'json'
            status: 502
          }
    }
  } & {
    '/tailnet/:tailnet/logging/:logType/stream': {
      $get:
        | {
            input: { param: { tailnet: string; logType: LogType } }
            output: LogstreamEndpointConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; logType: LogType } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $put:
        | {
            input: { param: { tailnet: string; logType: LogType } } & {
              json: LogstreamEndpointConfiguration
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { tailnet: string; logType: LogType } } & {
              json: LogstreamEndpointConfiguration
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; logType: LogType } } & {
              json: LogstreamEndpointConfiguration
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; logType: LogType } } & {
              json: LogstreamEndpointConfiguration
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { tailnet: string; logType: LogType } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { tailnet: string; logType: LogType } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; logType: LogType } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tailnet/:tailnet/aws-external-id': {
      $post:
        | {
            input: { param: { tailnet: string } } & { json: { reusable?: boolean } }
            output: AwsExternalId
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { json: { reusable?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & { json: { reusable?: boolean } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/tailnet/:tailnet/aws-external-id/:id/validate-aws-trust-policy': {
      $post:
        | {
            input: { param: { tailnet: string; id: string } } & { json: { roleArn?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { tailnet: string; id: string } } & { json: { roleArn?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; id: string } } & { json: { roleArn?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; id: string } } & { json: { roleArn?: string } }
            output: { message?: string }
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/tailnet/:tailnet/dns/nameservers': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: { dns?: string[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { tailnet: string } } & { json: { dns?: string[] } }
            output: { dns?: string[]; magicDNS?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { json: { dns?: string[] } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & { json: { dns?: string[] } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/dns/preferences': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: DnsPreferences
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { tailnet: string } } & { json: DnsPreferences }
            output: DnsPreferences
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { json: DnsPreferences }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & { json: DnsPreferences }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/dns/searchpaths': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: DnsSearchPaths
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { tailnet: string } } & { json: DnsSearchPaths }
            output: DnsSearchPaths
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { json: DnsSearchPaths }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & { json: DnsSearchPaths }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/dns/split-dns': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: SplitDns
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { tailnet: string } } & { json: SplitDns }
            output: SplitDns
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { json: SplitDns }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & { json: SplitDns }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { tailnet: string } } & { json: SplitDns }
            output: SplitDns
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { json: SplitDns }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & { json: SplitDns }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/dns/configuration': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: DnsConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { tailnet: string } } & { json: DnsConfiguration }
            output: DnsConfiguration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { json: DnsConfiguration }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & { json: DnsConfiguration }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/keys': {
      $get:
        | {
            input: { param: { tailnet: string } } & { query: { all: string } }
            output: { keys?: Key[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { query: { all: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & { query: { all: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { tailnet: string } } & {
              json: {
                keyType?: 'auth' | 'client' | 'federated'
                description?: string
                capabilities?: KeyCapabilities
                expirySeconds?: bigint
                scopes?: string[]
                tags?: string[]
                issuer?: string
                subject?: string
                audience?: string
                customClaimRules?: { [key: string]: string }
              }
            }
            output: Key
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                keyType?: 'auth' | 'client' | 'federated'
                description?: string
                capabilities?: KeyCapabilities
                expirySeconds?: bigint
                scopes?: string[]
                tags?: string[]
                issuer?: string
                subject?: string
                audience?: string
                customClaimRules?: { [key: string]: string }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                keyType?: 'auth' | 'client' | 'federated'
                description?: string
                capabilities?: KeyCapabilities
                expirySeconds?: bigint
                scopes?: string[]
                tags?: string[]
                issuer?: string
                subject?: string
                audience?: string
                customClaimRules?: { [key: string]: string }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/keys/:keyId': {
      $get:
        | {
            input: { param: { tailnet: string; keyId: string } }
            output: Key
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; keyId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; keyId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { tailnet: string; keyId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { tailnet: string; keyId: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; keyId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; keyId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { tailnet: string; keyId: string } } & {
              json: {
                keyType?: 'client' | 'federated'
                description?: string
                scopes?: string[]
                tags?: string[]
                issuer?: string
                subject?: string
                audience?: string
                customClaimRules?: { [key: string]: string }
              }
            }
            output: Key
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; keyId: string } } & {
              json: {
                keyType?: 'client' | 'federated'
                description?: string
                scopes?: string[]
                tags?: string[]
                issuer?: string
                subject?: string
                audience?: string
                customClaimRules?: { [key: string]: string }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; keyId: string } } & {
              json: {
                keyType?: 'client' | 'federated'
                description?: string
                scopes?: string[]
                tags?: string[]
                issuer?: string
                subject?: string
                audience?: string
                customClaimRules?: { [key: string]: string }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/acl': {
      $get:
        | {
            input: { param: { tailnet: string } } & { query: { details?: string } } & {
              header: { Accept?: string }
            }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { query: { details?: string } } & {
              header: { Accept?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { query: { details?: string } } & {
              header: { Accept?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & { query: { details?: string } } & {
              header: { Accept?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & { query: { details?: string } } & {
              header: { Accept?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & { query: { details?: string } } & {
              header: { Accept?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { tailnet: string } } & {
              header: { 'If-Match'?: string; Accept?: string }
            } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              header: { 'If-Match'?: string; Accept?: string }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              header: { 'If-Match'?: string; Accept?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & {
              header: { 'If-Match'?: string; Accept?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & {
              header: { 'If-Match'?: string; Accept?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & {
              header: { 'If-Match'?: string; Accept?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 412
          }
        | {
            input: { param: { tailnet: string } } & {
              header: { 'If-Match'?: string; Accept?: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/acl/preview': {
      $post:
        | {
            input: { param: { tailnet: string } } & {
              query: { type: 'user' | 'ipport'; previewFor: string }
            } & { json: { [key: string]: unknown } }
            output: {
              matches: { users: string[]; ports: string[]; lineNumber: number }[]
              type: string
              previewFor: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              query: { type: 'user' | 'ipport'; previewFor: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & {
              query: { type: 'user' | 'ipport'; previewFor: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & {
              query: { type: 'user' | 'ipport'; previewFor: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & {
              query: { type: 'user' | 'ipport'; previewFor: string }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/acl/validate': {
      $post:
        | {
            input: { param: { tailnet: string } } & {
              json:
                | {
                    src: string
                    srcPostureAttrs?: { [key: string]: string | number | boolean }
                    proto?: string
                    accept?: string[]
                    deny?: string[]
                  }[]
                | string
            }
            output: { message?: string; data?: { [key: string]: unknown }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              json:
                | {
                    src: string
                    srcPostureAttrs?: { [key: string]: string | number | boolean }
                    proto?: string
                    accept?: string[]
                    deny?: string[]
                  }[]
                | string
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & {
              json:
                | {
                    src: string
                    srcPostureAttrs?: { [key: string]: string | number | boolean }
                    proto?: string
                    accept?: string[]
                    deny?: string[]
                  }[]
                | string
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & {
              json:
                | {
                    src: string
                    srcPostureAttrs?: { [key: string]: string | number | boolean }
                    proto?: string
                    accept?: string[]
                    deny?: string[]
                  }[]
                | string
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & {
              json:
                | {
                    src: string
                    srcPostureAttrs?: { [key: string]: string | number | boolean }
                    proto?: string
                    accept?: string[]
                    deny?: string[]
                  }[]
                | string
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/posture/integrations': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: { integrations?: PostureIntegration[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: { param: { tailnet: string } } & { json: PostureIntegration }
            output: PostureIntegration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { json: PostureIntegration }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & { json: PostureIntegration }
            output: Error
            outputFormat: 'json'
            status: 409
          }
    }
  } & {
    '/posture/integrations/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: PostureIntegration
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 404 }
      $patch:
        | {
            input: { param: { id: string } } & { json: PostureIntegration }
            output: PostureIntegration
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { json: PostureIntegration }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { json: PostureIntegration }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { id: string } }; output: Error; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/tailnet/:tailnet/users': {
      $get:
        | {
            input: { param: { tailnet: string } } & {
              query: {
                type?: 'member' | 'shared' | 'all'
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
                  | 'all'
              }
            }
            output: { users?: User[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              query: {
                type?: 'member' | 'shared' | 'all'
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
                  | 'all'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & {
              query: {
                type?: 'member' | 'shared' | 'all'
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
                  | 'all'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & {
              query: {
                type?: 'member' | 'shared' | 'all'
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
                  | 'all'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & {
              query: {
                type?: 'member' | 'shared' | 'all'
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
                  | 'all'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:userId': {
      $get:
        | { input: { param: { userId: string } }; output: User; outputFormat: 'json'; status: 200 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/users/:userId/role': {
      $post:
        | {
            input: { param: { userId: string } } & {
              json: {
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { userId: string } } & {
              json: {
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & {
              json: {
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { userId: string } } & {
              json: {
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } } & {
              json: {
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & {
              json: {
                role?:
                  | 'owner'
                  | 'member'
                  | 'admin'
                  | 'it-admin'
                  | 'network-admin'
                  | 'billing-admin'
                  | 'auditor'
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users/:userId/approve': {
      $post:
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 402 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/users/:userId/suspend': {
      $post:
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/users/:userId/restore': {
      $post:
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/users/:userId/delete': {
      $post:
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 403 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { userId: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/tailnet/:tailnet/contacts': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: { account?: Contact; support?: Contact; security?: Contact }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/contacts/:contactType': {
      $patch:
        | {
            input: {
              param: { tailnet: string; contactType: 'account' | 'support' | 'security' }
            } & { json: { email: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              param: { tailnet: string; contactType: 'account' | 'support' | 'security' }
            } & { json: { email: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              param: { tailnet: string; contactType: 'account' | 'support' | 'security' }
            } & { json: { email: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              param: { tailnet: string; contactType: 'account' | 'support' | 'security' }
            } & { json: { email: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/contacts/:contactType/resend-verification-email': {
      $post:
        | {
            input: { param: { tailnet: string; contactType: 'account' | 'support' | 'security' } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { tailnet: string; contactType: 'account' | 'support' | 'security' } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; contactType: 'account' | 'support' | 'security' } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; contactType: 'account' | 'support' | 'security' } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; contactType: 'account' | 'support' | 'security' } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/webhooks': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: { webhooks?: Webhook[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { tailnet: string } } & {
              json: {
                endpointUrl: string
                providerType?: ProviderType
                subscriptions: Subscriptions
              }
            }
            output: Webhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                endpointUrl: string
                providerType?: ProviderType
                subscriptions: Subscriptions
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                endpointUrl: string
                providerType?: ProviderType
                subscriptions: Subscriptions
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                endpointUrl: string
                providerType?: ProviderType
                subscriptions: Subscriptions
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                endpointUrl: string
                providerType?: ProviderType
                subscriptions: Subscriptions
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/webhooks/:endpointId': {
      $get:
        | {
            input: { param: { endpointId: string } }
            output: Webhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { endpointId: string } } & { json: { subscriptions?: Subscriptions } }
            output: Webhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { endpointId: string } } & { json: { subscriptions?: Subscriptions } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { endpointId: string } } & { json: { subscriptions?: Subscriptions } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { endpointId: string } } & { json: { subscriptions?: Subscriptions } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { endpointId: string } } & { json: { subscriptions?: Subscriptions } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { endpointId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/webhooks/:endpointId/test': {
      $post:
        | {
            input: { param: { endpointId: string } }
            output: {}
            outputFormat: string
            status: 202
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/webhooks/:endpointId/rotate': {
      $post:
        | {
            input: { param: { endpointId: string } }
            output: Webhook
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { endpointId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/settings': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: TailnetSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { tailnet: string } } & { json: TailnetSettings }
            output: TailnetSettings
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & { json: TailnetSettings }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & { json: TailnetSettings }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & { json: TailnetSettings }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/services': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: { vipServices?: VIPServiceInfo[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/services/:serviceName': {
      $get:
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: VIPServiceInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $put:
        | {
            input: { param: { tailnet: string; serviceName: string } } & { json: VIPServiceInfoPut }
            output: VIPServiceInfo
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; serviceName: string } } & { json: VIPServiceInfoPut }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; serviceName: string } } & { json: VIPServiceInfoPut }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; serviceName: string } } & { json: VIPServiceInfoPut }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; serviceName: string } } & { json: VIPServiceInfoPut }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { tailnet: string; serviceName: string } } & { json: VIPServiceInfoPut }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $delete:
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/tailnet/:tailnet/services/:serviceName/devices': {
      $get:
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: { hosts?: ServiceHostInfo[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { tailnet: string; serviceName: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/tailnet/:tailnet/services/:serviceName/device/:deviceId/approved': {
      $get:
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } }
            output: VIPServiceApproval
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } }
            output: Error
            outputFormat: 'json'
            status: 504
          }
      $post:
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } } & {
              json: { approved?: boolean }
            }
            output: VIPServiceApproval
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } } & {
              json: { approved?: boolean }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } } & {
              json: { approved?: boolean }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } } & {
              json: { approved?: boolean }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } } & {
              json: { approved?: boolean }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { tailnet: string; serviceName: string; deviceId: string } } & {
              json: { approved?: boolean }
            }
            output: Error
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/tailnet/:tailnet/oauth-apps': {
      $get:
        | {
            input: { param: { tailnet: string } }
            output: { oauthApps?: OAuthApp[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { tailnet: string } } & {
              json: {
                name: Name
                description?: Description
                redirectURIs: RedirectURIs
                scopes: Scopes
                allowedNodeAttributes?: AllowedNodeAttributes
              }
            }
            output: OAuthApp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                name: Name
                description?: Description
                redirectURIs: RedirectURIs
                scopes: Scopes
                allowedNodeAttributes?: AllowedNodeAttributes
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                name: Name
                description?: Description
                redirectURIs: RedirectURIs
                scopes: Scopes
                allowedNodeAttributes?: AllowedNodeAttributes
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                name: Name
                description?: Description
                redirectURIs: RedirectURIs
                scopes: Scopes
                allowedNodeAttributes?: AllowedNodeAttributes
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string } } & {
              json: {
                name: Name
                description?: Description
                redirectURIs: RedirectURIs
                scopes: Scopes
                allowedNodeAttributes?: AllowedNodeAttributes
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/tailnet/:tailnet/oauth-apps/:appId': {
      $get:
        | {
            input: { param: { tailnet: string; appId: string } }
            output: OAuthApp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; appId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; appId: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; appId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; appId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { tailnet: string; appId: string } } & {
              json: {
                name: Name
                description?: Description
                redirectURIs: RedirectURIs
                scopes: Scopes
                allowedNodeAttributes?: AllowedNodeAttributes
              }
            }
            output: OAuthApp
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tailnet: string; appId: string } } & {
              json: {
                name: Name
                description?: Description
                redirectURIs: RedirectURIs
                scopes: Scopes
                allowedNodeAttributes?: AllowedNodeAttributes
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; appId: string } } & {
              json: {
                name: Name
                description?: Description
                redirectURIs: RedirectURIs
                scopes: Scopes
                allowedNodeAttributes?: AllowedNodeAttributes
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; appId: string } } & {
              json: {
                name: Name
                description?: Description
                redirectURIs: RedirectURIs
                scopes: Scopes
                allowedNodeAttributes?: AllowedNodeAttributes
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; appId: string } } & {
              json: {
                name: Name
                description?: Description
                redirectURIs: RedirectURIs
                scopes: Scopes
                allowedNodeAttributes?: AllowedNodeAttributes
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { tailnet: string; appId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { tailnet: string; appId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tailnet: string; appId: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tailnet: string; appId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tailnet: string; appId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/organizations/:organization/tailnets': {
      $get:
        | {
            input: { param: { organization: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: ListOrganizationTailnetsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization: string } } & {
              query: { limit?: unknown; cursor?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { organization: string } } & { json: CreateOrganizationTailnetRequest }
            output: CreateOrganizationTailnetResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { organization: string } } & { json: CreateOrganizationTailnetRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { organization: string } } & { json: CreateOrganizationTailnetRequest }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { organization: string } } & { json: CreateOrganizationTailnetRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { organization: string } } & { json: CreateOrganizationTailnetRequest }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
