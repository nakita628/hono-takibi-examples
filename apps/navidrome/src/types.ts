type PasswordLoginMethod = { [key: string]: unknown }
type LoginMethods = { password?: PasswordLoginMethod | undefined }
type ServerInfo = {
  name: string
  serverVersion: string
  specVersion: string
  setupRequired: boolean
  loginMethods: LoginMethods
}
type ValidationError = { field: string; message: string }
type Problem = {
  type?: string | undefined
  title: string
  status: number
  detail?: string | undefined
  code:
    | 'validation'
    | 'unauthorized'
    | 'forbidden'
    | 'insufficient_scope'
    | 'not_found'
    | 'method_not_allowed'
    | 'setup_complete'
    | 'password_managed_externally'
    | 'payload_too_large'
    | 'rate_limited'
    | 'unavailable'
    | 'internal'
  referenceId?: string | undefined
  errors?: ValidationError[] | undefined
}
type CoreCapability = { version: number }
type PasswordCapability = { version: number }
type GrantsCapability = { version: number }
type Capabilities = {
  core?: CoreCapability | undefined
  password?: PasswordCapability | undefined
  grants?: GrantsCapability | undefined
}
type Scope = 'all' | 'read' | 'password' | 'grants'
type Grant = {
  id: string
  name: string
  client: string
  clientVersion: string | null
  scopes: Scope[]
  provider: string
  createdAt: string
  lastUsedAt: string | null
  lastUsedIp: string | null
  current: boolean
}
type GrantList = { items: Grant[]; total: number; offset: number; limit: number }
type LogoutResponse = { logoutUrl: string | null }
type ScopeRequestInput = string
type CredentialsRequestInput = {
  username: string
  password: string
  client: string
  clientVersion?: string
  name?: string
  scopes?: ScopeRequestInput[]
}
type AuthUser = {
  id: string
  userName: string
  name: string
  isAdmin: boolean
  passwordChangeable: boolean
}
type GrantCreated = { secret: string; grant: Grant; user: AuthUser }
type PasswordChangeRequestInput = {
  currentPassword: string
  newPassword: string
  revokeOtherGrants?: boolean
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/server': {
      $get:
        | { input: {}; output: ServerInfo; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Problem; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/capabilities': {
      $get:
        | { input: {}; output: Capabilities; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Problem; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Problem; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/openapi.json': {
      $get:
        | { input: {}; output: { [key: string]: unknown }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 304 }
    }
  } & {
    '/auth/grants': {
      $get:
        | {
            input: { query: { offset?: unknown; limit?: unknown } }
            output: GrantList
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown } }
            output: Problem
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown } }
            output: Problem
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown } }
            output: Problem
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { offset?: unknown; limit?: unknown } }
            output: Problem
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/openapi.yaml': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 304 }
    }
  } & {
    '/auth/grants/:id': {
      $delete:
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 204 }
        | { input: { param: { id: string } }; output: Problem; outputFormat: 'json'; status: 400 }
        | { input: { param: { id: string } }; output: Problem; outputFormat: 'json'; status: 401 }
        | { input: { param: { id: string } }; output: Problem; outputFormat: 'json'; status: 403 }
        | { input: { param: { id: string } }; output: Problem; outputFormat: 'json'; status: 404 }
        | { input: { param: { id: string } }; output: Problem; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/auth/logout': {
      $post:
        | { input: {}; output: LogoutResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Problem; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Problem; outputFormat: 'json'; status: 403 }
        | { input: {}; output: Problem; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/auth/login': {
      $post:
        | {
            input: { json: CredentialsRequestInput }
            output: GrantCreated
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: CredentialsRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CredentialsRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: CredentialsRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: CredentialsRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: CredentialsRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/auth/setup': {
      $post:
        | {
            input: { json: CredentialsRequestInput }
            output: GrantCreated
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { json: CredentialsRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CredentialsRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: CredentialsRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: CredentialsRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: CredentialsRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/auth/password': {
      $post:
        | {
            input: { json: PasswordChangeRequestInput }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { json: PasswordChangeRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: PasswordChangeRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: PasswordChangeRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { json: PasswordChangeRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 409
          }
        | {
            input: { json: PasswordChangeRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: PasswordChangeRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: PasswordChangeRequestInput }
            output: Problem
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
