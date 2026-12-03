type JsonWebKey = {
  alg?: string
  crv?: string
  d?: string
  dp?: string
  dq?: string
  e?: string
  k?: string
  kid?: string
  kty?: string
  n?: string
  p?: string
  q?: string
  qi?: string
  use?: string
  x?: string
  x5c?: string[]
  y?: string
}
type JsonWebKeySet = { keys?: JsonWebKey[] }
type GenericError = {
  code?: bigint
  details?: { [key: string]: any }[]
  message?: string
  reason?: string
  request?: string
  status?: string
}
type RuleHandler = { config?: any; handler?: string }
type RuleMatch = { methods?: string[]; url?: string }
type Upstream = { preserve_host?: boolean; strip_path?: string; url?: string }
type Rule = {
  authenticators?: RuleHandler[]
  authorizer?: RuleHandler
  description?: string
  id?: string
  match?: RuleMatch
  mutators?: RuleHandler[]
  upstream?: Upstream
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/.well-known/jwks.json': {
      $get:
        | { input: {}; output: JsonWebKeySet; outputFormat: 'json'; status: 200 }
        | { input: {}; output: GenericError; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/decisions': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: GenericError; outputFormat: 'json'; status: 401 }
        | { input: {}; output: GenericError; outputFormat: 'json'; status: 403 }
        | { input: {}; output: GenericError; outputFormat: 'json'; status: 404 }
        | { input: {}; output: GenericError; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/health/alive': {
      $get:
        | { input: {}; output: { status: string }; outputFormat: 'json'; status: 200 }
        | { input: {}; output: string; outputFormat: 'text'; status: 200 }
    }
  } & {
    '/health/ready': {
      $get:
        | { input: {}; output: { status: string }; outputFormat: 'json'; status: 200 }
        | {
            input: {}
            output: { errors: { [key: string]: string } }
            outputFormat: 'json'
            status: 503
          }
        | { input: {}; output: string; outputFormat: 'text'; status: 200 }
    }
  } & {
    '/rules': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: Rule[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } }
            output: GenericError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/rules/:id': {
      $get:
        | { input: { param: { id: string } }; output: Rule; outputFormat: 'json'; status: 200 }
        | {
            input: { param: { id: string } }
            output: GenericError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } }
            output: GenericError
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/version': {
      $get: { input: {}; output: { version: string }; outputFormat: 'json'; status: 200 }
    }
  },
  '/'
>
export default routes
