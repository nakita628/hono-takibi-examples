type ApiUsage = {
  collectedAt: string
  currentUsage: number
  fetchStatus: 'CACHED' | 'FAILURE' | 'NOTFOUND' | 'SUCCESS' | 'TIMEOUT'
  name: string
  resetsAt?: string
  usageLimit: number
}
type CollectionResponseApiUsageNoPaging = { results: ApiUsage[] }
type PortalInformationResponseSeptember2026 = {
  accountType: 'APP_DEVELOPER' | 'DEVELOPER_TEST' | 'SANDBOX' | 'STANDARD'
  additionalCurrencies: string[]
  companyCurrency: string
  createdAt?: bigint
  dataHostingLocation: string
  portalId: number
  portalName?: string
  timeZone: string
  uiDomain: string
  utcOffset: string
  utcOffsetMilliseconds: bigint
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/account-info/2026-09/api-usage/daily/private-apps': {
      $get:
        | {
            input: {}
            output: CollectionResponseApiUsageNoPaging
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/account-info/2026-09/details': {
      $get:
        | {
            input: {}
            output: PortalInformationResponseSeptember2026
            outputFormat: 'json'
            status: 200
          }
        | { input: {}; output: {}; outputFormat: string; status: 200 }
    }
  },
  '/'
>
export default routes
