type CatalogProvider = {
  name: string
  display_name: string
  categories: string[]
  auth_mode: string
  logo_url: string
  docs: string
  docs_connect: string | null
  setup_guide_url: string | null
  default_scopes: string[]
  setup: { type: 'nango-managed-app'; scopes: string[] } | { type: 'none' } | { type: 'required' }
  function_counts: { tool: number; sync: number }
}
type StdError = {
  error?: { code: string; message?: string; errors?: { [key: string]: unknown }[] }
}
type RequiredScopes = { all: string[] } | { any: string[] } | { none: true }
type FunctionMeta = {
  instructions?: string
  required_scopes?: RequiredScopes
  tags: { [key: string]: string | string[] }
}
type CatalogFunction = {
  name: string
  type: 'sync' | 'tool'
  description: string | null
  meta: FunctionMeta
}
type CatalogFunctionDetail =
  | (CatalogFunction & {
      type: 'tool'
      input_json_schema: { [key: string]: unknown } | null
      output_json_schema: { [key: string]: unknown } | null
    })
  | (CatalogFunction & {
      type: 'sync'
      input: string | null
      returns: string[]
      json_schema: { [key: string]: unknown } | null
      runs: string | null
      auto_start: boolean
    })
type TokenUrlObject = {
  OAUTH1?: string
  OAUTH2?: string
  OAUTH2CC?: string
  BASIC?: string
  API_KEY?: string
  APP_STORE?: string
  CUSTOM?: string
  APP?: string
  NONE?: string
}
type SimplifiedJSONSchema = {
  type: 'string'
  title: string
  description: string
  example?: string
  pattern?: string
  format?: 'hostname' | 'uri' | 'uuid' | 'email'
  optional?: boolean
  order?: number
  default_value?: string
  hidden?: boolean
  prefix?: string
  suffix?: string
  doc_section?: string
  secret?: boolean
  automated?: boolean
  enum?: string[]
  warnings?: { [key: string]: string }
  visible_when?: { field: string; equals: string }
}
type BaseProvider = {
  name: string
  display_name: string
  auth_mode:
    | 'OAUTH1'
    | 'OAUTH2'
    | 'OAUTH2_CC'
    | 'BASIC'
    | 'API_KEY'
    | 'CUSTOM'
    | 'APP'
    | 'NONE'
    | 'TBA'
    | 'JWT'
    | 'BILL'
    | 'TWO_STEP'
    | 'SIGNATURE'
    | 'MCP_OAUTH2'
    | 'MCP_OAUTH2_GENERIC'
    | 'INSTALL_PLUGIN'
    | 'AWS_SIGV4'
  proxy?: {
    base_url: string
    headers?: { [key: string]: unknown }
    query?: { api_key: string }
    retry?: { at?: string; after?: string }
    decompress?: boolean
    paginate?: unknown
    verification?: {
      method: string
      endpoint: string
      base_url_override?: string
      headers?: { [key: string]: unknown }
    }
  }
  authorization_url?: string
  authorization_url_encode?: boolean
  access_token_url?: string
  token_url_encode?: boolean
  authorization_params?: { [key: string]: unknown }
  scope_separator?: string
  default_scopes?: string[]
  token_url?: string | TokenUrlObject
  token_params?: { [key: string]: unknown }
  authorization_url_replacements?: { [key: string]: unknown }
  authorization_url_fragment?: string
  redirect_uri_metadata?: string[]
  token_response_metadata?: string[]
  docs: string
  token_expiration_buffer?: number
  webhook_routing_script?: string
  webhook_user_defined_secret?: boolean
  post_connection_script?: string
  pre_connection_deletion_script?: string
  categories?: string[]
  connection_configuration?: string[]
  connection_config?: SimplifiedJSONSchema
  credentials?: { apiKey?: SimplifiedJSONSchema }
  integration_config?: { [key: string]: SimplifiedJSONSchema }
  client_registration?: 'dynamic' | 'static' | 'cimd'
}
type ProviderOAuth1 = {
  auth_mode: 'OAUTH1'
  request_url: string
  request_params?: { [key: string]: unknown }
  request_http_method?: 'GET' | 'PUT' | 'POST'
  token_http_method?: 'GET' | 'PUT' | 'POST'
  signature_method: 'HMAC-SHA1' | 'RSA-SHA1' | 'PLAINTEXT'
}
type ProviderOAuth2 = {
  auth_mode: 'OAUTH2' | 'CUSTOM'
  token_params?: { grant_type?: 'authorization_code' | 'client_credentials' }
  disable_pkce?: boolean
  refresh_params?: { grant_type: 'refresh_token' }
  authorization_method?: 'body' | 'header'
  body_format?: 'form' | 'json'
  refresh_url?: string
  expires_in_unit?: 'milliseconds'
  token_request_auth_method?: 'basic' | 'custom' | 'private_key_jwt' | 'none'
}
type Provider = BaseProvider | ProviderOAuth1 | ProviderOAuth2
type NangoSyncFunction = {
  name: string
  description?: string
  scopes?: string[]
  type: 'sync'
  input?: string
  returns: string[]
  json_schema: { [key: string]: unknown } | null
  runs: string | null
  auto_start: boolean
  track_deletes: boolean
}
type NangoActionFunction = {
  name: string
  description?: string
  scopes?: string[]
  type: 'action'
  input?: string
  returns: string[]
  json_schema: { [key: string]: unknown } | null
}
type ProviderTemplateToolFunction = {
  name: string
  type: 'tool'
  description: string
  scopes?: string[]
  input_json_schema: { [key: string]: unknown } | null
  output_json_schema: { [key: string]: unknown } | null
}
type ProviderTemplateFunction =
  | NangoSyncFunction
  | NangoActionFunction
  | ProviderTemplateToolFunction
type Integration = {
  unique_key: string
  display_name: string
  provider: string
  logo?: string
  auth_mode: string
  created_at: string
  updated_at: string
  forward_webhooks?: boolean
  missing_fields?: string[]
}
type IntegrationCredentialsInput =
  | {
      type: 'OAUTH1' | 'OAUTH2' | 'TBA'
      client_id?: string
      client_secret?: string
      scopes?: string
      webhook_secret?: string
    }
  | { type: 'APP'; app_id?: string; app_link?: string; private_key?: string }
  | {
      type: 'CUSTOM'
      client_id?: string
      client_secret?: string
      app_id?: string
      app_link?: string
      private_key?: string
    }
  | {
      type: 'MCP_OAUTH2_GENERIC'
      client_name?: string
      client_uri?: string
      client_logo_uri?: string
    }
  | { type: 'MCP_OAUTH2'; client_id?: string; client_secret?: string; scopes?: string }
