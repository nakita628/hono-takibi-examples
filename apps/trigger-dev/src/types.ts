type EventRequestInput = {
  event?: {
    name: string
    payload?: { [key: string]: unknown }
    context?: { [key: string]: unknown }
    id?: string
    timestamp?: string
    source?: string
  }
  options?: { deliverAt?: string; deliverAfter?: number; accountId?: string }
}
type DeserializedJson = { [key: string]: unknown }
type EventResponse = {
  id?: string | undefined
  name?: string | undefined
  payload?: DeserializedJson | undefined
  context?: (DeserializedJson | null) | undefined
  timestamp?: string | undefined
  deliverAt?: (string | null) | undefined
  deliveredAt?: (string | null) | undefined
  cancelledAt?: (string | null) | undefined
}
type Error = { error?: string | undefined }
type CreateBatchRequestInput = {
  runCount: number
  taskIdentifiers?: string[]
  parentRunId?: string
  resumeParentOnCompletion?: boolean
  idempotencyKey?: string
}
type CreateBatchResponse = {
  id: string
  runCount: number
  isCached: boolean
  idempotencyKey?: string | undefined
}
type StreamBatchItemsResponse = {
  id: string
  itemsAccepted: number
  itemsDeduplicated: number
  sealed: boolean
  enqueuedCount?: number | undefined
  expectedCount?: number | undefined
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/api/v1/events': {
      $post:
        | {
            input: { json: EventRequestInput }
            output: EventResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: EventRequestInput }; output: {}; outputFormat: string; status: 400 }
        | { input: { json: EventRequestInput }; output: {}; outputFormat: string; status: 401 }
        | { input: { json: EventRequestInput }; output: Error; outputFormat: 'json'; status: 422 }
    }
  } & {
    '/api/v3/batches': {
      $post:
        | {
            input: { json: CreateBatchRequestInput }
            output: CreateBatchResponse
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { json: CreateBatchRequestInput }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: CreateBatchRequestInput }
            output: {}
            outputFormat: string
            status: 401
          }
        | {
            input: { json: CreateBatchRequestInput }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: CreateBatchRequestInput }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { json: CreateBatchRequestInput }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/api/v3/batches/:batchId/items': {
      $post:
        | {
            input: { param: { batchId: string } }
            output: StreamBatchItemsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { batchId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { batchId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { batchId: string } }
            output: Error
            outputFormat: 'json'
            status: 415
          }
        | {
            input: { param: { batchId: string } }
            output: Error
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { batchId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
