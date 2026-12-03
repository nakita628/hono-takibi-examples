import { createRoute, z } from '@hono/zod-openapi'

const UUIDSchema = z.string().openapi('UUID')

const UpstreamSchema = z
  .object({
    preserve_host: z
      .boolean()
      .exactOptional()
      .openapi({
        description:
          "PreserveHost, if false (the default), tells ORY Oathkeeper to set the upstream request's Host header to the\nhostname of the API's upstream's URL. Setting this flag to true instructs ORY Oathkeeper not to do so.",
      }),
    strip_path: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'StripPath if set, replaces the provided path prefix when forwarding the requested URL to the upstream URL.',
      }),
    url: z
      .string()
      .exactOptional()
      .openapi({ description: 'URL is the URL the request will be proxied to.' }),
  })
  .openapi({ required: [] })
  .openapi('Upstream')

const GenericErrorSchema = z
  .object({
    code: z
      .preprocess(
        (val) =>
          typeof val === 'number' && Number.isSafeInteger(val)
            ? BigInt(val)
            : typeof val === 'string' && /^-?\d+$/.test(val)
              ? BigInt(val)
              : val,
        z.int64(),
      )
      .exactOptional()
      .openapi({ type: 'integer', format: 'int64' }),
    details: z.array(z.record(z.string(), z.any())).exactOptional(),
    message: z.string().exactOptional(),
    reason: z.string().exactOptional(),
    request: z.string().exactOptional(),
    status: z.string().exactOptional(),
  })
  .openapi({ description: 'The standard error format', required: [] })
  .openapi('GenericError')

const HealthNotReadyStatusSchema = z
  .object({
    errors: z
      .record(z.string(), z.string())
      .exactOptional()
      .openapi({
        description: 'Errors contains a list of errors that caused the not ready status.',
      }),
  })
  .openapi({ title: 'The not ready status of the service.', required: [] })
  .openapi('HealthNotReadyStatus')

const HealthStatusSchema = z
  .object({
    status: z.string().exactOptional().openapi({ description: 'Status always contains "ok".' }),
  })
  .openapi({ title: 'The health status of the service.', required: [] })
  .openapi('HealthStatus')

const JsonWebKeySchema = z
  .object({
    alg: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
      }),
    crv: z.string().exactOptional(),
    d: z.string().exactOptional(),
    dp: z.string().exactOptional(),
    dq: z.string().exactOptional(),
    e: z.string().exactOptional(),
    k: z.string().exactOptional(),
    kid: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
      }),
    kty: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
      }),
    n: z.string().exactOptional(),
    p: z.string().exactOptional(),
    q: z.string().exactOptional(),
    qi: z.string().exactOptional(),
    use: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
      }),
    x: z.string().exactOptional(),
    x5c: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description:
          'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
      }),
    y: z.string().exactOptional(),
  })
  .openapi({ required: [] })
  .openapi('JsonWebKey')

const JsonWebKeySetSchema = z
  .object({
    keys: z
      .array(JsonWebKeySchema)
      .exactOptional()
      .openapi({
        description:
          'The value of the "keys" parameter is an array of JWK values.  By\ndefault, the order of the JWK values within the array does not imply\nan order of preference among them, although applications of JWK Sets\ncan choose to assign a meaning to the order for their purposes, if\ndesired.',
      }),
  })
  .openapi({ required: [] })
  .openapi('JsonWebKeySet')

const RuleHandlerSchema = z
  .object({
    config: z
      .any()
      .exactOptional()
      .openapi({
        description:
          "Config contains the configuration for the handler. Please read the user\nguide for a complete list of each handler's available settings.",
      }),
    handler: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'Handler identifies the implementation which will be used to handle this specific request. Please read the user\nguide for a complete list of available handlers.',
      }),
  })
  .openapi({ required: [] })
  .openapi('RuleHandler')

const RuleMatchSchema = z
  .object({
    methods: z
      .array(z.string())
      .exactOptional()
      .openapi({
        description:
          'An array of HTTP methods (e.g. GET, POST, PUT, DELETE, ...). When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the HTTP method of the incoming\nrequest with the HTTP methods of each rules. If a match is found, the rule is considered a partial match.\nIf the matchesUrl field is satisfied as well, the rule is considered a full match.',
      }),
    url: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'This field represents the URL pattern this rule matches. When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the full request URL\n(e.g. https://mydomain.com/api/resource) without query parameters of the incoming\nrequest with this field. If a match is found, the rule is considered a partial match.\nIf the matchesMethods field is satisfied as well, the rule is considered a full match.\n\nYou can use regular expressions in this field to match more than one url. Regular expressions are encapsulated in\nbrackets < and >. The following example matches all paths of the domain `mydomain.com`: `https://mydomain.com/<.*>`.',
      }),
  })
  .openapi({ required: [] })
  .openapi('RuleMatch')