type IntegrationNangoManagedCredentialsInput = { type: 'NANGO_MANAGED' }
type IntegrationCredentials =
  | {
      type: 'OAUTH1' | 'OAUTH2' | 'TBA'
      client_id: string
      client_secret: string
      scopes?: string | null
      webhook_secret?: string | null
    }
  | { type: 'APP'; app_id: string; app_link: string; private_key: string }
  | {
      type: 'CUSTOM'
      client_id: string
      client_secret: string
      app_id: string
      app_link: string
      private_key: string
    }
  | {
      type: 'MCP_OAUTH2_GENERIC'
      client_name?: string | null
      client_uri?: string | null
      client_logo_uri?: string | null
    }
  | {
      type: 'MCP_OAUTH2'
      client_id?: string | null
      client_secret?: string | null
      scopes?: string | null
    }
type IntegrationCredentialsWithConfig =
  | IntegrationCredentials
  | { type: 'INTEGRATION_CONFIG'; auth_mode: string; integration_config: { [key: string]: string } }
type IntegrationFull = Integration & {
  webhook_url?: string | null
  credentials?: IntegrationCredentialsWithConfig | null
}
type FunctionAvailability = {
  id: number | null
  enabled: boolean
  last_deployed: string | null
  source: 'catalog' | 'standalone' | 'repo' | 'tools-catalog'
}
type NangoOnEventFunction = {
  name: string
  description?: string
  scopes?: string[]
  type: 'on-event'
  event: 'post-connection-creation' | 'pre-connection-deletion' | 'validate-connection'
}
type NangoToolFunction = {
  name: string
  type: 'tool'
  uuid: string
  integration_id: string
  provider: string
  description: string
  input_json_schema: { [key: string]: unknown } | null
  output_json_schema: { [key: string]: unknown } | null
  meta: FunctionMeta
}
type ListedNangoFunction =
  | (NangoSyncFunction & FunctionAvailability)
  | (NangoActionFunction & FunctionAvailability)
  | (NangoOnEventFunction & FunctionAvailability)
  | (NangoToolFunction & FunctionAvailability)
type Tags = { [key: string]: string }
type ConnectionError = { type: 'auth' | 'sync'; log_id: string }
type ConnectionEndUser = {
  id: string
  email?: string | null
  display_name?: string | null
  tags?: { [key: string]: unknown }
  organization?: { id: string; display_name?: string | null } | null
}
type OAuth1Credentials = { oauth_token: string; oauth_token_secret: string; type: 'OAUTH1' }
type OAuth1CredentialsWithRaw = OAuth1Credentials & { raw: { [key: string]: unknown } }
type OAuth2Credentials = {
  access_token: string
  config_override?: { client_id?: string; client_secret?: string }
  expires_at?: string
  refresh_token?: string
  type: 'OAUTH2'
}
type OAuth2CredentialsWithRaw = OAuth2Credentials & { raw: { [key: string]: unknown } }
type BasicApiCredentials = { password: string; type: 'BASIC'; username: string }
type ApiKeyCredentials = { apiKey: string; type: 'API_KEY' }
type AppCredentials = {
  access_token: string
  expires_at?: string
  raw: { [key: string]: unknown }
  type: 'APP'
}
type JwtCredentials = {
  expires_at?: string
  issuerId?: string
  privateKey: { id: string; secret: string } | string
  privateKeyId?: string
  token?: string
  type: 'JWT'
}
type OAuth2ClientCredentials = {
  client_id: string
  client_secret: string
  expires_at?: string
  token: string
  type: 'OAUTH2_CC'
}
type OAuth2ClientCredentialsWithRaw = OAuth2ClientCredentials & { raw: { [key: string]: unknown } }
type AppStoreCredentials = {
  access_token: string
  expires_at?: string
  private_key: string
  type?: 'APP_STORE'
}
type AppStoreCredentialsWithRaw = AppStoreCredentials & { raw: { [key: string]: unknown } }
type UnauthCredentials = {}
type CustomCredentials = { raw: { [key: string]: unknown }; type: 'CUSTOM' }
type TbaCredentials = {
  config_override: { client_id?: string; client_secret?: string }
  token_id: string
  token_secret: string
  type: 'TBA'
}
type BillCredentials = {
  dev_key: string
  expires_at?: string
  organization_id: string
  password: string
  session_id?: string
  type: 'BILL'
  user_id?: string
  username: string
}
type BillCredentialsWithRaw = BillCredentials & { raw: { [key: string]: unknown } }
type TwoStepCredentials = {
  expires_at?: string
  raw: { [key: string]: unknown }
  token?: string
  type: 'TWO_STEP'
}
type SignatureCredentials = {
  expires_at?: string
  password: string
  token?: string
  type: 'SIGNATURE'
  username: string
}
type AllAuthCredentials =
  | OAuth1CredentialsWithRaw
  | OAuth2CredentialsWithRaw
  | BasicApiCredentials
  | ApiKeyCredentials
  | AppCredentials
  | JwtCredentials
  | OAuth2ClientCredentialsWithRaw
  | AppStoreCredentialsWithRaw
  | UnauthCredentials
  | CustomCredentials
  | TbaCredentials
  | BillCredentialsWithRaw
  | TwoStepCredentials
  | SignatureCredentials
