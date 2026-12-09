type Error = { error: string }
type BulkAction = {
  actionId?: string
  kind?: 'cancel' | 'dlq_delete' | 'dlq_resume' | 'dlq_restart'
  state?: 'IN_PROGRESS' | 'FINISHED'
  total?: bigint
  processed?: bigint
  createdAt?: bigint
  completedAt?: bigint
  filter?: { [key: string]: string[] }
}
type StepInfo = {
  stepId?: bigint
  stepName?: string
  stepType?: string
  callType?: string
  messageId?: string
  state?: string
  createdAt?: bigint
  out?: string
  callUrl?: string
  callMethod?: string
  callBody?: string
  callHeaders?: { [key: string]: string[] }
  callResponseStatus?: bigint
  callResponseBody?: string
  callResponseHeaders?: { [key: string]: string[] }
  waitEventId?: string
  waitTimeout?: boolean
  invokedWorkflowRunId?: string
  invokedWorkflowUrl?: string
  retries?: number
  nextDeliveryTime?: bigint
}
type GroupedSteps = { steps?: StepInfo[]; type?: 'parallel' | 'sequential' | 'next' }
type InvokerContext = {
  workflowRunId?: string
  workflowUrl?: string
  workflowRunCreatedAt?: bigint
}
type FailureFunction = {
  messageId?: string
  url?: string
  state?: string
  dlqId?: string
  failHeaders?: { [key: string]: string[] }
  failStatus?: number
  failResponse?: string
  responseBody?: string
  responseHeaders?: { [key: string]: string[] }
  responseStatus?: number
  maxRetries?: number
}
type WorkflowRun = {
  workflowRunId?: string
  workflowUrl?: string
  workflowState?: string
  workflowRunCreatedAt?: bigint
  workflowRunCompletedAt?: bigint
  workflowRunCallerIp?: string
  steps?: GroupedSteps[]
  workflowRunResponse?: string
  invoker?: InvokerContext
  failureFunction?: FailureFunction
  dlqId?: string
  label?: string
  labels?: string[]
  flowControlKey?: string
}
type WorkflowDLQMessage = {
  dlqId?: string
  workflowUrl?: string
  workflowRunId?: string
  workflowCreatedAt?: bigint
  url?: string
  method?: string
  header?: { [key: string]: string[] }
  body?: string
  bodyBase64?: string
  maxRetries?: number
  createdAt?: bigint
  failureCallback?: string
  callerIP?: string
  label?: string
  labels?: string[]
  flowControlKey?: string
  failureFunctionState?: string
  responseStatus?: number
  responseHeader?: { [key: string]: string[] }
  responseBody?: string
  responseBodyBase64?: string
}
type DLQBulkActionCreated = { actionId: string; total: bigint }
type DLQMultipleIdsRequest = { dlqIds: string[] }
type DLQMultipleWorkflowResponse = {
  workflowRuns: { workflowRunId: string; workflowCreatedAt: bigint; deduplicated?: boolean }[]
}
type FlowControlKey = { flowControlKey?: string; waitlistSize?: number }
type SigningKeys = { current?: string; next?: string }
type Waiter = {
  url?: string
  headers?: { [key: string]: string[] }
  deadline?: bigint
  timeoutBody?: string
  timeoutUrl?: string
  timeoutHeaders?: { [key: string]: string[] }
}
type NotifyResponse = {
  waiter?: Waiter
  messageId?: string
  deduplicated?: boolean
  error?: string
  workflowRunId?: string
  workflowCreatedAt?: bigint
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v2/trigger/:workflowUrl': {
      $post:
        | {
            input: { param: { workflowUrl: string } } & {
              header: {
                'Upstash-Workflow-RunId'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Retry-Delay'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: { workflowRunId?: string; workflowCreatedAt?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { workflowUrl: string } } & {
              header: {
                'Upstash-Workflow-RunId'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Retry-Delay'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workflowUrl: string } } & {
              header: {
                'Upstash-Workflow-RunId'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Retry-Delay'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workflowUrl: string } } & {
              header: {
                'Upstash-Workflow-RunId'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Retry-Delay'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/batch/trigger': {
      $post:
        | {
            input: {
              json: { destination: string; body?: string; headers?: { [key: string]: string } }[]
            }
            output: { workflowRunId?: string; workflowCreatedAt?: bigint; deduplicated?: boolean }[]
            outputFormat: 'json'
            status: 201
          }
        | {
            input: {
              json: { destination: string; body?: string; headers?: { [key: string]: string } }[]
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              json: { destination: string; body?: string; headers?: { [key: string]: string } }[]
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              json: { destination: string; body?: string; headers?: { [key: string]: string } }[]
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/workflows/runs/:workflowRunId': {
      $delete:
        | {
            input: { param: { workflowRunId: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { workflowRunId: string } }
            output: {}
            outputFormat: string
            status: 404
          }
        | {
            input: { param: { workflowRunId: string } }
            output: {}
            outputFormat: string
            status: 500
          }
    }
  } & {
    '/v2/workflows/runs': {
      $delete:
        | {
            input: {
              query: {
                workflowRunIds?: unknown
                workflowUrl?: unknown
                workflowUrlExactMatch?: string
                fromDate?: unknown
                toDate?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
                label?: unknown
                host?: unknown
                path?: unknown
                async?: string
                count?: unknown
              }
            }
            output: { cancelled?: number; actionId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                workflowRunIds?: unknown
                workflowUrl?: unknown
                workflowUrlExactMatch?: string
                fromDate?: unknown
                toDate?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
                label?: unknown
                host?: unknown
                path?: unknown
                async?: string
                count?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                workflowRunIds?: unknown
                workflowUrl?: unknown
                workflowUrlExactMatch?: string
                fromDate?: unknown
                toDate?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
                label?: unknown
                host?: unknown
                path?: unknown
                async?: string
                count?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 412
          }
        | {
            input: {
              query: {
                workflowRunIds?: unknown
                workflowUrl?: unknown
                workflowUrlExactMatch?: string
                fromDate?: unknown
                toDate?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
                label?: unknown
                host?: unknown
                path?: unknown
                async?: string
                count?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/v2/messages/:messageId/retry': {
      $post:
        | { input: { param: { messageId: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { messageId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { messageId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { messageId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/workflows/bulkActions': {
      $get:
        | {
            input: {
              query: { cursor?: string; count?: unknown; state?: 'IN_PROGRESS' | 'FINISHED' }
            }
            output: { bulkActions?: BulkAction[]; cursor?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { cursor?: string; count?: unknown; state?: 'IN_PROGRESS' | 'FINISHED' }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/workflows/bulkActions/:actionId': {
      $get:
        | {
            input: { param: { actionId: string } }
            output: BulkAction
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { actionId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v2/workflows/logs': {
      $get:
        | {
            input: {
              query: {
                cursor?: string
                workflowUrl?: string
                workflowRunId?: string
                workflowCreatedAt?: unknown
                workflowRuns?: string
                state?: string
                fromDate?: unknown
                toDate?: unknown
                count?: unknown
                trimBody?: unknown
                label?: unknown
                flowControlKey?: string
                callerIp?: string
              }
            }
            output: { cursor?: string; runs?: WorkflowRun[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: string
                workflowUrl?: string
                workflowRunId?: string
                workflowCreatedAt?: unknown
                workflowRuns?: string
                state?: string
                fromDate?: unknown
                toDate?: unknown
                count?: unknown
                trimBody?: unknown
                label?: unknown
                flowControlKey?: string
                callerIp?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                cursor?: string
                workflowUrl?: string
                workflowRunId?: string
                workflowCreatedAt?: unknown
                workflowRuns?: string
                state?: string
                fromDate?: unknown
                toDate?: unknown
                count?: unknown
                trimBody?: unknown
                label?: unknown
                flowControlKey?: string
                callerIp?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                cursor?: string
                workflowUrl?: string
                workflowRunId?: string
                workflowCreatedAt?: unknown
                workflowRuns?: string
                state?: string
                fromDate?: unknown
                toDate?: unknown
                count?: unknown
                trimBody?: unknown
                label?: unknown
                flowControlKey?: string
                callerIp?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: {
                cursor?: string
                workflowUrl?: string
                workflowRunId?: string
                workflowCreatedAt?: unknown
                workflowRuns?: string
                state?: string
                fromDate?: unknown
                toDate?: unknown
                count?: unknown
                trimBody?: unknown
                label?: unknown
                flowControlKey?: string
                callerIp?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/workflows/dlq': {
      $get:
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            }
            output: { cursor?: string; messages?: WorkflowDLQMessage[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
      $delete:
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            }
            output: { deleted?: bigint; cursor?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/workflows/dlq/bulk': {
      $delete:
        | {
            input: {
              query: {
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            }
            output: DLQBulkActionCreated
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 412
          }
    }
  } & {
    '/v2/workflows/dlq/resume/bulk': {
      $post:
        | {
            input: {
              query: {
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: DLQBulkActionCreated
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 412
          }
    }
  } & {
    '/v2/workflows/dlq/restart/bulk': {
      $post:
        | {
            input: {
              query: {
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: DLQBulkActionCreated
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 412
          }
    }
  } & {
    '/v2/workflows/dlq/multi': {
      $delete:
        | {
            input: { query: { dlqIds?: unknown } } & { json: DLQMultipleIdsRequest }
            output: { deleted: bigint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { dlqIds?: unknown } } & { json: DLQMultipleIdsRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/workflows/dlq/:dlqId': {
      $get:
        | {
            input: { param: { dlqId: string } }
            output: WorkflowDLQMessage
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 500 }
      $delete:
        | { input: { param: { dlqId: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { dlqId: string } }; output: {}; outputFormat: string; status: 404 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/v2/workflows/dlq/resume/multi': {
      $post:
        | {
            input: { query: { dlqIds?: unknown } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            } & { json: DLQMultipleIdsRequest }
            output: DLQMultipleWorkflowResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { dlqIds?: unknown } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            } & { json: DLQMultipleIdsRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { dlqIds?: unknown } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            } & { json: DLQMultipleIdsRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v2/workflows/dlq/resume/:dlqId': {
      $post:
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: { workflowRunId?: string; workflowCreatedAt?: bigint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/workflows/dlq/resume': {
      $post:
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: {
              workflowRuns?: { workflowRunId?: string; workflowCreatedAt?: bigint }[]
              cursor?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/workflows/dlq/restart/multi': {
      $post:
        | {
            input: { query: { dlqIds?: unknown } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            } & { json: DLQMultipleIdsRequest }
            output: DLQMultipleWorkflowResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { dlqIds?: unknown } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            } & { json: DLQMultipleIdsRequest }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { dlqIds?: unknown } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            } & { json: DLQMultipleIdsRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v2/workflows/dlq/restart/:dlqId': {
      $post:
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: { workflowRunId?: string; workflowCreatedAt?: bigint }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/workflows/dlq/restart': {
      $post:
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: {
              workflowRuns?: { workflowRunId?: string; workflowCreatedAt?: bigint }[]
              cursor?: string
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                fromDate?: unknown
                toDate?: unknown
                workflowUrl?: unknown
                workflowRunId?: string
                workflowCreatedAt?: unknown
                label?: unknown
                failureFunctionState?: unknown
                callerIp?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Retries'?: unknown
                'Upstash-Delay'?: string
                'Upstash-Retry-Delay'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Label'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/workflows/dlq/callback/:dlqId': {
      $post:
        | {
            input: { param: { dlqId: string } }
            output: { workflowRunId?: string; workflowCreatedAt?: bigint }
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 500 }
      $delete:
        | { input: { param: { dlqId: string } }; output: {}; outputFormat: string; status: 302 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 400 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 401 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 404 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/v2/flowControl': {
      $get: { input: {}; output: FlowControlKey[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v2/flowControl/:flowControlKey': {
      $get:
        | {
            input: { param: { flowControlKey: string } }
            output: FlowControlKey
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { flowControlKey: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v2/flowControl/:flowControlKey/pause': {
      $post:
        | {
            input: { param: { flowControlKey: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { flowControlKey: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/flowControl/:flowControlKey/resume': {
      $post:
        | {
            input: { param: { flowControlKey: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { flowControlKey: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/flowControl/:flowControlKey/pin': {
      $post:
        | {
            input: { param: { flowControlKey: string } } & {
              query: { parallelism?: unknown; rate?: unknown; period?: unknown }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { flowControlKey: string } } & {
              query: { parallelism?: unknown; rate?: unknown; period?: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/flowControl/:flowControlKey/unpin': {
      $post:
        | {
            input: { param: { flowControlKey: string } } & {
              query: { parallelism?: string; rate?: string }
            }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { flowControlKey: string } } & {
              query: { parallelism?: string; rate?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/flowControl/:flowControlKey/resetRate': {
      $post:
        | {
            input: { param: { flowControlKey: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { flowControlKey: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { flowControlKey: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/globalParallelism': {
      $get: {
        input: {}
        output: { parallelismMax?: number; parallelismCount?: number }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/keys': { $get: { input: {}; output: SigningKeys; outputFormat: 'json'; status: 200 } }
  } & {
    '/v2/keys/rotate': {
      $post: { input: {}; output: SigningKeys; outputFormat: 'json'; status: 200 }
      $get:
        | { input: {}; output: FlowControlKey; outputFormat: 'json'; status: 200 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 400 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 401 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 404 }
        | { input: {}; output: Error; outputFormat: 'json'; status: 500 }
    }
  } & {
    '/v2/notify/:eventId': {
      $post:
        | {
            input: { param: { eventId: string } } & { json: { [key: string]: unknown } }
            output: NotifyResponse[]
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { eventId: string } } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { eventId: string } } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { eventId: string } } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { eventId: string } } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/notify/:workflowRunId/:eventId': {
      $post:
        | {
            input: { param: { workflowRunId: string; eventId: string } } & {
              json: { [key: string]: unknown }
            }
            output: NotifyResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { workflowRunId: string; eventId: string } } & {
              json: { [key: string]: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { workflowRunId: string; eventId: string } } & {
              json: { [key: string]: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { workflowRunId: string; eventId: string } } & {
              json: { [key: string]: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { workflowRunId: string; eventId: string } } & {
              json: { [key: string]: unknown }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/v2/waiters/:eventId': {
      $get:
        | {
            input: { param: { eventId: string } }
            output: Waiter[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { eventId: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { eventId: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { eventId: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
    }
  },
  '/'
>
export default routes
