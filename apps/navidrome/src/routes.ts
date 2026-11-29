import { createRoute, z } from '@hono/zod-openapi'

const PasswordLoginMethodSchema = z
  .looseObject({})
  .openapi({ description: 'Username and password login (`POST /auth/login`). No settings yet.' })
  .openapi('PasswordLoginMethod')

const LoginMethodsSchema = z
  .object({ password: PasswordLoginMethodSchema.exactOptional() })
  .openapi({
    description:
      'Login methods this server accepts, keyed by method. A missing key means the method is not offered.\nKeys are optional on purpose: discovery is read by clients of any version against servers of any\nversion, so new methods are added as new optional keys. Clients ignore keys they do not know.\n',
    required: [],
  })
  .openapi('LoginMethods')

const ServerInfoSchema = z
  .object({
    name: z.string().openapi({ description: 'Human-readable server product name.' }),
    serverVersion: z.string().openapi({ description: 'Version of the running server build.' }),
    specVersion: z
      .string()
      .openapi({ description: 'Version of the OpenAPI document this server implements.' }),
    setupRequired: z
      .boolean()
      .openapi({ description: 'True until the first admin user has been created.' }),
    loginMethods: LoginMethodsSchema,
  })
  .openapi({
    description: 'Public server description. Everything an add-server screen needs before login.',
    required: ['name', 'serverVersion', 'specVersion', 'setupRequired', 'loginMethods'],
  })
  .openapi('ServerInfo')

const ValidationErrorSchema = z
  .object({
    field: z
      .string()
      .openapi({
        description:
          'Name of the offending query parameter, path parameter, or body field (dotted for nested).',
      }),
    message: z.string().openapi({ description: 'Why the value was rejected.' }),
  })
  .openapi({ description: 'One field-level validation failure.', required: ['field', 'message'] })
  .openapi('ValidationError')

const ProblemSchema = z
  .object({
    type: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'URI reference identifying the problem type. Omitted while the problem carries no semantics\nbeyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their\nown semantics get their own URI; switch on `code` instead.\n',
      }),
    title: z
      .string()
      .openapi({
        description:
          'Short human-readable summary, the same for all occurrences of this problem type.',
      }),
    status: z.int().openapi({ description: 'HTTP status code of this response.' }),
    detail: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.',
      }),
    code: z
      .enum([
        'validation',
        'unauthorized',
        'forbidden',
        'insufficient_scope',
        'not_found',
        'method_not_allowed',
        'setup_complete',
        'password_managed_externally',
        'payload_too_large',
        'rate_limited',
        'unavailable',
        'internal',
      ])
      .openapi({
        description:
          'Machine-readable error code, and the value clients switch on. New codes may be added.',
      }),
    referenceId: z
      .string()
      .exactOptional()
      .openapi({
        description:
          "Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.",
      }),
    errors: z
      .array(ValidationErrorSchema)
      .exactOptional()
      .openapi({ description: 'Per-field failures. Present only when `code` is `validation`.' }),
  })
  .openapi({
    description: 'RFC 9457 problem details, returned for every 4xx and 5xx response.',
    required: ['title', 'status', 'code'],
  })
  .openapi('Problem')

const CoreCapabilitySchema = z
  .object({
    version: z.int().openapi({ description: 'Module version. Bumped only on semantic change.' }),
  })
  .openapi({ description: 'The mandatory core module.', required: ['version'] })
  .openapi('CoreCapability')

const PasswordCapabilitySchema = z
  .object({
    version: z.int().openapi({ description: 'Module version. Bumped only on semantic change.' }),
  })
  .openapi({
    description: 'The password login module (login, first-admin setup, password change).',
    required: ['version'],
  })
  .openapi('PasswordCapability')

const GrantsCapabilitySchema = z
  .object({
    version: z.int().openapi({ description: 'Module version. Bumped only on semantic change.' }),
  })
  .openapi({
    description:
      "The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.",
    required: ['version'],
  })
  .openapi('GrantsCapability')

