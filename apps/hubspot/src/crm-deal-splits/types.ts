type PublicObjectId = { id: string }
type BatchInputPublicObjectId = { inputs: PublicObjectId[] }
type ValueWithTimestamp = {
  sourceId?: string
  sourceLabel?: string
  sourceType: string
  timestamp: string
  updatedByUserId?: number
  value: string
}
type SimplePublicObject = {
  archived: boolean
  archivedAt?: string
  createdAt: string
  id: string
  objectWriteTraceId?: string
  properties: { [key: string]: string }
  propertiesWithHistory?: { [key: string]: ValueWithTimestamp[] }
  updatedAt: string
  url?: string
}
type DealToDealSplits = { id: string; splits: SimplePublicObject[] }
type BatchResponseDealToDealSplits = {
  completedAt: string
  links?: { [key: string]: string }
  requestedAt?: string
  results: DealToDealSplits[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type ErrorDetail = {
  code?: string
  context?: { [key: string]: string[] }
  in?: string
  message: string
  subCategory?: string
}
type StandardError = {
  category: string
  context: { [key: string]: string[] }
  errors: ErrorDetail[]
  id?: string
  links: { [key: string]: string }
  message: string
  status: string
  subCategory?: { [key: string]: unknown }
}
type BatchResponseDealToDealSplitsWithErrors = {
  completedAt: string
  errors?: StandardError[]
  links?: { [key: string]: string }
  numErrors?: number
  requestedAt?: string
  results: DealToDealSplits[]
  startedAt: string
  status: 'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'
}
type PublicDealSplitInput = { ownerId: number; percentage: number }
type PublicDealSplitsCreateRequest = { id: bigint; splits: PublicDealSplitInput[] }
type PublicDealSplitsBatchCreateRequest = { inputs: PublicDealSplitsCreateRequest[] }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/deal-splits/2026-09/batch/read': {
      $post:
        | {
            input: { json: BatchInputPublicObjectId }
            output: BatchResponseDealToDealSplits
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: BatchInputPublicObjectId }
            output: BatchResponseDealToDealSplitsWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { json: BatchInputPublicObjectId }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  } & {
    '/deal-splits/2026-09/batch/upsert': {
      $post:
        | {
            input: { json: PublicDealSplitsBatchCreateRequest }
            output: BatchResponseDealToDealSplits
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PublicDealSplitsBatchCreateRequest }
            output: BatchResponseDealToDealSplitsWithErrors
            outputFormat: 'json'
            status: 207
          }
        | {
            input: { json: PublicDealSplitsBatchCreateRequest }
            output: {}
            outputFormat: string
            status: 200
          }
    }
  },
  '/'
>
export default routes
