import { createRoute, z } from '@hono/zod-openapi'

const SubscriptionSchema = z
  .object({
    id: z.string().openapi({ example: '/.well-known/mercure/subscriptions' }),
    type: z.string().openapi({ example: 'subscription' }),
    match: z.string().openapi({ example: 'https://example.com/:selector' }),
    match_type: z.string().openapi({ example: 'urlpattern' }),
    subscriber: z.string().openapi({ example: 'urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6' }),
    active: z.boolean(),
    payload: z.looseObject({}).exactOptional(),
    last_event_id: z
      .string()
      .exactOptional()
      .openapi({ example: 'urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb' }),
  })
  .openapi({ required: ['id', 'type', 'match', 'match_type', 'subscriber', 'active'] })
  .openapi('Subscription')

const SubscriptionsSchema = z
  .object({
    id: z.string().openapi({ example: '/.well-known/mercure/subscriptions' }),
    type: z.string().openapi({ example: 'subscriptions' }),
    last_event_id: z.string().openapi({ example: 'urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb' }),
    subscriptions: z.array(SubscriptionSchema),
  })
  .openapi({ required: ['id', 'type', 'last_event_id', 'subscriptions'] })
  .openapi('Subscriptions')

const ProtectedResourceMetadataSchema = z
  .object({
    resource: z.url().openapi({ example: 'https://example.com/.well-known/mercure' }),
    bearer_methods_supported: z
      .array(z.string())
      .exactOptional()
      .openapi({ example: ['header'] }),
    authorization_servers: z.array(z.string()).exactOptional(),
    authorization_details_types_supported: z
      .array(z.string())
      .exactOptional()
      .openapi({ example: ['https://mercure.rocks/authorization-detail'] }),
    mercure_cookie: z
      .string()
      .exactOptional()
      .openapi({ example: '__Secure-mercure_access_token' }),
    mercure_subscriptions: z.boolean().exactOptional(),
  })
  .openapi({ required: ['resource'] })
  .openapi('ProtectedResourceMetadata')

const _401Response = {
  description:
    'Missing or invalid access token. Carries a `WWW-Authenticate: Bearer` challenge (with `error="invalid_token"` when a token was presented but failed validation) and, per RFC 9728, a `resource_metadata` parameter pointing to the protected resource metadata document.',
}

const _403Response = {
  description:
    'The access token is valid but does not grant the requested action on the topic. Carries a `WWW-Authenticate: Bearer` challenge with `error="insufficient_scope"` (RFC 6750).',
}

const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'at+jwt',
  description:
    'RFC 9068 JWT access token (`typ: at+jwt`) carrying an `authorization_details` claim (RFC 9396) of `type: mercure`, whose entries grant the `publish` and/or `subscribe` actions on topic matchers. Preferred for server to server.',
}

const CookieSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'mercure_access_token',
  description:
    'Same access token carried in a cookie (a Mercure extension to RFC 6750). Preferred for web browsers; the cookie name may change depending on the configuration.',
}

export const getWellKnownMercureRoute = createRoute({
  method: 'get',
  path: '/.well-known/mercure',
  summary: 'Subscribe to updates',
  externalDocs: {
    description: 'Subscription specification',
    url: 'https://mercure.rocks/spec#subscription',
  },
  request: {
    query: z.object({
      match: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'match',
            in: 'query',
            description:
              'Exact topic matcher (the default matcher type). Repeatable. Case-sensitive. At least one matcher parameter is required.',
            schema: { type: 'array', items: { type: 'string' } },
            required: false,
          },
        }),
      match_urlpattern: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional()
        .openapi({
          param: {
            name: 'match_urlpattern',
            in: 'query',
            description: 'URL Pattern topic matcher (WHATWG URL Pattern). Repeatable.',
            schema: { type: 'array', items: { type: 'string' } },
            required: false,
          },
        }),
      last_event_id: z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'last_event_id',
            in: 'query',
            description: 'The last received event id, to retrieve missed events.',
            schema: { type: 'string' },
            required: false,
          },
        }),
    }),
    headers: z.object({
      'Last-Event-ID': z
        .string()
        .exactOptional()
        .openapi({
          param: {
            name: 'Last-Event-ID',
            in: 'header',
            description:
              'The last received event id, to retrieve missed events, takes precedence over the query parameter.',
            schema: { type: 'string' },
            required: false,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'Event stream opened.',
      headers: z.object({
        'Mercure-Last-Event-ID': z
          .string()
          .exactOptional()
          .openapi({
            description:
              'The id of the event preceding the first one sent, or the reserved value earliest when there is none. Set whenever the request carried a resumption cursor; compare it with the requested id to detect data loss.',
            param: { required: false },
          }),
      }),
    },
    400: { description: 'Missing or invalid topic matcher parameter.' },
    401: _401Response,
  },
})

export const postWellKnownMercureRoute = createRoute({
  method: 'post',
  path: '/.well-known/mercure',
  summary: 'Publish an update',
  externalDocs: {
    description: 'Publishing specification',
    url: 'https://mercure.rocks/spec#publication',
  },
  request: {
    body: {
      content: {
        'application/x-www-form-urlencoded': {
          schema: z
            .object({
              topic: z
                .string()
                .openapi({
                  description: 'The IRI of the updated topic. Exactly one topic field is allowed.',
                }),
              data: z
                .string()
                .openapi({ description: 'The content of the new version of this topic.' }),
              private: z
                .preprocess(
                  ((read) => (val: unknown) => {
                    const result = read.safeParse(val)
                    return result.success ? result.data : val
                  })(z.stringbool()),
                  z.boolean(),
                )
                .exactOptional()
                .openapi({
                  description:
                    'To mark an update as private. If not provided, this update will be public.',
                }),
              id: z
                .string()
                .exactOptional()
                .openapi({
                  description:
                    "The topic's revision identifier: it will be used as the SSE's `id` property.",
                }),
              type: z
                .string()
                .exactOptional()
                .openapi({ description: "The SSE's `event` property (a specific event type)." }),
              retry: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(val) &&
                    (!/^-?\d+$/.test(val) || Number.isSafeInteger(Number(val)))
                      ? Number(val)
                      : val,
                  z.int(),
                )
                .exactOptional()
                .openapi({ description: "The SSE's `retry` property (the reconnection time)." }),
            })
            .openapi({ required: ['topic', 'data'] }),
        },
      },
    },
  },
  responses: {
    200: { description: 'The id of this update' },
    400: { description: 'Invalid request' },
    401: _401Response,
    403: _403Response,
  },
})