const CapabilitiesSchema = z
  .object({
    core: CoreCapabilitySchema.exactOptional(),
    password: PasswordCapabilitySchema.exactOptional(),
    grants: GrantsCapabilitySchema.exactOptional(),
  })
  .openapi({
    description:
      'Capability modules this server implements, keyed by module. Keys are optional; a missing key means the\nmodule is not implemented. New modules are added as new optional keys. These are server facts, not what\nthe calling grant may use.\n',
    required: [],
  })
  .openapi('Capabilities')

const ScopeSchema = z
  .enum(['all', 'read', 'password', 'grants'])
  .openapi({
    description:
      'A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on\ngrants and means every scope the user is entitled to, now and in future releases. New scopes may be added.\n',
  })
  .openapi('Scope')

const GrantSchema = z
  .object({
    id: z.string().openapi({ description: 'Grant id.' }),
    name: z.string().openapi({ description: 'Label shown to the user.' }),
    client: z.string().openapi({ description: 'Name of the client app that holds the grant.' }),
    clientVersion: z
      .string()
      .nullable()
      .openapi({ description: 'Version of the client app, when it sent one.' }),
    scopes: z.array(ScopeSchema).openapi({ description: 'Scopes this grant carries.' }),
    provider: z
      .string()
      .openapi({
        description:
          'How the grant was created, for example `password` or `setup`. Free-form; new values may appear.',
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .openapi({ description: 'When the grant was created.' }),
    lastUsedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .openapi({
        description: 'When the grant was last used, at a coarse granularity. Null until first use.',
      }),
    lastUsedIp: z
      .string()
      .nullable()
      .openapi({ description: 'Client IP of the last use. Null until first use.' }),
    current: z.boolean().openapi({ description: 'True for the grant that made this request.' }),
  })
  .openapi({
    description: 'A long-lived grant held by one client of one user.',
    required: [
      'id',
      'name',
      'client',
      'clientVersion',
      'scopes',
      'provider',
      'createdAt',
      'lastUsedAt',
      'lastUsedIp',
      'current',
    ],
  })
  .openapi('Grant')

const GrantListSchema = z
  .object({
    items: z
      .array(GrantSchema)
      .openapi({
        description: 'Grants on this page, by last use, most recent first; never-used grants last.',
      }),
    total: z.int().openapi({ description: 'Total number of grants.' }),
    offset: z.int().openapi({ description: 'Zero-based index of the first returned item.' }),
    limit: z.int().openapi({ description: 'Maximum number of items in this page.' }),
  })
  .openapi({
    description: "A page of the caller's grants.",
    required: ['items', 'total', 'offset', 'limit'],
  })
  .openapi('GrantList')

const LogoutResponseSchema = z
  .object({
    logoutUrl: z
      .string()
      .nullable()
      .openapi({
        description:
          'Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.',
      }),
  })
  .openapi({ description: 'Result of a logout.', required: ['logoutUrl'] })
  .openapi('LogoutResponse')

const ScopeRequestSchema = z
  .string()
  .regex(/^[a-z][a-z-]*(:write)?$/)
  .max(64)
  .openapi({
    description:
      'A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.',
  })
  .openapi('ScopeRequest')

const CredentialsRequestSchema = z
  .object({
    username: z.string().min(1).max(255).openapi({ description: 'Login name.' }),
    password: z.string().min(1).max(1024).openapi({ description: 'Password.' }),
    client: z.string().min(1).max(64).openapi({ description: 'Name of the client app.' }),
    clientVersion: z
      .string()
      .max(32)
      .exactOptional()
      .openapi({ description: 'Version of the client app.' }),
    name: z
      .string()
      .min(1)
      .max(64)
      .exactOptional()
      .openapi({ description: 'Label for this grant. Defaults to `client`.' }),
    scopes: z
      .array(ScopeRequestSchema)
      .max(32)
      .exactOptional()
      .openapi({ description: 'Scopes the grant may hold. Omit for `all`.' }),
  })
  .openapi({
    description: 'Username, password and client description for a login or first-admin setup.',
    required: ['username', 'password', 'client'],
  })
  .openapi('CredentialsRequest')

const AuthUserSchema = z
  .object({
    id: z.string().openapi({ description: 'User id.' }),
    userName: z.string().openapi({ description: 'Login name.' }),
    name: z.string().openapi({ description: 'Display name.' }),
    isAdmin: z.boolean().openapi({ description: 'Whether the user is an administrator.' }),
    passwordChangeable: z
      .boolean()
      .openapi({
        description:
          'Whether `POST /auth/password` can change this user\'s password. Clients hide "change password" when false.',
      }),
  })
  .openapi({
    description: 'The user a grant belongs to.',
    required: ['id', 'userName', 'name', 'isAdmin', 'passwordChangeable'],
  })
  .openapi('AuthUser')

const GrantCreatedSchema = z
  .object({
    secret: z
      .string()
      .max(512)
      .openapi({
        description: 'Opaque grant secret. Send it as `Authorization: Bearer <secret>`.',
      }),
    grant: GrantSchema.openapi({ description: 'The new grant.' }),
    user: AuthUserSchema.openapi({ description: 'The user the grant belongs to.' }),
  })
  .openapi({
    description:
      'Returned by every login method. The secret is shown only here; store it and never parse it.',
    required: ['secret', 'grant', 'user'],
  })
  .openapi('GrantCreated')

const PasswordChangeRequestSchema = z
  .object({
    currentPassword: z.string().min(1).max(1024).openapi({ description: 'The current password.' }),
    newPassword: z.string().min(1).max(1024).openapi({ description: 'The new password.' }),
    revokeOtherGrants: z
      .boolean()
      .default(true)
      .exactOptional()
      .openapi({
        description:
          'Revoke every other grant of the user. The calling grant always survives. Default true.',
      }),
  })
  .openapi({
    description: "Change the caller's own password.",
    required: ['currentPassword', 'newPassword'],
  })
  .openapi('PasswordChangeRequest')

const InternalErrorResponse = {
  description: 'Unexpected server failure. Details are in the server log.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

const WWWAuthenticateHeaderSchema = z
  .string()
  .exactOptional()
  .openapi({
    description:
      'RFC 6750 Bearer challenge, for example `Bearer error="insufficient_scope", scope="read"`.',
    param: { required: false },
  })

const UnauthorizedResponse = {
  description: 'Missing, invalid, or expired credentials.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
  headers: z.object({ 'WWW-Authenticate': WWWAuthenticateHeaderSchema }),
}

const ETagHeaderSchema = z
  .string()
  .exactOptional()
  .openapi({
    description: 'Entity tag for `If-None-Match` revalidation.',
    param: { required: false },
  })

const NotModifiedResponse = {
  description: 'Not modified.',
  headers: z.object({ ETag: ETagHeaderSchema }),
}

const BadRequestResponse = {
  description: 'The request is malformed or fails validation.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

const ForbiddenResponse = {
  description: 'The caller is authenticated but not allowed to do this.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
  headers: z.object({ 'WWW-Authenticate': WWWAuthenticateHeaderSchema }),
}

const NotFoundResponse = {
  description: 'No such resource or endpoint.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

const PayloadTooLargeResponse = {
  description: 'The request body is too large (`payload_too_large`).',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

const TooManyRequestsResponse = {
  description: 'Rate limited (`rate_limited`). Retry after the `Retry-After` seconds.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
  headers: z.object({
    'Retry-After': z
      .int()
      .exactOptional()
      .openapi({ description: 'Seconds to wait before retrying.', param: { required: false } }),
  }),
}

const ConflictResponse = {
  description:
    "The request conflicts with the server's state, for example `setup_complete` or `password_managed_externally`.",
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

const OffsetParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int().min(0),
  )
  .default(0)
  .exactOptional()
  .openapi({
    param: {
      name: 'offset',
      in: 'query',
      description: 'Zero-based index of the first item to return.',
      required: false,
      schema: { type: 'integer', minimum: 0, default: 0 },
    },
  })

const LimitParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' &&
      /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
      (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
        ? Number(val)
        : val,
    z.int().min(1).max(2000),
  )
  .default(100)
  .exactOptional()
  .openapi({
    param: {
      name: 'limit',
      in: 'query',
      description: 'Maximum number of items to return.',
      required: false,
      schema: { type: 'integer', minimum: 1, maximum: 2000, default: 100 },
    },
  })

const CacheControlNoStoreHeaderSchema = z
  .literal('no-store')
  .exactOptional()
  .openapi({
    description: 'Always `no-store`, because the response carries a secret.',
    param: { required: false },
  })

const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    "Grant secret from a login method (`POST /auth/login`, `POST /auth/setup`). Opaque. The required scope is in each operation's `x-scope`.",
}

export const getServerRoute = createRoute({
  method: 'get',
  path: '/server',
  tags: ['server'],
  summary: 'Describe the server',
  description:
    'Returns the public server description. No authentication required.\nCapability modules are listed by `GET /capabilities`.\n',
  operationId: 'getServerInfo',
  responses: {
    200: {
      description: 'Server description.',
      content: { 'application/json': { schema: ServerInfoSchema } },
    },
    500: InternalErrorResponse,
  },
  security: [],
})

export const getCapabilitiesRoute = createRoute({
  method: 'get',
  path: '/capabilities',
  tags: ['server'],
  summary: 'List implemented capability modules',
  description:
    'The capability modules this server implements. Any valid grant may read it, whatever its scopes.',
  operationId: 'getCapabilities',
  responses: {
    200: {
      description: 'Implemented modules.',
      content: { 'application/json': { schema: CapabilitiesSchema } },
    },
    401: UnauthorizedResponse,
    500: InternalErrorResponse,
  },
  security: [{ bearerAuth: [] }],
})

export const getOpenapiJsonRoute = createRoute({
  method: 'get',
  path: '/openapi.json',
  tags: ['server'],
  summary: 'Get the OpenAPI document (JSON)',
  description:
    'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
  operationId: 'getOpenAPISpecJSON',
  responses: {
    200: {
      description: 'The OpenAPI document.',
      content: {
        'application/json': {
          schema: z.looseObject({}).openapi({ description: 'OpenAPI 3.0 document.' }),
        },
      },
      headers: z.object({ ETag: ETagHeaderSchema }),
    },
    304: NotModifiedResponse,
  },
  security: [],
})

export const getAuthGrantsRoute = createRoute({
  method: 'get',
  path: '/auth/grants',
  tags: ['auth'],
  summary: 'List my grants',
  description:
    "The caller's grants, most recently used first. Grants idle long enough to have expired are not listed.",
  operationId: 'listGrants',
  request: { query: z.object({ offset: OffsetParamsSchema, limit: LimitParamsSchema }) },
  responses: {
    200: {
      description: 'A page of grants.',
      content: { 'application/json': { schema: GrantListSchema } },
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    500: InternalErrorResponse,
  },
  security: [{ bearerAuth: [] }],
})

export const getOpenapiYamlRoute = createRoute({
  method: 'get',
  path: '/openapi.yaml',
  tags: ['server'],
  summary: 'Get the OpenAPI document (YAML)',
  description:
    'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
  operationId: 'getOpenAPISpecYAML',
  responses: {
    200: {
      description: 'The OpenAPI document.',
      content: {
        'application/yaml': {
          schema: z.looseObject({}).openapi({ description: 'OpenAPI 3.0 document.' }),
        },
      },
      headers: z.object({ ETag: ETagHeaderSchema }),
    },
    304: NotModifiedResponse,
  },
  security: [],
})

export const deleteAuthGrantsIdRoute = createRoute({
  method: 'delete',
  path: '/auth/grants/{id}',
  tags: ['auth'],
  summary: 'Revoke one of my grants',
  description:
    "Revokes the grant; requests with its secret fail from then on. Another user's grant id answers 404.",
  operationId: 'revokeGrant',
  request: {
    params: z.object({
      id: z
        .string()
        .max(64)
        .openapi({
          param: {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Grant id.',
            schema: { type: 'string', maxLength: 64 },
          },
        }),
    }),
  },
  responses: {
    204: { description: 'Revoked.' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    404: NotFoundResponse,
    500: InternalErrorResponse,
  },
  security: [{ bearerAuth: [] }],
})

export const postAuthLogoutRoute = createRoute({
  method: 'post',
  path: '/auth/logout',
  tags: ['auth'],
  summary: 'Log out',
  description:
    'Revokes the grant that made this request. Needs no scope, so any grant can end itself.',
  operationId: 'logout',
  responses: {
    200: {
      description: 'Logged out.',
      content: { 'application/json': { schema: LogoutResponseSchema } },
    },
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    500: InternalErrorResponse,
  },
  security: [{ bearerAuth: [] }],
})

export const postAuthLoginRoute = createRoute({
  method: 'post',
  path: '/auth/login',
  tags: ['auth'],
  summary: 'Log in with a password',
  description:
    'Checks the username and password and returns a new grant. Unknown user and wrong password fail the same way.',
  operationId: 'login',
  request: {
    body: {
      description: 'The credentials and a description of the client.',
      content: { 'application/json': { schema: CredentialsRequestSchema } },
      required: true,
    },
  },
  responses: {
    200: {
      description: 'The new grant.',
      content: { 'application/json': { schema: GrantCreatedSchema } },
      headers: z.object({ 'Cache-Control': CacheControlNoStoreHeaderSchema }),
    },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    413: PayloadTooLargeResponse,
    429: TooManyRequestsResponse,
    500: InternalErrorResponse,
  },
  security: [],
})

export const postAuthSetupRoute = createRoute({
  method: 'post',
  path: '/auth/setup',
  tags: ['auth'],
  summary: 'Create the first admin',
  description:
    'Creates the first administrator while `setupRequired` is true and returns a grant for it. Answers 409 `setup_complete` once any user exists. A server with no setup step always answers 409.',
  operationId: 'setupFirstAdmin',
  request: {
    body: {
      description: 'The credentials and a description of the client.',
      content: { 'application/json': { schema: CredentialsRequestSchema } },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'The admin was created.',
      content: { 'application/json': { schema: GrantCreatedSchema } },
      headers: z.object({ 'Cache-Control': CacheControlNoStoreHeaderSchema }),
    },
    400: BadRequestResponse,
    409: ConflictResponse,
    413: PayloadTooLargeResponse,
    429: TooManyRequestsResponse,
    500: InternalErrorResponse,
  },
  security: [],
})

export const postAuthPasswordRoute = createRoute({
  method: 'post',
  path: '/auth/password',
  tags: ['auth'],
  summary: 'Change my password',
  description:
    "Changes the caller's password. By default every other grant of the user is revoked; the calling grant survives. On Navidrome the change also ends the user's sessions on its other APIs, regardless of `revokeOtherGrants`, which only covers API v1 grants. Answers 409 `password_managed_externally` when the password is not stored by this server.",
  operationId: 'changePassword',
  request: {
    body: {
      description: 'The current and the new password.',
      content: { 'application/json': { schema: PasswordChangeRequestSchema } },
      required: true,
    },
  },
  responses: {
    204: { description: 'Password changed.' },
    400: BadRequestResponse,
    401: UnauthorizedResponse,
    403: ForbiddenResponse,
    409: ConflictResponse,
    413: PayloadTooLargeResponse,
    429: TooManyRequestsResponse,
    500: InternalErrorResponse,
  },
  security: [{ bearerAuth: [] }],
})
