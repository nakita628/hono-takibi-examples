type LoginRequest = { username: string; password: string }
type Pagination = {
  limit?: number
  next_cursor?: string
  prev_cursor?: string
  total?: number
  has_more?: boolean
}
type Meta = { request_id?: string; trace_id?: string; pagination?: Pagination; message?: string }
type LoginResponse = {
  data?: { token?: string; scope?: string; user?: { admin?: boolean } }
  meta?: Meta
}
type FieldError = { field?: string; message?: string }
type Error = { type: string; title: string; status: number; detail?: string; errors?: FieldError[] }
type ErrorResponse = { error: Error }
type AuthProvidersResponse = {
  data?: {
    internal?: { enable?: boolean; name?: string; position?: number; type?: string }
    oauth2?: {
      enable?: boolean
      name?: string
      position?: number
      provider_image?: string
      provider_name?: string
      type?: string
      url?: string
      auto_redirect?: boolean
    }[]
  }
  meta?: Meta
}
type OAuth2TokenExchange = { token: string }
type User = {
  guid?: string
  username?: string
  name?: string
  partid?: number
  email?: string
  enabled?: boolean
  firstname?: string
  lastname?: string
  department?: string
  user_group?: string
}
type UserListResponse = { data?: { items?: User[] }; meta?: Meta }
type UserCreate = {
  username: string
  partid: number
  email: string
  password?: string
  name?: string
  enabled?: boolean
  firstname: string
  lastname: string
  department: string
  user_group: string
}
type IdResponse = { data?: string; meta?: Meta }
type UserResponse = { data?: User; meta?: Meta }
type UserPatch = {
  partid?: number
  email?: string
  password?: string
  name?: string
  enabled?: boolean
  firstname?: string
  lastname?: string
  department?: string
  user_group?: string
}
type UserProfile = {
  guid?: string
  username?: string
  display_name?: string
  avatar?: string
  group?: string
  admin?: boolean
  external_auth?: boolean
  external_profile?: string
}
type UserProfileResponse = { data?: UserProfile; meta?: Meta }
type DashboardElement = {
  cssclass?: string
  href?: string
  id?: string
  owner?: string
  name?: string
  param?: string
  shared?: boolean
  type?: number
  weight?: number
}
type UserSetting = {
  category?: string
  data?: DashboardElement
  guid?: string
  id?: number
  param?: string
  partid?: number
  user_name?: string
}
type UserSettingListResponse = { data?: { items?: UserSetting[] }; meta?: Meta }
type UserSettingUpsert = { category?: string; param: string; data: { [key: string]: unknown } }
type CallElement = {
  id?: number
  sid?: string
  dst_host?: string
  src_host?: string
  dst_id?: string
  src_id?: string
  src_ip?: string
  dst_ip?: string
  src_port?: number
  dst_port?: number
  alias_src?: string
  alias_dst?: string
  method?: string
  method_text?: string
  create_date?: bigint
  protocol?: number
  msg_color?: string
  table?: string
  ruri_user?: string
  destination?: number
  micro_ts?: bigint
  storage_lake?: string
  storage_volume?: string
}
type CallListResponse = { data?: { items?: CallElement[]; keys?: string[] }; meta?: Meta }
type SearchObject = {
  filter?: {
    proto_type?: number
    event_type?: 'call' | 'registration' | 'rtp' | 'rtcp' | 'log'
    method?: string
    call_id?: string
    ruri_user?: string
    from_user?: string
    to_user?: string
    user_agent?: string
    src_ip?: string
    dst_ip?: string
    src_port?: number
    dst_port?: number
    capture_id?: number
    node?: string
  }
  param?: {
    transaction?: { [key: string]: unknown }
    limit?: number
    search?: { [key: string]: unknown }
    orlogic?: boolean
    whitelist?: string[]
    location?: { node?: string[] }
    timezone?: { value?: number; name?: string }
  }
  timestamp?: { from?: bigint; to?: bigint }
}
type TransactionSessionRequest = {
  session_id?: string
  session_ids?: string[]
  proto_type?: number
  event_type?: string
  timestamp?: { from?: bigint; to?: bigint }
  whitelist?: string[]
  correlate?: boolean
}
type ProtocolHeader = {
  dst_ip?: string
  src_ip?: string
  dst_port?: number
  src_port?: number
  protocol?: number
  capture_id?: number
  capture_pass?: string
  payload_type?: number
  time_seconds?: number
  time_useconds?: number
  protocol_family?: number
}
type DataHeader = {
  call_id?: string
  method?: string
  to_tag?: string
  to_user?: string
  from_tag?: string
  pid_user?: string
  auth_user?: string
  from_user?: string
  ruri_user?: string
  user_agent?: string
  ruri_domain?: string
}
type Message = {
  id?: number
  sid?: string
  protocol_header?: ProtocolHeader
  data_header?: DataHeader
  raw?: string
}
type MessageListResponse = { data?: { items?: Message[] }; meta?: Meta }
type MessageResponse = { data?: Message; meta?: Meta }
type MessageDecoded = {
  data?: { [key: string]: unknown }[]
  isup?: { [key: string]: unknown }
  shark?: any
  shark_error?: string
}
type MessageDecodedResponse = { data?: MessageDecoded; meta?: Meta }
type SearchTransactionRtcp = {
  id?: number
  sid?: string
  dst_ip?: string
  src_ip?: string
  dst_port?: number
  src_port?: number
  payload_type?: number
  micro_ts?: bigint
}
type SearchTransactionRtcpList = { data?: SearchTransactionRtcp[] }
type SearchTransactionRtp = {
  id?: number
  sid?: string
  dst_ip?: string
  src_ip?: string
  dst_port?: number
  src_port?: number
  payload_type?: number
  micro_ts?: bigint
}
type SearchTransactionRtpList = { data?: SearchTransactionRtp[] }
type SearchTransactionQos = {
  rtcp?: SearchTransactionRtcpList
  rtp?: SearchTransactionRtpList
  vqrtcp?: { data?: { [key: string]: unknown }[] }
}
type QosResponse = { data?: SearchTransactionQos; meta?: Meta }
type ExportRequest = { type: 'pcap' | 'text'; query: { [key: string]: unknown } }
type ExportResponse = { data?: { export_id?: string; status?: string }; meta?: Meta }
type ExportStatusResponse = {
  data?: { export_id?: string; status?: string; download_url?: string }
  meta?: Meta
}
type ImportResponse = { data?: { inserted?: number; rejected?: number }; meta?: Meta }
type DashboardListResponse = { data?: { items?: DashboardElement[] }; meta?: Meta }
type DashboardResponse = { data?: DashboardElement; meta?: Meta }
type MappingSchema = {
  guid?: string
  profile?: string
  hepid?: number
  hep_alias?: string
  partid?: number
  version?: number
  retention?: number
  partition_step?: number
  create_index?: { [key: string]: unknown }
  create_table?: string
  correlation_mapping?: { [key: string]: unknown }
  fields_mapping?: { [key: string]: unknown }
  fields_settings?: { [key: string]: unknown }
  schema_mapping?: { [key: string]: unknown }
  schema_settings?: { [key: string]: unknown }
}
type MappingListResponse = { data?: { items?: MappingSchema[] }; meta?: Meta }
type MappingResponse = { data?: MappingSchema; meta?: Meta }
type SmartSearchField = { category?: string; name?: string; value?: string }
type MappingFieldsResponse = { data?: { items?: SmartSearchField[] }; meta?: Meta }
type HepsubSchema = {
  guid?: string
  profile?: string
  hepid?: number
  hep_alias?: string
  version?: number
  mapping?: { [key: string]: unknown }
}
type HepsubListResponse = { data?: { items?: HepsubSchema[] }; meta?: Meta }
type HepsubResponse = { data?: HepsubSchema; meta?: Meta }
type AliasStruct = {
  id?: number
  guid?: string
  alias?: string
  ip?: string
  port?: number
  mask?: number
  capture_id?: string
  status?: boolean
  custom_image?: string
  tag1?: string
  tag2?: string
  tag3?: string
  tag4?: string
}
type AliasListResponse = { data?: { items?: AliasStruct[] }; meta?: Meta }
type GlobalSetting = {
  id?: number
  guid?: string
  partid?: number
  category?: string
  param?: string
  data?: { [key: string]: unknown }
}
type GlobalSettingListResponse = { data?: { items?: GlobalSetting[] }; meta?: Meta }
type GlobalSettingUpsert = {
  guid?: string
  partid?: number
  category: string
  param?: string
  data?: { [key: string]: unknown }
}
type GlobalSettingResponse = { data?: GlobalSetting; meta?: Meta }
type HepScript = {
  id?: number
  guid?: string
  profile?: string
  hep_alias?: string
  type?: string
  hepid?: number
  status?: boolean
  script?: string
}
type HepScriptListResponse = { data?: { items?: HepScript[] }; meta?: Meta }
type HepScriptUpsert = {
  guid?: string
  profile?: string
  hep_alias?: string
  type?: string
  hepid?: number
  status?: boolean
  script?: string
}
type HepScriptResponse = { data?: HepScript; meta?: Meta }
type AuthTokenItem = {
  guid?: string
  creator_guid?: string
  name?: string
  user_object?: {
    username?: string
    firstname?: string
    lastname?: string
    email?: string
    user_group?: string
    id?: number
    partid?: number
  }
  ip_address?: string
  create_date?: string
  lastusage_date?: string
  expire_date?: string
  usage_calls?: number
  limit_calls?: number
  active?: boolean
}
type AuthTokenListResponse = { data?: { items?: AuthTokenItem[] }; meta?: Meta }
type AuthTokenCreate = {
  name?: string
  expire_date?: string
  limit_calls?: number
  active?: boolean
}
type AuthTokenCreateResponse = { data?: { token?: string }; meta?: Meta }
type AuthTokenResponse = { data?: AuthTokenItem; meta?: Meta }
type AuthTokenUpdate = AuthTokenCreate
type AgentSub = {
  uuid?: string
  gid?: number
  host?: string
  port?: number
  protocol?: string
  path?: string
  node?: string
  type?: string
  ttl?: number
  create_date?: string
  expire_date?: string
  active?: number
}
type AgentSubListResponse = { data?: { items?: AgentSub[] }; meta?: Meta }
type AgentSubResponse = { data?: AgentSub; meta?: Meta }
type AgentTypeListResponse = { data?: { items?: string[] }; meta?: Meta }
type AgentSearchRequest = { guid?: string; type?: string }
type Node = {
  arhive?: boolean
  db_archive?: string
  db_name?: string
  host?: string
  name?: string
  node?: string
  online?: boolean
  primary?: boolean
  table_prefix?: string
  value?: string
}
type NodeListResponse = { data?: { items?: Node[] }; meta?: Meta }
type ModulesStatusResponse = {
  data?: { loki?: { enable?: boolean; template?: string; external_url?: string } }
  meta?: Meta
}
type StatisticQuery = {
  param?: {
    limit?: number
    precision?: number
    query?: {
      main?: string
      database?: string
      retention?: string
      rawquery?: string
      type?: string[]
      tag?: string[]
    }[]
    bfrom?: number
    total?: boolean
  }
  timestamp?: { from?: bigint; to?: bigint }
}
type StatisticResponse = { data?: { [key: string]: unknown }; total?: number; meta?: Meta }
type StatisticDbResponse = {
  data?: { [key: string]: unknown }
  status?: string
  total?: number
  meta?: Meta
}
type StatisticMeasurementsResponse = { data?: { items?: string[] }; meta?: Meta }
type StatisticMetricsResponse = { data?: { items?: string[] }; meta?: Meta }
type StatisticTagsResponse = { data?: { items?: string[] }; meta?: Meta }
type LokiLabelsResponse = { data?: { items?: string[] }; meta?: Meta }
type LokiValuesResponse = { data?: { items?: string[] }; meta?: Meta }
type LokiQuery = {
  param?: {
    limit?: number
    search?: string
    server?: string
    timezone?: { [key: string]: unknown }
  }
  timestamp?: { from?: bigint; to?: bigint }
}
type LokiQueryResponse = {
  data?: { custom_1?: string; custom_2?: string; id?: number; micro_ts?: bigint }[]
  total?: number
  meta?: Meta
}
type GrafanaStatusResponse = { data?: { [key: string]: unknown }; meta?: Meta }
type GrafanaFoldersResponse = { data?: { items?: { [key: string]: unknown }[] }; meta?: Meta }
type GrafanaDashboardResponse = { data?: { [key: string]: unknown }; meta?: Meta }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/auth/sessions': {
      $post:
        | {
            input: { json: LoginRequest }
            output: LoginResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: LoginRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: LoginRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: LoginRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/auth/sessions/:sessionId': {
      $delete:
        | { input: { param: { sessionId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { sessionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { sessionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { sessionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/auth/providers': {
      $get:
        | { input: {}; output: AuthProvidersResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/auth/oauth2/:provider/redirect': {
      $get:
        | { input: { param: { provider: string } }; output: {}; outputFormat: string; status: 302 }
        | {
            input: { param: { provider: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { provider: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/auth/oauth2/:provider/callback': {
      $get:
        | { input: { param: { provider: string } }; output: {}; outputFormat: string; status: 302 }
        | {
            input: { param: { provider: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { provider: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/auth/oauth2/token': {
      $post:
        | {
            input: { json: OAuth2TokenExchange }
            output: LoginResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: OAuth2TokenExchange }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: OAuth2TokenExchange }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: OAuth2TokenExchange }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/users': {
      $get:
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                search?: string
                'filter[username]'?: string
                'filter[email]'?: string
                'filter[user_group]'?: string
                'filter[enabled]'?: string
              }
            }
            output: UserListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                search?: string
                'filter[username]'?: string
                'filter[email]'?: string
                'filter[user_group]'?: string
                'filter[enabled]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                search?: string
                'filter[username]'?: string
                'filter[email]'?: string
                'filter[user_group]'?: string
                'filter[enabled]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                search?: string
                'filter[username]'?: string
                'filter[email]'?: string
                'filter[user_group]'?: string
                'filter[enabled]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | { input: { json: UserCreate }; output: IdResponse; outputFormat: 'json'; status: 201 }
        | { input: { json: UserCreate }; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: UserCreate }; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: UserCreate }; output: ErrorResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: UserCreate }; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/users/:userId': {
      $get:
        | {
            input: { param: { userId: string } }
            output: UserResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { userId: string } } & { json: UserPatch }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { userId: string } } & { json: UserPatch }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { userId: string } } & { json: UserPatch }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } } & { json: UserPatch }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } } & { json: UserPatch }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { userId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { userId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { userId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { userId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { userId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/me': {
      $get:
        | { input: {}; output: UserProfileResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/me/settings': {
      $get:
        | { input: {}; output: UserSettingListResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/me/settings/:category': {
      $put:
        | {
            input: { param: { category: string } } & { json: UserSettingUpsert }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { category: string } } & { json: UserSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { category: string } } & { json: UserSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { category: string } } & { json: UserSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { category: string } } & { json: UserSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { category: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { category: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { category: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { category: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transactions': {
      $get:
        | {
            input: {
              query: {
                from?: unknown
                to?: unknown
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[transaction_id]'?: string
                'filter[src_ip]'?: string
                'filter[dst_ip]'?: string
                'filter[protocol]'?: unknown
                'filter[method]'?: string
              }
            }
            output: CallListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                from?: unknown
                to?: unknown
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[transaction_id]'?: string
                'filter[src_ip]'?: string
                'filter[dst_ip]'?: string
                'filter[protocol]'?: unknown
                'filter[method]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                from?: unknown
                to?: unknown
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[transaction_id]'?: string
                'filter[src_ip]'?: string
                'filter[dst_ip]'?: string
                'filter[protocol]'?: unknown
                'filter[method]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                from?: unknown
                to?: unknown
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[transaction_id]'?: string
                'filter[src_ip]'?: string
                'filter[dst_ip]'?: string
                'filter[protocol]'?: unknown
                'filter[method]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transactions/search': {
      $post:
        | {
            input: { json: SearchObject }
            output: CallListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SearchObject }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: SearchObject }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: SearchObject }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transactions/messages': {
      $post:
        | {
            input: { json: TransactionSessionRequest }
            output: MessageListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TransactionSessionRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: TransactionSessionRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: TransactionSessionRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: TransactionSessionRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/messages/:messageId': {
      $get:
        | {
            input: { param: { messageId: string } }
            output: MessageResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messageId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { messageId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { messageId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { messageId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/messages/:messageId/decoded': {
      $get:
        | {
            input: { param: { messageId: string } }
            output: MessageDecodedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messageId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { messageId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { messageId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { messageId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/transactions/qos': {
      $post:
        | {
            input: { json: TransactionSessionRequest }
            output: QosResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TransactionSessionRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: TransactionSessionRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: TransactionSessionRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: TransactionSessionRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/exports': {
      $post:
        | {
            input: { json: ExportRequest }
            output: ExportResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ExportRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ExportRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: ExportRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/exports/:exportId': {
      $get:
        | {
            input: { param: { exportId: string } }
            output: ExportStatusResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { exportId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { exportId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { exportId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { exportId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/exports/:exportId/download': {
      $get:
        | { input: { param: { exportId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { exportId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { exportId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { exportId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { exportId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/imports/pcap': {
      $post:
        | {
            input: {
              form: {
                file: File
                override_to_current_time?: 'true' | 'false' | '1' | '0' | 'on' | 'off'
                force_sip_table?: string
                force_table?: string
              }
            }
            output: ImportResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              form: {
                file: File
                override_to_current_time?: 'true' | 'false' | '1' | '0' | 'on' | 'off'
                force_sip_table?: string
                force_table?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              form: {
                file: File
                override_to_current_time?: 'true' | 'false' | '1' | '0' | 'on' | 'off'
                force_sip_table?: string
                force_table?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              form: {
                file: File
                override_to_current_time?: 'true' | 'false' | '1' | '0' | 'on' | 'off'
                force_sip_table?: string
                force_table?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards': {
      $get:
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: DashboardListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: DashboardElement }
            output: IdResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: DashboardElement }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: DashboardElement }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: DashboardElement }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/dashboards/:dashboardId': {
      $get:
        | {
            input: { param: { dashboardId: string } }
            output: DashboardResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboardId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dashboardId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { dashboardId: string } } & { json: DashboardElement }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dashboardId: string } } & { json: DashboardElement }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dashboardId: string } } & { json: DashboardElement }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardId: string } } & { json: DashboardElement }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dashboardId: string } } & { json: DashboardElement }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { dashboardId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { dashboardId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dashboardId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dashboardId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/me/dashboards/reset': {
      $post:
        | { input: {}; output: MessageResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/mappings': {
      $get:
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[profile]'?: string
                'filter[hepid]'?: unknown
                'filter[hep_alias]'?: string
              }
            }
            output: MappingListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[profile]'?: string
                'filter[hepid]'?: unknown
                'filter[hep_alias]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[profile]'?: string
                'filter[hepid]'?: unknown
                'filter[hep_alias]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[profile]'?: string
                'filter[hepid]'?: unknown
                'filter[hep_alias]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | { input: { json: MappingSchema }; output: IdResponse; outputFormat: 'json'; status: 201 }
        | {
            input: { json: MappingSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: MappingSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: MappingSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: MappingSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/mappings/reset': {
      $post:
        | { input: {}; output: MessageResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/mappings/:mappingId': {
      $get:
        | {
            input: { param: { mappingId: string } }
            output: MappingResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mappingId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { mappingId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { mappingId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mappingId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { mappingId: string } } & { json: MappingSchema }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { mappingId: string } } & { json: MappingSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { mappingId: string } } & { json: MappingSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { mappingId: string } } & { json: MappingSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { mappingId: string } } & { json: MappingSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mappingId: string } } & { json: MappingSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { mappingId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { mappingId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { mappingId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { mappingId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { mappingId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/mappings/fields': {
      $get:
        | {
            input: { query: { hepid: unknown; profile: string } }
            output: MappingFieldsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { hepid: unknown; profile: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { hepid: unknown; profile: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { hepid: unknown; profile: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/hepsubs': {
      $get:
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[profile]'?: string
                'filter[hepid]'?: unknown
                'filter[hep_alias]'?: string
              }
            }
            output: HepsubListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[profile]'?: string
                'filter[hepid]'?: unknown
                'filter[hep_alias]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[profile]'?: string
                'filter[hepid]'?: unknown
                'filter[hep_alias]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[profile]'?: string
                'filter[hepid]'?: unknown
                'filter[hep_alias]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | { input: { json: HepsubSchema }; output: IdResponse; outputFormat: 'json'; status: 201 }
        | {
            input: { json: HepsubSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: HepsubSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: HepsubSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: HepsubSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/hepsubs/:hepsubId': {
      $get:
        | {
            input: { param: { hepsubId: string } }
            output: HepsubResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hepsubId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { hepsubId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { hepsubId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { hepsubId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { hepsubId: string } } & { json: HepsubSchema }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { hepsubId: string } } & { json: HepsubSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { hepsubId: string } } & { json: HepsubSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { hepsubId: string } } & { json: HepsubSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { hepsubId: string } } & { json: HepsubSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { hepsubId: string } } & { json: HepsubSchema }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { hepsubId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { hepsubId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { hepsubId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { hepsubId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { hepsubId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/aliases': {
      $get:
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[alias]'?: string
                'filter[ip]'?: string
                'filter[capture_id]'?: string
              }
            }
            output: AliasListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[alias]'?: string
                'filter[ip]'?: string
                'filter[capture_id]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[alias]'?: string
                'filter[ip]'?: string
                'filter[capture_id]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[alias]'?: string
                'filter[ip]'?: string
                'filter[capture_id]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | { input: { json: AliasStruct }; output: IdResponse; outputFormat: 'json'; status: 201 }
        | { input: { json: AliasStruct }; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: AliasStruct }; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: AliasStruct }; output: ErrorResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: AliasStruct }; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/aliases/:aliasId': {
      $put:
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { aliasId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { aliasId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { aliasId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { aliasId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { aliasId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/ipaliases': {
      $get:
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'filter[alias]'?: string
                'filter[ip]'?: string
                'filter[capture_id]'?: string
              }
            }
            output: AliasListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'filter[alias]'?: string
                'filter[ip]'?: string
                'filter[capture_id]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'filter[alias]'?: string
                'filter[ip]'?: string
                'filter[capture_id]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | { input: { json: AliasStruct }; output: IdResponse; outputFormat: 'json'; status: 201 }
        | { input: { json: AliasStruct }; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: AliasStruct }; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: AliasStruct }; output: ErrorResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: AliasStruct }; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/ipaliases/:aliasId': {
      $put:
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { aliasId: string } } & { json: AliasStruct }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { aliasId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { aliasId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { aliasId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { aliasId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { aliasId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/advanced': {
      $get:
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'filter[category]'?: string
                'filter[param]'?: string
              }
            }
            output: GlobalSettingListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'filter[category]'?: string
                'filter[param]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'filter[category]'?: string
                'filter[param]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: GlobalSettingUpsert }
            output: IdResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: GlobalSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: GlobalSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: GlobalSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: GlobalSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/advanced/:guid': {
      $get:
        | {
            input: { param: { guid: string } }
            output: GlobalSettingResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { guid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { guid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { guid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { guid: string } } & { json: GlobalSettingUpsert }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { guid: string } } & { json: GlobalSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { guid: string } } & { json: GlobalSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { guid: string } } & { json: GlobalSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { guid: string } } & { json: GlobalSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { guid: string } } & { json: GlobalSettingUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { guid: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { guid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { guid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { guid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { guid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/scripts': {
      $get:
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'filter[profile]'?: string
                'filter[type]'?: string
              }
            }
            output: HepScriptListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'filter[profile]'?: string
                'filter[type]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'filter[profile]'?: string
                'filter[type]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: HepScriptUpsert }
            output: IdResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: HepScriptUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: HepScriptUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: HepScriptUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: HepScriptUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/scripts/:scriptId': {
      $get:
        | {
            input: { param: { scriptId: string } }
            output: HepScriptResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { scriptId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { scriptId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { scriptId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { scriptId: string } } & { json: HepScriptUpsert }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { scriptId: string } } & { json: HepScriptUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { scriptId: string } } & { json: HepScriptUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { scriptId: string } } & { json: HepScriptUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { scriptId: string } } & { json: HepScriptUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { scriptId: string } } & { json: HepScriptUpsert }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { scriptId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { scriptId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { scriptId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { scriptId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { scriptId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/openapi.json': {
      $get: { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/auth-tokens': {
      $get:
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[name]'?: string
                'filter[active]'?: string
              }
            }
            output: AuthTokenListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[name]'?: string
                'filter[active]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[name]'?: string
                'filter[active]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[name]'?: string
                'filter[active]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[name]'?: string
                'filter[active]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { json: AuthTokenCreate }
            output: AuthTokenCreateResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: AuthTokenCreate }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AuthTokenCreate }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AuthTokenCreate }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: AuthTokenCreate }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/auth-tokens/:tokenId': {
      $get:
        | {
            input: { param: { tokenId: string } }
            output: AuthTokenResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tokenId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tokenId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tokenId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tokenId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tokenId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { tokenId: string } } & { json: AuthTokenUpdate }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { tokenId: string } } & { json: AuthTokenUpdate }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { tokenId: string } } & { json: AuthTokenUpdate }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tokenId: string } } & { json: AuthTokenUpdate }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tokenId: string } } & { json: AuthTokenUpdate }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tokenId: string } } & { json: AuthTokenUpdate }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | { input: { param: { tokenId: string } }; output: {}; outputFormat: string; status: 204 }
        | {
            input: { param: { tokenId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { tokenId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { tokenId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { tokenId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/agents/subscriptions': {
      $get:
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[type]'?: string
                'filter[node]'?: string
              }
            }
            output: AgentSubListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[type]'?: string
                'filter[node]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[type]'?: string
                'filter[node]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                'filter[type]'?: string
                'filter[node]'?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | { input: { json: AgentSub }; output: IdResponse; outputFormat: 'json'; status: 201 }
        | { input: { json: AgentSub }; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: AgentSub }; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: AgentSub }; output: ErrorResponse; outputFormat: 'json'; status: 403 }
        | { input: { json: AgentSub }; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/agents/subscriptions/:subscriptionId': {
      $get:
        | {
            input: { param: { subscriptionId: string } }
            output: AgentSubResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { subscriptionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { subscriptionId: string } } & { json: AgentSub }
            output: IdResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { subscriptionId: string } } & { json: AgentSub }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { subscriptionId: string } } & { json: AgentSub }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string } } & { json: AgentSub }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { subscriptionId: string } } & { json: AgentSub }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string } } & { json: AgentSub }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { subscriptionId: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { subscriptionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { subscriptionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { subscriptionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { subscriptionId: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/agents/types': {
      $get:
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                search?: string
              }
            }
            output: AgentTypeListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                search?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                search?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                'page[limit]'?: unknown
                'page[cursor]'?: string
                sort?: string
                search?: string
              }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/agents/types/:type': {
      $get:
        | {
            input: { param: { type: string } } & {
              query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: AgentSubListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { type: string } } & {
              query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { type: string } } & {
              query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { type: string } } & {
              query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/agents/search': {
      $post:
        | {
            input: { json: AgentSearchRequest }
            output: AgentSubListResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: AgentSearchRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: AgentSearchRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: AgentSearchRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/db/nodes': {
      $get:
        | { input: {}; output: NodeListResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/modules': {
      $get:
        | { input: {}; output: ModulesStatusResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/statistics/query': {
      $post:
        | {
            input: { json: StatisticQuery }
            output: StatisticResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: StatisticQuery }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: StatisticQuery }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: StatisticQuery }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/statistics/databases': {
      $get:
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: StatisticDbResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/statistics/measurements': {
      $get:
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: StatisticMeasurementsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/statistics/metrics': {
      $get:
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: StatisticMetricsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/statistics/tags': {
      $get:
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: StatisticTagsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { db: string; 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/logs/loki/labels': {
      $get:
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: LokiLabelsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/logs/loki/values': {
      $get:
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: LokiValuesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/logs/loki/query': {
      $post:
        | {
            input: { json: LokiQuery }
            output: LokiQueryResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: LokiQuery }; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: LokiQuery }; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: { json: LokiQuery }; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/integrations/grafana/status': {
      $get:
        | { input: {}; output: GrafanaStatusResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/integrations/grafana/folders': {
      $get:
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: GrafanaFoldersResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { 'page[limit]'?: unknown; 'page[cursor]'?: string; sort?: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/integrations/grafana/dashboards/:uid': {
      $get:
        | {
            input: { param: { uid: string } }
            output: GrafanaDashboardResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { uid: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/stream/hep': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 101 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 500 }
    }
  },
  '/'
>
export default routes