export const getWellKnownOauthProtectedResourceWellKnownMercureRoute = createRoute({
  method: 'get',
  path: '/.well-known/oauth-protected-resource/.well-known/mercure',
  summary: 'OAuth 2.0 protected resource metadata',
  description:
    'RFC 9728 protected resource metadata for the hub, advertising its resource identifier, accepted bearer methods, and (when configured) authorization servers.',
  externalDocs: {
    description: 'Protected resource metadata',
    url: 'https://mercure.rocks/spec#protected-resource-metadata',
  },
  responses: {
    200: {
      description: 'The protected resource metadata document',
      content: { 'application/json': { schema: ProtectedResourceMetadataSchema } },
    },
  },
  security: [],
})

export const getWellKnownMercureSubscriptionsRoute = createRoute({
  method: 'get',
  path: '/.well-known/mercure/subscriptions',
  summary: 'Active subscriptions',
  externalDocs: {
    description: 'Subscription API',
    url: 'https://mercure.rocks/spec#subscription-api',
  },
  responses: {
    200: {
      description: 'The list of active subscriptions',
      content: { 'application/json': { schema: SubscriptionsSchema } },
    },
    401: _401Response,
    403: _403Response,
  },
})

export const getWellKnownMercureSubscriptionsMatchTypeMatchRoute = createRoute({
  method: 'get',
  path: '/.well-known/mercure/subscriptions/{match_type}/{match}',
  summary: 'Active subscriptions for the given topic matcher',
  externalDocs: {
    description: 'Subscription API',
    url: 'https://mercure.rocks/spec#subscription-api',
  },
  request: {
    params: z.object({
      match_type: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'match_type',
            description: 'The matcher type (e.g. exact, urlpattern).',
            schema: { type: 'string' },
            required: true,
          },
        }),
      match: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'match',
            description: 'The percent-encoded topic matcher.',
            schema: { type: 'string' },
            required: true,
          },
        }),
    }),
  },
  responses: {
    200: {
      description: 'The list of active subscriptions',
      content: { 'application/json': { schema: SubscriptionsSchema } },
    },
    401: _401Response,
    403: _403Response,
  },
})

export const getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberRoute = createRoute({
  method: 'get',
  path: '/.well-known/mercure/subscriptions/{match_type}/{match}/{subscriber}',
  summary: 'Active subscription for the given matcher and subscriber',
  externalDocs: {
    description: 'Subscription API',
    url: 'https://mercure.rocks/spec#active-subscriptions',
  },
  request: {
    params: z.object({
      match_type: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'match_type',
            description: 'The matcher type (e.g. exact, urlpattern).',
            schema: { type: 'string' },
            required: true,
          },
        }),
      match: z
        .string()
        .openapi({
          param: {
            in: 'path',
            name: 'match',
            description: 'The percent-encoded topic matcher.',
            schema: { type: 'string' },
            required: true,
          },
        }),
      subscriber: z
        .string()
        .openapi({
          param: { in: 'path', name: 'subscriber', schema: { type: 'string' }, required: true },
        }),
    }),
  },
  responses: {
    200: {
      description: 'The list of active subscriptions',
      content: { 'application/json': { schema: SubscriptionsSchema } },
    },
    401: _401Response,
    403: _403Response,
  },
})
