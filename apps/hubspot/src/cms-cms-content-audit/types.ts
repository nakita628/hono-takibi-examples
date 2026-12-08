type NextPage = { after: string; link?: string }
type PreviousPage = { before: string; link?: string }
type Paging = { next?: NextPage; prev?: PreviousPage }
type PublicAuditLog = {
  event: 'CREATED' | 'DELETED' | 'PUBLISHED' | 'RESTORE' | 'UNPUBLISHED' | 'UPDATED'
  fullName: string
  meta: { [key: string]: unknown }
  objectId: string
  objectName: string
  objectType:
    | 'BLOG'
    | 'BLOG_POST'
    | 'CASE_STUDY'
    | 'CONTENT_SETTINGS'
    | 'CSS'
    | 'CTA'
    | 'DOMAIN'
    | 'EMAIL'
    | 'FILE'
    | 'GLOBAL_MODULE'
    | 'HUBDB_TABLE'
    | 'JS'
    | 'KNOWLEDGE_BASE'
    | 'KNOWLEDGE_BASE_ARTICLE'
    | 'LANDING_PAGE'
    | 'MODULE'
    | 'PODCAST'
    | 'QUOTE'
    | 'SERVERLESS_FUNCTION'
    | 'TEMPLATE'
    | 'THEME'
    | 'URL_MAPPING'
    | 'WEB_INTERACTIVE'
    | 'WEBSITE_PAGE'
  timestamp: string
  userId: string
}
type CollectionResponsePublicAuditLog = { paging?: Paging; results: PublicAuditLog[] }
type CmsAuditLoggingExportFilters = { objectType: string[] }
type CmsAuditLoggingExportSettings = {
  email: string
  filters?: CmsAuditLoggingExportFilters
  format: 'CSV' | 'XLS' | 'XLSX'
  partition?: number
  portalId: number
  recipientUserIds: number[]
  shouldMarkExportFileAsSensitive: boolean
  type: string
  userId?: number
  userTimeZone?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/cms/audit-logs/2026-09': {
      $get:
        | {
            input: {
              query: {
                after?: string
                before?: string
                eventType?: unknown
                limit?: unknown
                objectId?: unknown
                objectType?: unknown
                sort?: unknown
                userId?: unknown
              }
            }
            output: CollectionResponsePublicAuditLog
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                after?: string
                before?: string
                eventType?: unknown
                limit?: unknown
                objectId?: unknown
                objectType?: unknown
                sort?: unknown
                userId?: unknown
              }
            }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/cms/audit-logs/2026-09/export': {
      $post:
        | {
            input: { json: CmsAuditLoggingExportSettings }
            output: {}
            outputFormat: string
            status: 204
          }
        | {
            input: { json: CmsAuditLoggingExportSettings }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
