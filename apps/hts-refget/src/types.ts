type RefgetServiceInfo = {
  id: string
  name: string
  type: { group: string; artifact: string; version: string }
  description?: string
  organization: { name: string; url: string }
  location?: {
    type: 'Feature'
    geometry: { type: 'Point'; coordinates: number[] }
    properties: { label: string; city?: string; country?: string; ISO3166alpha3?: string }
  }
  contactUrl?: string
  documentationUrl?: string
  createdAt?: string
  updatedAt?: string
  environment?: string
  version: string
} & {
  refget: {
    circular_supported: boolean
    subsequence_limit?: bigint | null
    algorithms: string[]
    identifier_types?: string[]
  }
}
type Alias = { alias: string; naming_authority: string }
type Metadata = {
  metadata?: {
    id: string
    md5: string
    trunc512?: string
    ga4gh?: string
    length: bigint
    aliases: Alias[]
  }
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/sequence/service-info': {
      $get:
        | { input: {}; output: RefgetServiceInfo; outputFormat: 'json'; status: 200 }
        | { input: {}; output: {}; outputFormat: string; status: 415 }
    }
  } & {
    '/sequence/:id': {
      $get:
        | {
            input: { param: { id: string } } & { query: { start?: unknown; end?: unknown } } & {
              header: { Range?: string }
            }
            output: string
            outputFormat: 'text'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; end?: unknown } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 206
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; end?: unknown } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 302
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; end?: unknown } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 303
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; end?: unknown } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 307
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; end?: unknown } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; end?: unknown } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; end?: unknown } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 415
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; end?: unknown } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 416
          }
        | {
            input: { param: { id: string } } & { query: { start?: unknown; end?: unknown } } & {
              header: { Range?: string }
            }
            output: {}
            outputFormat: string
            status: 501
          }
    }
  } & {
    '/sequence/:id/metadata': {
      $get:
        | { input: { param: { id: string } }; output: Metadata; outputFormat: 'json'; status: 200 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { id: string } }; output: {}; outputFormat: string; status: 415 }
    }
  },
  '/'
>
export default routes