const RuleSchema = z
  .object({
    authenticators: z
      .array(RuleHandlerSchema)
      .exactOptional()
      .openapi({
        description:
          'Authenticators is a list of authentication handlers that will try and authenticate the provided credentials.\nAuthenticators are checked iteratively from index 0 to n and if the first authenticator to return a positive\nresult will be the one used.\n\nIf you want the rule to first check a specific authenticator  before "falling back" to others, have that authenticator\nas the first item in the array.',
      }),
    authorizer: RuleHandlerSchema.exactOptional(),
    description: z
      .string()
      .exactOptional()
      .openapi({ description: 'Description is a human readable description of this rule.' }),
    id: z
      .string()
      .exactOptional()
      .openapi({
        description:
          'ID is the unique id of the rule. It can be at most 190 characters long, but the layout of the ID is up to you.\nYou will need this ID later on to update or delete the rule.',
      }),
    match: RuleMatchSchema.exactOptional(),
    mutators: z
      .array(RuleHandlerSchema)
      .exactOptional()
      .openapi({
        description:
          'Mutators is a list of mutation handlers that transform the HTTP request. A common use case is generating a new set\nof credentials (e.g. JWT) which then will be forwarded to the upstream server.\n\nMutations are performed iteratively from index 0 to n and should all succeed in order for the HTTP request to be forwarded.',
      }),
    upstream: UpstreamSchema.exactOptional(),
  })
  .openapi({
    title: 'swaggerRule is a single rule that will get checked on every HTTP request.',
    required: [],
  })
  .openapi('Rule')

const UnexpectedErrorSchema = z.string().openapi('UnexpectedError')

const VersionSchema = z
  .object({
    version: z
      .string()
      .exactOptional()
      .openapi({ description: "Version is the service's version." }),
  })
  .openapi({ required: [] })
  .openapi('Version')

const EmptyResponseResponse = { description: 'An empty response' }

const RuleResponse = {
  description: 'A rule',
  content: { 'application/json': { schema: RuleSchema } },
}

const RulesResponse = {
  description: 'A list of rules',
  content: { 'application/json': { schema: z.array(RuleSchema) } },
}

export const getWellKnownJwksJsonRoute = createRoute({
  method: 'get',
  path: '/.well-known/jwks.json',
  tags: ['api'],
  summary: 'Lists Cryptographic Keys',
  description:
    'This endpoint returns cryptographic keys that are required to, for example, verify signatures of ID Tokens.',
  operationId: 'getWellKnownJSONWebKeys',
  responses: {
    200: {
      description: 'jsonWebKeySet',
      content: { 'application/json': { schema: JsonWebKeySetSchema } },
    },
    500: {
      description: 'genericError',
      content: { 'application/json': { schema: GenericErrorSchema } },
    },
  },
})

export const getDecisionsRoute = createRoute({
  method: 'get',
  path: '/decisions',
  tags: ['api'],
  summary: 'Access Control Decision API',
  description:
    "> This endpoint works with all HTTP Methods (GET, POST, PUT, ...) and matches every path prefixed with /decisions.\n\nThis endpoint mirrors the proxy capability of ORY Oathkeeper's proxy functionality but instead of forwarding the\nrequest to the upstream server, returns 200 (request should be allowed), 401 (unauthorized), or 403 (forbidden)\nstatus codes. This endpoint can be used to integrate with other API Proxies like Ambassador, Kong, Envoy, and many more.",
  operationId: 'decisions',
  responses: {
    200: EmptyResponseResponse,
    401: {
      description: 'genericError',
      content: { 'application/json': { schema: GenericErrorSchema } },
    },
    403: {
      description: 'genericError',
      content: { 'application/json': { schema: GenericErrorSchema } },
    },
    404: {
      description: 'genericError',
      content: { 'application/json': { schema: GenericErrorSchema } },
    },
    500: {
      description: 'genericError',
      content: { 'application/json': { schema: GenericErrorSchema } },
    },
  },
})