type ConnectionFull = {
  id: number
  connection_id: string
  provider_config_key: string
  provider: string
  errors: ConnectionError[]
  end_user?: ConnectionEndUser | null
  metadata: { [key: string]: unknown }
  connection_config: { [key: string]: unknown }
  tags: Tags
  created_at: string
  updated_at: string
  last_fetched_at: string
  credentials: AllAuthCredentials
}
type UnauthCredentialsWithType = { type: 'NONE' }
type EndUser = {
  id: string
  email?: string
  display_name?: string
  tags?: { [key: string]: string }
}
type FunctionCompileRequest = { code: string }
type FunctionCompileResponse = {
  bundle_size_bytes: number
  bundled_js: string
  compiled_at: string
}
type RunnableFunctionType = 'action' | 'sync' | 'tool' | 'function'
type FunctionDryrunRequest = {
  integration_id: string
  function_type: RunnableFunctionType
  code: string
  connection_id: string
  input?: any
  metadata?: { [key: string]: unknown }
  checkpoint?: { [key: string]: unknown }
  last_sync_date?: string
}
type FunctionDryrunCreateResponse = {
  id: string
  status: 'waiting' | 'running'
  created_at: string
}
type FunctionDryrunStatus = 'waiting' | 'running' | 'success' | 'failed'
type FunctionDryrunResponse = {
  id: string
  status: FunctionDryrunStatus
  integration_id: string
  function_type: RunnableFunctionType
  created_at: string
  updated_at: string
  started_at?: string
  completed_at?: string
  duration_ms?: number
  output?: string
  result?: any
  error?: { code: string; message: string; payload?: any }
}
type FunctionDeploymentCodeRequest = {
  type: 'function'
  integration_id: string
  function_name: string
  function_type: RunnableFunctionType
  code: string
  version?: string
  allow_destructive?: boolean
}
type FunctionDeploymentTemplateRequest = {
  type: 'template'
  integration_id: string
  template: string
  function_type?: 'action' | 'sync'
}
type FunctionDeploymentRequest = FunctionDeploymentCodeRequest | FunctionDeploymentTemplateRequest
type FunctionDeploymentResponse = {
  id: string
  status: 'waiting' | 'running' | 'success' | 'failed'
  created_at: string
}
type FunctionDeploymentResultResponse = {
  id: string
  status: 'waiting' | 'running' | 'success' | 'failed'
  integration_id: string
  function_name: string
  function_type: RunnableFunctionType
  created_at: string
  updated_at: string
  started_at?: string
  completed_at?: string
  duration_ms?: number
  deployed?: boolean
  deployed_functions?: { name: string; version?: string }[]
  output?: string
  error?: { code: string; message: string; payload?: any }
}
type ActionError = {
  error: { code: string; message?: string; payload?: any; additional_properties?: any }
}
type ActionUpstreamResponse = { status?: number; headers?: { [key: string]: string }; body?: any }
type ActionHttpError = {
  error: { code: 'script_http_error'; payload?: any; upstream?: ActionUpstreamResponse }
}
type ActionApiRateLimitError = {
  error: {
    code: 'script_api_rate_limit_error'
    message?: string
    payload?: any
    additional_properties?: { upstream_response?: ActionUpstreamResponse }
  }
}
type ConnectSessionInput = {
  tags?: Tags
  end_user?: EndUser
  organization?: { id: string; display_name?: string }
  allowed_integrations?: string[]
  integrations_config_defaults?: {
    [key: string]: {
      user_scopes?: string
      authorization_params?: { [key: string]: unknown }
      connection_config?: {
        oauth_scopes_override?: string
        oauth_client_id_override?: string
        oauth_client_secret_override?: string
      }
    }
  }
  overrides?: { [key: string]: { docs_connect?: string } }
  webhook_url_override?: string
}
type ConnectSession = {
  token: string
  connect_link?: string
  expires_at: string
  browser_binding_token?: string
}
type ConnectSessionReconnectInput = {
  connection_id: string
  integration_id: string
  tags?: Tags
  end_user?: unknown
  organization?: unknown
  integrations_config_defaults?: unknown
  overrides?: unknown
  webhook_url_override?: unknown
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/catalog': {
      $get:
        | {
            input: { query: { search?: string; page?: unknown; limit?: unknown } }
            output: {
              data: CatalogProvider[]
              pagination: { total: number; page: number; limit: number }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { search?: string; page?: unknown; limit?: unknown } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { search?: string; page?: unknown; limit?: unknown } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { search?: string; page?: unknown; limit?: unknown } }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
    }
  } & {
    '/catalog/:provider': {
      $get:
        | {
            input: { param: { provider: string } }
            output: { data: CatalogProvider }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { provider: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { provider: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { provider: string } }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { provider: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/catalog/:provider/functions': {
      $get:
        | {
            input: { param: { provider: string } } & {
              query: { type?: 'sync' | 'tool'; search?: string; page?: unknown; limit?: unknown }
            }
            output: {
              data: CatalogFunction[]
              pagination: { total: number; page: number; limit: number }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { provider: string } } & {
              query: { type?: 'sync' | 'tool'; search?: string; page?: unknown; limit?: unknown }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { provider: string } } & {
              query: { type?: 'sync' | 'tool'; search?: string; page?: unknown; limit?: unknown }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { provider: string } } & {
              query: { type?: 'sync' | 'tool'; search?: string; page?: unknown; limit?: unknown }
            }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { provider: string } } & {
              query: { type?: 'sync' | 'tool'; search?: string; page?: unknown; limit?: unknown }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/catalog/:provider/functions/:name': {
      $get:
        | {
            input: { param: { provider: string; name: string } } & {
              query: { type?: 'sync' | 'tool' }
            }
            output: { data: CatalogFunctionDetail }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { provider: string; name: string } } & {
              query: { type?: 'sync' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { provider: string; name: string } } & {
              query: { type?: 'sync' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { provider: string; name: string } } & {
              query: { type?: 'sync' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { provider: string; name: string } } & {
              query: { type?: 'sync' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/providers': {
      $get:
        | { input: {}; output: { data: Provider[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 400 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 401 }
    }
  } & {
    '/providers/:provider': {
      $get:
        | {
            input: { param: { provider: string } }
            output: { data: Provider }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { provider: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { provider: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { provider: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/providers/:provider/templates': {
      $get:
        | {
            input: { param: { provider: string } }
            output: { data: ProviderTemplateFunction[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { provider: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { provider: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/integrations': {
      $get:
        | { input: {}; output: { data: Integration[] }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 400 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 404 }
      $post:
        | {
            input: {
              json: {
                unique_key: string
                provider: string
                display_name?: string
                forward_webhooks?: boolean
                credentials?: IntegrationCredentialsInput | IntegrationNangoManagedCredentialsInput
                integration_config?: { [key: string]: string }
                custom?: { [key: string]: string }
              }
            }
            output: { data: Integration }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                unique_key: string
                provider: string
                display_name?: string
                forward_webhooks?: boolean
                credentials?: IntegrationCredentialsInput | IntegrationNangoManagedCredentialsInput
                integration_config?: { [key: string]: string }
                custom?: { [key: string]: string }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                unique_key: string
                provider: string
                display_name?: string
                forward_webhooks?: boolean
                credentials?: IntegrationCredentialsInput | IntegrationNangoManagedCredentialsInput
                integration_config?: { [key: string]: string }
                custom?: { [key: string]: string }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/integrations/quickstart': {
      $post:
        | {
            input: {
              json: {
                unique_key: string
                provider: string
                display_name?: string
                forward_webhooks?: boolean
              }
            }
            output: { data: Integration }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                unique_key: string
                provider: string
                display_name?: string
                forward_webhooks?: boolean
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                unique_key: string
                provider: string
                display_name?: string
                forward_webhooks?: boolean
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/integrations/:uniqueKey': {
      $get:
        | {
            input: { param: { uniqueKey: string } } & { query: { include?: unknown } }
            output: { data: IntegrationFull }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uniqueKey: string } } & { query: { include?: unknown } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uniqueKey: string } } & { query: { include?: unknown } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uniqueKey: string } } & { query: { include?: unknown } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
      $patch:
        | {
            input: { param: { uniqueKey: string } } & {
              json: {
                unique_key?: string
                display_name?: string
                forward_webhooks?: boolean
                credentials?: IntegrationCredentialsInput
                integration_config?: { [key: string]: string }
                custom?: { [key: string]: string }
              }
            }
            output: { data: Integration }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uniqueKey: string } } & {
              json: {
                unique_key?: string
                display_name?: string
                forward_webhooks?: boolean
                credentials?: IntegrationCredentialsInput
                integration_config?: { [key: string]: string }
                custom?: { [key: string]: string }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uniqueKey: string } } & {
              json: {
                unique_key?: string
                display_name?: string
                forward_webhooks?: boolean
                credentials?: IntegrationCredentialsInput
                integration_config?: { [key: string]: string }
                custom?: { [key: string]: string }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uniqueKey: string } } & {
              json: {
                unique_key?: string
                display_name?: string
                forward_webhooks?: boolean
                credentials?: IntegrationCredentialsInput
                integration_config?: { [key: string]: string }
                custom?: { [key: string]: string }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { uniqueKey: string } }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uniqueKey: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uniqueKey: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uniqueKey: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/integrations/:uniqueKey/functions': {
      $get:
        | {
            input: { param: { uniqueKey: string } } & {
              query: {
                type?: 'sync' | 'on-event' | 'tool'
                search?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: {
              data: ListedNangoFunction[]
              pagination: { total: number; page: number; limit: number }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uniqueKey: string } } & {
              query: {
                type?: 'sync' | 'on-event' | 'tool'
                search?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uniqueKey: string } } & {
              query: {
                type?: 'sync' | 'on-event' | 'tool'
                search?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uniqueKey: string } } & {
              query: {
                type?: 'sync' | 'on-event' | 'tool'
                search?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uniqueKey: string } } & {
              query: {
                type?: 'sync' | 'on-event' | 'tool'
                search?: string
                page?: unknown
                limit?: unknown
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/integrations/:uniqueKey/functions/:name': {
      $get:
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type?: 'sync' | 'on-event' | 'tool' }
            }
            output: { data: ListedNangoFunction }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type?: 'sync' | 'on-event' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type?: 'sync' | 'on-event' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type?: 'sync' | 'on-event' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type?: 'sync' | 'on-event' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type: 'action' | 'sync' | 'tool' | 'function' }
            }
            output: { data: { success: boolean } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type: 'action' | 'sync' | 'tool' | 'function' }
            }
            output: {
              error?: { code?: 'function_managed_by_deploy' | 'invalid_request'; message?: string }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type: 'action' | 'sync' | 'tool' | 'function' }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type: 'action' | 'sync' | 'tool' | 'function' }
            }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type: 'action' | 'sync' | 'tool' | 'function' }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/integrations/:uniqueKey/functions/:name/code': {
      $get:
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type?: 'sync' | 'on-event' | 'tool' }
            }
            output: { type: 'sync' | 'action' | 'on-event' | 'tool'; code: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type?: 'sync' | 'on-event' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type?: 'sync' | 'on-event' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type?: 'sync' | 'on-event' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { uniqueKey: string; name: string } } & {
              query: { type?: 'sync' | 'on-event' | 'tool' }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/connection': {
      $get: {
        input: {
          query: {
            connectionId?: string
            search?: string
            endUserId?: string
            endUserOrganizationId?: string
            tags?: Tags
            limit?: unknown
            page?: unknown
          }
        }
        output: {
          connections: {
            id: number
            connection_id: string
            provider: string
            provider_config_key: string
            created: string
            metadata: { [key: string]: unknown } | null
            tags: Tags
            errors: ConnectionError[]
            end_user?: ConnectionEndUser | null
          }[]
        }
        outputFormat: 'json'
        status: 200
      }
      $post:
        | {
            input: {
              json: {
                connection_id?: string
                provider_config_key: string
                access_token?: string
                refresh_token?: string
                expires_at?: string
                expires_in?: number
                no_expiration?: boolean
                oauth_client_id_override?: string
                oauth_client_secret_override?: string
                oauth_token?: string
                oauth_token_secret?: string
                metadata?: { [key: string]: unknown }
                connection_config?: { [key: string]: unknown }
                username?: string
                password?: string
                api_key?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: {
              json: {
                connection_id?: string
                provider_config_key: string
                access_token?: string
                refresh_token?: string
                expires_at?: string
                expires_in?: number
                no_expiration?: boolean
                oauth_client_id_override?: string
                oauth_client_secret_override?: string
                oauth_token?: string
                oauth_token_secret?: string
                metadata?: { [key: string]: unknown }
                connection_config?: { [key: string]: unknown }
                username?: string
                password?: string
                api_key?: string
              }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/connection/:connectionId': {
      $get:
        | {
            input: { param: { connectionId: string } } & {
              query: { provider_config_key: string; force_refresh?: string; refresh_token?: string }
            }
            output: ConnectionFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectionId: string } } & {
              query: { provider_config_key: string; force_refresh?: string; refresh_token?: string }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { connectionId: string } } & {
              query: { provider_config_key: string; force_refresh?: string; refresh_token?: string }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { connectionId: string } } & {
              query: { provider_config_key: string; force_refresh?: string; refresh_token?: string }
            }
            output: { error?: { code?: string; message?: string } }
            outputFormat: 'json'
            status: 424
          }
      $delete:
        | {
            input: { param: { connectionId: string } } & { query: { provider_config_key: string } }
            output: { success?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectionId: string } } & { query: { provider_config_key: string } }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { connectionId: string } } & { query: { provider_config_key: string } }
            output: { message?: string }
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/connection/metadata': {
      $post:
        | {
            input: {
              json: {
                connection_id: string | string[]
                provider_config_key: string
                metadata: { [key: string]: unknown }
              }
            }
            output: {
              connection_id?: string | string[]
              provider_config_key?: string
              metadata?: { [key: string]: unknown }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                connection_id: string | string[]
                provider_config_key: string
                metadata: { [key: string]: unknown }
              }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
      $patch:
        | {
            input: {
              json: {
                connection_id: string | string[]
                provider_config_key: string
                metadata: { [key: string]: unknown }
              }
            }
            output: {
              connection_id?: string | string[]
              provider_config_key?: string
              metadata?: { [key: string]: unknown }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                connection_id: string | string[]
                provider_config_key: string
                metadata: { [key: string]: unknown }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/connection/:connectionId/metadata': {
      $post:
        | {
            input: { param: { connectionId: string } } & {
              header: { 'Provider-Config-Key': string }
            } & { json: { [key: string]: unknown } }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { connectionId: string } } & {
              header: { 'Provider-Config-Key': string }
            } & { json: { [key: string]: unknown } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
      $patch:
        | {
            input: { param: { connectionId: string } } & {
              header: { 'Provider-Config-Key': string }
            } & { json: { [key: string]: unknown } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectionId: string } } & {
              header: { 'Provider-Config-Key': string }
            } & { json: { [key: string]: unknown } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/connections': {
      $get:
        | {
            input: {
              query: {
                connectionId?: string
                search?: string
                endUserId?: string
                endUserOrganizationId?: string
                tags?: Tags
                limit?: unknown
                page?: unknown
              }
            }
            output: {
              connections: {
                id: number
                connection_id: string
                provider: string
                provider_config_key: string
                created: string
                metadata: { [key: string]: unknown } | null
                tags: Tags
                errors: ConnectionError[]
                end_user?: ConnectionEndUser | null
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                connectionId?: string
                search?: string
                endUserId?: string
                endUserOrganizationId?: string
                tags?: Tags
                limit?: unknown
                page?: unknown
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
      $post:
        | {
            input: {
              json: {
                provider_config_key: string
                metadata?: { [key: string]: unknown }
                connection_id?: string
                connection_config?: { [key: string]: unknown }
                credentials:
                  | OAuth1Credentials
                  | OAuth2Credentials
                  | BasicApiCredentials
                  | ApiKeyCredentials
                  | OAuth2ClientCredentials
                  | UnauthCredentialsWithType
                  | TbaCredentials
                  | { type: 'APP'; app_id: string; installation_id: string }
                tags?: Tags
                end_user?: EndUser
              }
            }
            output: ConnectionFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                provider_config_key: string
                metadata?: { [key: string]: unknown }
                connection_id?: string
                connection_config?: { [key: string]: unknown }
                credentials:
                  | OAuth1Credentials
                  | OAuth2Credentials
                  | BasicApiCredentials
                  | ApiKeyCredentials
                  | OAuth2ClientCredentials
                  | UnauthCredentialsWithType
                  | TbaCredentials
                  | { type: 'APP'; app_id: string; installation_id: string }
                tags?: Tags
                end_user?: EndUser
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/connections/:connectionId': {
      $get:
        | {
            input: { param: { connectionId: string } } & {
              query: {
                provider_config_key: string
                force_refresh?: string
                refresh_token?: string
                refresh_github_app_jwt_token?: string
              }
            }
            output: ConnectionFull
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectionId: string } } & {
              query: {
                provider_config_key: string
                force_refresh?: string
                refresh_token?: string
                refresh_github_app_jwt_token?: string
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { connectionId: string } } & {
              query: {
                provider_config_key: string
                force_refresh?: string
                refresh_token?: string
                refresh_github_app_jwt_token?: string
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { connectionId: string } } & {
              query: {
                provider_config_key: string
                force_refresh?: string
                refresh_token?: string
                refresh_github_app_jwt_token?: string
              }
            }
            output: { error?: { code?: string; message?: string } }
            outputFormat: 'json'
            status: 424
          }
      $patch:
        | {
            input: { param: { connectionId: string } } & {
              query: { provider_config_key: string }
            } & { json: { tags?: Tags; webhook_url_override?: string; end_user?: EndUser } }
            output: { success?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectionId: string } } & {
              query: { provider_config_key: string }
            } & { json: { tags?: Tags; webhook_url_override?: string; end_user?: EndUser } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { connectionId: string } } & {
              query: { provider_config_key: string }
            } & { json: { tags?: Tags; webhook_url_override?: string; end_user?: EndUser } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { connectionId: string } } & { query: { provider_config_key: string } }
            output: { success?: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectionId: string } } & { query: { provider_config_key: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { connectionId: string } } & { query: { provider_config_key: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/connections/metadata': {
      $post:
        | {
            input: {
              json: {
                connection_id: string | string[]
                provider_config_key: string
                metadata: { [key: string]: unknown }
              }
            }
            output: {
              connection_id?: string | string[]
              provider_config_key?: string
              metadata?: { [key: string]: unknown }
            }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: {
                connection_id: string | string[]
                provider_config_key: string
                metadata: { [key: string]: unknown }
              }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
      $patch:
        | {
            input: {
              json: {
                connection_id: string | string[]
                provider_config_key: string
                metadata: { [key: string]: unknown }
              }
            }
            output: {
              connection_id?: string | string[]
              provider_config_key?: string
              metadata?: { [key: string]: unknown }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                connection_id: string | string[]
                provider_config_key: string
                metadata: { [key: string]: unknown }
              }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/scripts/config': {
      $get:
        | {
            input: { query: { format?: 'nango' | 'openai' } }
            output: {
              providerConfigKey?: string
              syncs?: {
                id?: number
                name?: string
                enabled?: boolean
                type?: string
                json_schema?: { [key: string]: unknown }
                runs?: string
                track_deletes?: boolean
                auto_start?: boolean
                last_deployed?: string
                is_public?: boolean
                pre_built?: boolean
                version?: string
                attributes?: { [key: string]: unknown }
                input?: { [key: string]: unknown }
                returns?: string[]
                description?: string
                scopes?: string[]
                endpoints?: { [key: string]: unknown }[]
                webhookSubscriptions?: string[]
                models?: { name: string; fields?: any[] }[]
              }[]
              actions?: {
                id?: number
                name?: string
                type?: string
                last_deployed?: string
                is_public?: boolean
                pre_built?: boolean
                version?: string
                attributes?: { [key: string]: unknown }
                input?: { [key: string]: unknown }
                returns?: { [key: string]: unknown }
                description?: string
                scopes?: string[]
                endpoints?: { [key: string]: unknown }[]
                models?: { name: string; fields?: any[] }[]
              }[]
              'on-events'?: string[]
              provider?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { format?: 'nango' | 'openai' } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { format?: 'nango' | 'openai' } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/functions/compile': {
      $post:
        | {
            input: { json: FunctionCompileRequest }
            output: FunctionCompileResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: FunctionCompileRequest }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: FunctionCompileRequest }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: FunctionCompileRequest }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: FunctionCompileRequest }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: FunctionCompileRequest }
            output: StdError
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { json: FunctionCompileRequest }
            output: StdError
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/functions/dryruns': {
      $post:
        | {
            input: { json: FunctionDryrunRequest }
            output: FunctionDryrunCreateResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: FunctionDryrunRequest }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: FunctionDryrunRequest }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: FunctionDryrunRequest }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: FunctionDryrunRequest }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: FunctionDryrunRequest }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: FunctionDryrunRequest }
            output: StdError
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { json: FunctionDryrunRequest }
            output: StdError
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/functions/dryruns/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: FunctionDryrunResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: StdError; outputFormat: 'json'; status: 400 }
        | { input: { param: { id: string } }; output: StdError; outputFormat: 'json'; status: 401 }
        | { input: { param: { id: string } }; output: StdError; outputFormat: 'json'; status: 403 }
        | { input: { param: { id: string } }; output: StdError; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/functions/deployments': {
      $post:
        | {
            input: { json: FunctionDeploymentRequest }
            output: FunctionDeploymentResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: FunctionDeploymentRequest }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: FunctionDeploymentRequest }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: FunctionDeploymentRequest }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: FunctionDeploymentRequest }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: FunctionDeploymentRequest }
            output: {
              error?: {
                code?: 'template_already_deployed' | 'ambiguous_function'
                message?: string
              }
            }
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: FunctionDeploymentRequest }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { json: FunctionDeploymentRequest }
            output: StdError
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { json: FunctionDeploymentRequest }
            output: StdError
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/functions/deployments/:id': {
      $get:
        | {
            input: { param: { id: string } }
            output: FunctionDeploymentResultResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { id: string } }; output: StdError; outputFormat: 'json'; status: 400 }
        | { input: { param: { id: string } }; output: StdError; outputFormat: 'json'; status: 401 }
        | { input: { param: { id: string } }; output: StdError; outputFormat: 'json'; status: 403 }
        | { input: { param: { id: string } }; output: StdError; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/records': {
      $get:
        | {
            input: {
              query: {
                model: string
                cursor?: string
                limit?: unknown
                filter?: 'added' | 'updated' | 'deleted'
                modified_after?: string
                delta?: string
                ids?: unknown
                variant?: string
              }
            } & { header: { 'Connection-Id': string; 'Provider-Config-Key': string } }
            output: {
              records?: {
                'your-properties'?: string
                _nango_metadata?: {
                  deleted_at?: string | null
                  last_action?: 'ADDED' | 'UPDATED' | 'DELETED'
                  first_seen_at?: string
                  last_modified_at?: string
                  cursor?: string
                  pruned_at?: string | null
                }
              }[]
              next_cursor?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                model: string
                cursor?: string
                limit?: unknown
                filter?: 'added' | 'updated' | 'deleted'
                modified_after?: string
                delta?: string
                ids?: unknown
                variant?: string
              }
            } & { header: { 'Connection-Id': string; 'Provider-Config-Key': string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                model: string
                cursor?: string
                limit?: unknown
                filter?: 'added' | 'updated' | 'deleted'
                modified_after?: string
                delta?: string
                ids?: unknown
                variant?: string
              }
            } & { header: { 'Connection-Id': string; 'Provider-Config-Key': string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/records/prune': {
      $patch:
        | {
            input: { header: { 'Connection-Id': string; 'Provider-Config-Key': string } } & {
              json: { model: string; variant?: string; until_cursor: string; limit?: number }
            }
            output: { count: number; has_more: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'Connection-Id': string; 'Provider-Config-Key': string } } & {
              json: { model: string; variant?: string; until_cursor: string; limit?: number }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'Connection-Id': string; 'Provider-Config-Key': string } } & {
              json: { model: string; variant?: string; until_cursor: string; limit?: number }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/sync/trigger': {
      $post:
        | {
            input: {
              json: {
                provider_config_key: string
                connection_id?: string
                syncs: string[] | { name: string; variant?: string }[]
                opts?: { reset?: boolean; emptyCache?: boolean }
              }
            }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                provider_config_key: string
                connection_id?: string
                syncs: string[] | { name: string; variant?: string }[]
                opts?: { reset?: boolean; emptyCache?: boolean }
              }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/sync/start': {
      $post:
        | {
            input: {
              json: {
                provider_config_key: string
                connection_id?: string
                syncs: string[] | { name: string; variant?: string }[]
              }
            }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                provider_config_key: string
                connection_id?: string
                syncs: string[] | { name: string; variant?: string }[]
              }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/sync/pause': {
      $post:
        | {
            input: {
              json: {
                provider_config_key: string
                connection_id?: string
                syncs: string[] | { name: string; variant?: string }[]
              }
            }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                provider_config_key: string
                connection_id?: string
                syncs: string[] | { name: string; variant?: string }[]
              }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/sync/status': {
      $get:
        | {
            input: { query: { provider_config_key: string; syncs: string; connection_id?: string } }
            output: {
              syncs?: {
                id?: string
                connection_id?: string
                name?: string
                variant?: string
                status?: 'RUNNING' | 'PAUSED' | 'STOPPED' | 'SUCCESS' | 'ERROR'
                type?: 'INCREMENTAL' | 'INITIAL'
                finishedAt?: string
                nextScheduledSyncAt?: string
                frequency?: string
                latestResult?: { [key: string]: unknown }
                recordCount?: { [key: string]: unknown }
                checkpoint?: { [key: string]: unknown } | null
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { provider_config_key: string; syncs: string; connection_id?: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { provider_config_key: string; syncs: string; connection_id?: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/sync/:name/variant/:variant': {
      $post:
        | {
            input: { param: { name: string; variant: string } } & {
              json: { provider_config_key: string; connection_id: string }
            }
            output: { id: string; name: string; variant: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; variant: string } } & {
              json: { provider_config_key: string; connection_id: string }
            }
            output: {
              error?: {
                code?:
                  | 'invalid_body'
                  | 'invalid_uri_params'
                  | 'invalid_query_params'
                  | 'invalid_variant'
                  | 'unknown_connection'
                  | 'unknown_provider_config'
                  | 'unknown_sync'
                  | 'sync_variant_already_exists'
                  | 'resource_capped'
                  | 'feature_disabled'
                message?: string
                errors?: { [key: string]: unknown }[]
              }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string; variant: string } } & {
              json: { provider_config_key: string; connection_id: string }
            }
            output: { error?: { code?: 'failed_sync_variant_creation'; message?: string } }
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { name: string; variant: string } } & {
              json: { provider_config_key: string; connection_id: string }
            }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { name: string; variant: string } } & {
              json: { provider_config_key: string; connection_id: string }
            }
            output: {
              error?: {
                code?:
                  | 'invalid_body'
                  | 'invalid_uri_params'
                  | 'invalid_query_params'
                  | 'invalid_variant'
                  | 'unknown_connection'
                message?: string
                errors?: { [key: string]: unknown }[]
              }
            }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { name: string; variant: string } } & {
              json: { provider_config_key: string; connection_id: string }
            }
            output: { error?: { code?: 'not_found' } }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { name: string; variant: string } } & {
              json: { provider_config_key: string; connection_id: string }
            }
            output: { error?: { code?: 'failed_sync_variant_deletion'; message?: string } }
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/action/:actionId': {
      $get:
        | {
            input: { param: { actionId: string } }
            output: { 'your-properties'?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actionId: string } }
            output: StdError | ActionError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { actionId: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { actionId: string } }
            output: ActionError
            outputFormat: 'json'
            status: 410
          }
        | {
            input: { param: { actionId: string } }
            output: ActionHttpError | ActionApiRateLimitError
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { actionId: string } }
            output: StdError | ActionError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/sync/update-connection-frequency': {
      $put:
        | {
            input: {
              json: {
                provider_config_key: string
                connection_id: string
                sync_name: string
                sync_variant?: string
                frequency: string | null
              }
            }
            output: { frequency?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                provider_config_key: string
                connection_id: string
                sync_name: string
                sync_variant?: string
                frequency: string | null
              }
            }
            output: { message?: string }
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/connections/:connectionId/tools/:name/calls': {
      $post:
        | {
            input: { param: { connectionId: string; name: string } } & {
              header: { 'Provider-Config-Key'?: string }
            } & { json: { input?: any } }
            output: any
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { connectionId: string; name: string } } & {
              header: { 'Provider-Config-Key'?: string }
            } & { json: { input?: any } }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { connectionId: string; name: string } } & {
              header: { 'Provider-Config-Key'?: string }
            } & { json: { input?: any } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { connectionId: string; name: string } } & {
              header: { 'Provider-Config-Key'?: string }
            } & { json: { input?: any } }
            output: {}
            outputFormat: string
            status: 403
          }
        | {
            input: { param: { connectionId: string; name: string } } & {
              header: { 'Provider-Config-Key'?: string }
            } & { json: { input?: any } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { connectionId: string; name: string } } & {
              header: { 'Provider-Config-Key'?: string }
            } & { json: { input?: any } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/action/trigger': {
      $post:
        | {
            input: {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                'X-Async'?: string
                'X-Max-Retries'?: unknown
              }
            } & { json: { action_name: string; input?: { [key: string]: unknown } } }
            output:
              | { 'your-properties'?: { [key: string]: unknown } }
              | { statusUrl: string; id: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                'X-Async'?: string
                'X-Max-Retries'?: unknown
              }
            } & { json: { action_name: string; input?: { [key: string]: unknown } } }
            output: StdError | ActionError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                'X-Async'?: string
                'X-Max-Retries'?: unknown
              }
            } & { json: { action_name: string; input?: { [key: string]: unknown } } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                'X-Async'?: string
                'X-Max-Retries'?: unknown
              }
            } & { json: { action_name: string; input?: { [key: string]: unknown } } }
            output: ActionError
            outputFormat: 'json'
            status: 410
          }
        | {
            input: {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                'X-Async'?: string
                'X-Max-Retries'?: unknown
              }
            } & { json: { action_name: string; input?: { [key: string]: unknown } } }
            output: ActionHttpError | ActionApiRateLimitError
            outputFormat: 'json'
            status: 424
          }
        | {
            input: {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                'X-Async'?: string
                'X-Max-Retries'?: unknown
              }
            } & { json: { action_name: string; input?: { [key: string]: unknown } } }
            output: StdError | ActionError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/environments': {
      $get:
        | {
            input: { query: { name?: string } }
            output: { data: { id: number; uuid: string; name: string; is_production: boolean }[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { name?: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { name?: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { name?: string } }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
      $post:
        | {
            input: {
              json: {
                name: string
                is_production?: boolean
                callback_url?: string
                hmac_key?: string
                hmac_enabled?: boolean
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string
                  secondary_url?: string
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                  signing_key?: string
                }
              }
            }
            output: {
              data: {
                id: number
                uuid: string
                name: string
                is_production: boolean
                callback_url: string
                slack_notifications: boolean
                otlp_endpoint: string | null
                otlp_headers: { name: string; value: string }[]
                webhooks: {
                  primary_url: string | null
                  secondary_url: string | null
                  on_sync_completion_always: boolean
                  on_auth_creation: boolean
                  on_auth_refresh_error: boolean
                  on_sync_error: boolean
                  on_async_action_completion: boolean
                  on_connection_deletion: boolean
                  signing_key: string
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                name: string
                is_production?: boolean
                callback_url?: string
                hmac_key?: string
                hmac_enabled?: boolean
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string
                  secondary_url?: string
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                  signing_key?: string
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: {
                name: string
                is_production?: boolean
                callback_url?: string
                hmac_key?: string
                hmac_enabled?: boolean
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string
                  secondary_url?: string
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                  signing_key?: string
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: {
                name: string
                is_production?: boolean
                callback_url?: string
                hmac_key?: string
                hmac_enabled?: boolean
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string
                  secondary_url?: string
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                  signing_key?: string
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              json: {
                name: string
                is_production?: boolean
                callback_url?: string
                hmac_key?: string
                hmac_enabled?: boolean
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string
                  secondary_url?: string
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                  signing_key?: string
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: {
              json: {
                name: string
                is_production?: boolean
                callback_url?: string
                hmac_key?: string
                hmac_enabled?: boolean
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string
                  secondary_url?: string
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                  signing_key?: string
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/environments/:environmentUuid': {
      $get:
        | {
            input: { param: { environmentUuid: string } } & { query: { with_secrets?: string } }
            output: {
              data: {
                id: number
                uuid: string
                name: string
                is_production: boolean
                callback_url: string
                slack_notifications: boolean
                otlp_endpoint: string | null
                otlp_headers?: { name: string; value: string }[]
                webhooks: {
                  primary_url: string | null
                  secondary_url: string | null
                  on_sync_completion_always: boolean
                  on_auth_creation: boolean
                  on_auth_refresh_error: boolean
                  on_sync_error: boolean
                  on_async_action_completion: boolean
                  on_connection_deletion: boolean
                  signing_key?: string
                }
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { environmentUuid: string } } & { query: { with_secrets?: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { environmentUuid: string } } & { query: { with_secrets?: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { environmentUuid: string } } & { query: { with_secrets?: string } }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { environmentUuid: string } } & { query: { with_secrets?: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { environmentUuid: string } } & { query: { with_secrets?: string } }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { environmentUuid: string } } & {
              json: {
                name?: string
                is_production?: boolean
                callback_url?: string
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string | null
                  secondary_url?: string | null
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                }
              }
            }
            output: { success: true }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: {
                name?: string
                is_production?: boolean
                callback_url?: string
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string | null
                  secondary_url?: string | null
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: {
                name?: string
                is_production?: boolean
                callback_url?: string
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string | null
                  secondary_url?: string | null
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: {
                name?: string
                is_production?: boolean
                callback_url?: string
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string | null
                  secondary_url?: string | null
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: {
                name?: string
                is_production?: boolean
                callback_url?: string
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string | null
                  secondary_url?: string | null
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: {
                name?: string
                is_production?: boolean
                callback_url?: string
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string | null
                  secondary_url?: string | null
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: {
                name?: string
                is_production?: boolean
                callback_url?: string
                slack_notifications?: boolean
                otlp_endpoint?: string
                otlp_headers?: { name: string; value: string }[]
                webhooks?: {
                  primary_url?: string | null
                  secondary_url?: string | null
                  on_sync_completion_always?: boolean
                  on_auth_creation?: boolean
                  on_auth_refresh_error?: boolean
                  on_sync_error?: boolean
                  on_async_action_completion?: boolean
                  on_connection_deletion?: boolean
                }
              }
            }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { environmentUuid: string } }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { param: { environmentUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { environmentUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { environmentUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { environmentUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/environments/:environmentUuid/api-keys': {
      $get:
        | {
            input: { param: { environmentUuid: string } } & { query: { display_name?: string } }
            output: {
              data: {
                id: number
                uuid: string
                display_name: string
                scopes: string[]
                last_used_at: string | null
                created_at: string
              }[]
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { environmentUuid: string } } & { query: { display_name?: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { environmentUuid: string } } & { query: { display_name?: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { environmentUuid: string } } & { query: { display_name?: string } }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { environmentUuid: string } } & { query: { display_name?: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { environmentUuid: string } } & { query: { display_name?: string } }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { environmentUuid: string } } & {
              json: { display_name: string; scopes?: string[] }
            }
            output: {
              data: {
                id: number
                uuid: string
                display_name: string
                scopes: string[]
                secret: string
                created_at: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: { display_name: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: { display_name: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: { display_name: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: { display_name: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: { display_name: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { environmentUuid: string } } & {
              json: { display_name: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/environments/:environmentUuid/api-keys/:keyUuid': {
      $get:
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: {
              data: {
                id: number
                uuid: string
                display_name: string
                scopes: string[]
                secret: string
                last_used_at: string | null
                created_at: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { environmentUuid: string; keyUuid: string } } & {
              json: { display_name?: string; scopes?: string[] }
            }
            output: {
              data: {
                id: number
                uuid: string
                display_name: string
                scopes: string[]
                last_used_at: string | null
                created_at: string
              }
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } } & {
              json: { display_name?: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } } & {
              json: { display_name?: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } } & {
              json: { display_name?: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } } & {
              json: { display_name?: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } } & {
              json: { display_name?: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } } & {
              json: { display_name?: string; scopes?: string[] }
            }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: { success: boolean }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { environmentUuid: string; keyUuid: string } }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/environment-variables': {
      $get: {
        input: {}
        output: { name?: string; value?: string }[]
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/environment/webhook-signing-key/rotate': {
      $post:
        | {
            input: { json: { webhook_signing_key?: string } }
            output: { data: { webhook_signing_key: string } }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: { webhook_signing_key?: string } }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { webhook_signing_key?: string } }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: { webhook_signing_key?: string } }
            output: StdError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: { webhook_signing_key?: string } }
            output: StdError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: { webhook_signing_key?: string } }
            output: StdError
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: { webhook_signing_key?: string } }
            output: StdError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/proxy/:anyPath': {
      $get:
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Retry-On'?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Retry-On'?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: StdError | any
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Retry-On'?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: StdError | any
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Retry-On'?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: StdError | any
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Retry-On'?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: StdError | any
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Retry-On'?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: StdError | any
            outputFormat: 'json'
            status: 500
          }
      $post:
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 500
          }
      $put:
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 500
          }
      $patch:
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { anyPath: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            } & { json: { $ANY_BODY_PARAMS?: string } }
            output: StdError | any
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: StdError | any
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: StdError | any
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: StdError | any
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: StdError | any
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { param: { anyPath: string } } & { query: { $ANY_QUERY_PARAMS: string } } & {
              header: {
                'Connection-Id': string
                'Provider-Config-Key': string
                Retries?: string
                'Base-Url-Override'?: string
                Decompress?: string
                'nango-proxy-$ANY_HEADER'?: string
              }
            }
            output: StdError | any
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/connect/sessions': {
      $post:
        | {
            input: { json: ConnectSessionInput }
            output: { data: ConnectSession }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ConnectSessionInput }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ConnectSessionInput }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/connect/sessions/reconnect': {
      $post:
        | {
            input: { json: ConnectSessionReconnectInput }
            output: { data: ConnectSession }
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: ConnectSessionReconnectInput }
            output: StdError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: ConnectSessionReconnectInput }
            output: StdError
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/connect/session': {
      $get:
        | { input: {}; output: { data: ConnectSession }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 400 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 404 }
      $delete:
        | { input: {}; output: {}; outputFormat: string; status: 204 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 400 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: StdError; outputFormat: 'json'; status: 404 }
    }
  },
  '/'
>
export default routes
