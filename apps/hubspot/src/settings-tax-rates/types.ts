type NextPage = { after: string; link?: string }
type ForwardPaging = { next?: NextPage }
type PublicTaxRateGroup = {
  active: boolean
  createdAt: string
  id: string
  label: string
  name: string
  percentageRate: number
  updatedAt: string
}
type CollectionResponsePublicTaxRateGroupForwardPaging = {
  paging?: ForwardPaging
  results: PublicTaxRateGroup[]
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/tax-rates/2026-09/tax-rates': {
      $get:
        | {
            input: { query: { active?: string; after?: string; limit?: unknown } }
            output: CollectionResponsePublicTaxRateGroupForwardPaging
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { active?: string; after?: string; limit?: unknown } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/tax-rates/2026-09/tax-rates/:taxRateGroupId': {
      $get:
        | {
            input: { param: { taxRateGroupId: string } }
            output: PublicTaxRateGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { taxRateGroupId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