export const getHealthAliveRoute = createRoute({
  method: 'get',
  path: '/health/alive',
  tags: ['metadata'],
  summary: 'Check HTTP Server Status',
  description:
    'This endpoint returns a HTTP 200 status code when Ory Oathkeeper is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
  operationId: 'isAlive',
  responses: {
    200: {
      description: 'Ory Oathkeeper is ready to accept connections.',
      content: {
        'application/json': {
          schema: z
            .object({ status: z.string().openapi({ description: 'Always "ok".' }) })
            .openapi({ required: ['status'] }),
        },
      },
    },
    default: { description: 'Unexpected error', content: { 'text/plain': { schema: z.string() } } },
  },
})

export const getHealthReadyRoute = createRoute({
  method: 'get',
  path: '/health/ready',
  tags: ['metadata'],
  summary: 'Check HTTP Server and Database Status',
  description:
    'This endpoint returns a HTTP 200 status code when Ory Oathkeeper is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Oathkeeper, the health status will never\nrefer to the cluster state, only to a single instance.',
  operationId: 'isReady',
  responses: {
    200: {
      description: 'Ory Oathkeeper is ready to accept requests.',
      content: {
        'application/json': {
          schema: z
            .object({ status: z.string().openapi({ description: 'Always "ok".' }) })
            .openapi({ required: ['status'] }),
        },
      },
    },
    503: {
      description: 'Ory Kratos is not yet ready to accept requests.',
      content: {
        'application/json': {
          schema: z
            .object({
              errors: z
                .record(z.string(), z.string())
                .openapi({
                  description: 'Errors contains a list of errors that caused the not ready status.',
                }),
            })
            .openapi({ required: ['errors'] }),
        },
      },
    },
    default: { description: 'Unexpected error', content: { 'text/plain': { schema: z.string() } } },
  },
})

export const getRulesRoute = createRoute({
  method: 'get',
  path: '/rules',
  tags: ['api'],
  summary: 'List All Rules',
  description:
    'This method returns an array of all rules that are stored in the backend. This is useful if you want to get a full\nview of what rules you have currently in place.',
  operationId: 'listRules',
  request: {
    query: z.object({
      limit: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            description: 'The maximum amount of rules returned.',
            in: 'query',
            name: 'limit',
            schema: { format: 'int64', type: 'integer' },
            required: false,
          },
        }),
      offset: z
        .preprocess((val) => {
          if (typeof val !== 'string' || !/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val))
            return val
          if (/^-?\d+$/.test(val)) return BigInt(val)
          const num = Number(val)
          return Number.isSafeInteger(num) ? BigInt(num) : val
        }, z.int64())
        .exactOptional()
        .openapi({
          param: {
            description: 'The offset from where to start looking.',
            in: 'query',
            name: 'offset',
            schema: { format: 'int64', type: 'integer' },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: RulesResponse,
    500: {
      description: 'genericError',
      content: { 'application/json': { schema: GenericErrorSchema } },
    },
  },
})

export const getRulesIdRoute = createRoute({
  method: 'get',
  path: '/rules/{id}',
  tags: ['api'],
  summary: 'Retrieve a Rule',
  description:
    'Use this method to retrieve a rule from the storage. If it does not exist you will receive a 404 error.',
  operationId: 'getRule',
  request: {
    params: z.object({
      id: z
        .string()
        .openapi({ param: { in: 'path', name: 'id', required: true, schema: { type: 'string' } } }),
    }),
  },
  responses: {
    200: RuleResponse,
    404: {
      description: 'genericError',
      content: { 'application/json': { schema: GenericErrorSchema } },
    },
    500: {
      description: 'genericError',
      content: { 'application/json': { schema: GenericErrorSchema } },
    },
  },
})

export const getVersionRoute = createRoute({
  method: 'get',
  path: '/version',
  tags: ['metadata'],
  summary: 'Return Running Software Version.',
  description:
    'This endpoint returns the version of Ory Oathkeeper.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the version will never\nrefer to the cluster state, only to a single instance.',
  operationId: 'getVersion',
  responses: {
    200: {
      description: 'Returns the Ory Oathkeeper version.',
      content: {
        'application/json': {
          schema: z
            .object({
              version: z.string().openapi({ description: 'The version of Ory Oathkeeper.' }),
            })
            .openapi({ required: ['version'] }),
        },
      },
    },
  },
})
