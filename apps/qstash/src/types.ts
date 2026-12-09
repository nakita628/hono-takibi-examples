type PublishResponse = { messageId?: string; deduplicated?: boolean }
type PublishToUrlGroupResponse = { messageId?: string; deduplicated?: boolean; url?: string }
type Error = { error: string }
type Message = {
  messageId?: string
  url?: string
  topicName?: string
  endpointName?: string
  method?: string
  header?: { [key: string]: string[] }
  body?: string
  bodyBase64?: string
  maxRetries?: number
  notBefore?: bigint
  createdAt?: bigint
  callback?: string
  failureCallback?: string
  queueName?: string
  scheduleId?: string
  callerIP?: string
  label?: string
  labels?: string[]
  flowControlKey?: string
  rate?: number
  period?: number
  parallelism?: number
}
type BulkAction = {
  actionId?: string
  kind?: 'cancel' | 'dlq_delete' | 'dlq_retry'
  state?: 'IN_PROGRESS' | 'FINISHED'
  total?: bigint
  processed?: bigint
  createdAt?: bigint
  completedAt?: bigint
  filter?: { [key: string]: string[] }
}
type Queue = {
  name?: string
  createdAt?: bigint
  updatedAt?: bigint
  parallelism?: number
  paused?: boolean
  lag?: number
}
type Schedule = {
  scheduleId: string
  cron: string
  destination: string
  createdAt: bigint
  method: string
  header?: { [key: string]: string[] }
  body?: string
  retries?: number
  delay?: number
  callback?: string
  failureCallback?: string
  callerIp?: string
  isPaused: boolean
  flowControlKey?: string
  parallelism?: number
  rate?: number
  period?: number
  retryDelayExpression?: string
  label?: string
  labels?: string[]
  lastScheduleTime?: bigint
  nextScheduleTime?: bigint
  lastScheduleStates?: { [key: string]: string }
}
type Endpoint = { name?: string; url?: string }
type URLGroup = {
  name?: string
  createdAt?: number
  updatedAt?: number
  endpoints?: Endpoint[]
  method?: string
  retries?: number
  delay?: number
  timeout?: number
  forwardAllHeaders?: boolean
  header?: { [key: string]: string[] }
}
type DLQMessage = {
  messageId?: string
  url?: string
  topicName?: string
  endpointName?: string
  method?: string
  header?: { [key: string]: string[] }
  body?: string
  bodyBase64?: string
  maxRetries?: number
  notBefore?: bigint
  createdAt?: bigint
  callback?: string
  failureCallback?: string
  queueName?: string
  scheduleId?: string
  callerIP?: string
  label?: string
  labels?: string[]
  flowControlKey?: string
  rate?: number
  period?: number
  parallelism?: number
  responseStatus?: number
  responseHeader?: { [key: string]: string[] }
  responseBody?: string
  responseBodyBase64?: string
}
type DLQBulkActionCreated = { actionId: string; total: bigint }
type DLQMultipleIdsRequest = { dlqIds: string[] }
type FlowControlKey = {
  flowControlKey?: string
  waitListSize?: number
  parallelismMax?: number
  parallelismCount?: number
  rateMax?: number
  rateCount?: number
  ratePeriod?: number
  ratePeriodStart?: number
  isPinnedParallelism?: boolean
  isPinnedRate?: boolean
  isPaused?: boolean
}
type SigningKeys = { current?: string; next?: string }
type LogEntry = {
  time?: bigint
  messageId?: string
  header?: { [key: string]: string[] }
  body?: string
  state?:
    | 'CREATED'
    | 'ACTIVE'
    | 'RETRY'
    | 'ERROR'
    | 'DELIVERED'
    | 'FAILED'
    | 'CANCEL_REQUESTED'
    | 'CANCELLED'
  error?: string
  nextDeliveryTime?: bigint
  url?: string
  topicName?: string
  endpointName?: string
  scheduleId?: string
  queueName?: string
  responseStatus?: number
  responseBody?: string
  responseHeaders?: { [key: string]: string[] }
  timeout?: number
  method?: string
  callback?: string
  callbackHeaders?: { [key: string]: string[] }
  failureCallback?: string
  failureCallbackHeaders?: { [key: string]: string[] }
  maxRetries?: number
  retryDelayExpression?: string
  label?: string
  labels?: string[]
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v2/publish/:destination': {
      $post:
        | {
            input: { param: { destination: string } } & {
              header: {
                'Content-Type'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Deduplication-Id'?: string
                'Upstash-Content-Based-Deduplication'?: 'true' | 'false'
                'Upstash-Callback'?: string
                'Upstash-Callback-Forward-*'?: string
                'Upstash-Callback-*'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Failure-Callback-*'?: string
                'Upstash-Redact-Fields'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: PublishResponse | { messages?: PublishToUrlGroupResponse[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { destination: string } } & {
              header: {
                'Content-Type'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Deduplication-Id'?: string
                'Upstash-Content-Based-Deduplication'?: 'true' | 'false'
                'Upstash-Callback'?: string
                'Upstash-Callback-Forward-*'?: string
                'Upstash-Callback-*'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Failure-Callback-*'?: string
                'Upstash-Redact-Fields'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { destination: string } } & {
              header: {
                'Content-Type'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Deduplication-Id'?: string
                'Upstash-Content-Based-Deduplication'?: 'true' | 'false'
                'Upstash-Callback'?: string
                'Upstash-Callback-Forward-*'?: string
                'Upstash-Callback-*'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Failure-Callback-*'?: string
                'Upstash-Redact-Fields'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
    }
  } & {
    '/v2/enqueue/:queueName/:destination': {
      $post:
        | {
            input: { param: { queueName: string; destination: string; queueName: string } } & {
              header: {
                'Content-Type'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Label'?: string
                'Upstash-Deduplication-Id'?: string
                'Upstash-Content-Based-Deduplication'?: 'true' | 'false'
                'Upstash-Callback'?: string
                'Upstash-Callback-Forward-*'?: string
                'Upstash-Callback-*'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Failure-Callback-*'?: string
                'Upstash-Redact-Fields'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: PublishResponse | { messages?: PublishToUrlGroupResponse[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { queueName: string; destination: string; queueName: string } } & {
              header: {
                'Content-Type'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Label'?: string
                'Upstash-Deduplication-Id'?: string
                'Upstash-Content-Based-Deduplication'?: 'true' | 'false'
                'Upstash-Callback'?: string
                'Upstash-Callback-Forward-*'?: string
                'Upstash-Callback-*'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Failure-Callback-*'?: string
                'Upstash-Redact-Fields'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { queueName: string; destination: string; queueName: string } } & {
              header: {
                'Content-Type'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Label'?: string
                'Upstash-Deduplication-Id'?: string
                'Upstash-Content-Based-Deduplication'?: 'true' | 'false'
                'Upstash-Callback'?: string
                'Upstash-Callback-Forward-*'?: string
                'Upstash-Callback-*'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Failure-Callback-*'?: string
                'Upstash-Redact-Fields'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v2/batch': {
      $post:
        | {
            input: {
              json: {
                destination: string
                body?: string
                headers?: { [key: string]: string }
                queue?: string
              }[]
            }
            output: PublishResponse[]
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              json: {
                destination: string
                body?: string
                headers?: { [key: string]: string }
                queue?: string
              }[]
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/messages/:messageId': {
      $get:
        | {
            input: { param: { messageId: string } }
            output: Message
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { messageId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete:
        | {
            input: { param: { messageId: string } }
            output: { cancelled?: number }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: { param: { messageId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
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
    }
  } & {
    '/v2/messages': {
      $delete:
        | {
            input: {
              query: {
                messageIds?: unknown
                topicName?: unknown
                queueName?: unknown
                url?: unknown
                host?: unknown
                path?: unknown
                label?: unknown
                flowControlKey?: unknown
                fromDate?: unknown
                toDate?: unknown
                scheduleId?: unknown
                callerIp?: unknown
                callerIP?: unknown
                async?: string
                count?: unknown
              }
            }
            output: { cancelled?: number; actionId?: string }
            outputFormat: 'json'
            status: 202
          }
        | {
            input: {
              query: {
                messageIds?: unknown
                topicName?: unknown
                queueName?: unknown
                url?: unknown
                host?: unknown
                path?: unknown
                label?: unknown
                flowControlKey?: unknown
                fromDate?: unknown
                toDate?: unknown
                scheduleId?: unknown
                callerIp?: unknown
                callerIP?: unknown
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
                messageIds?: unknown
                topicName?: unknown
                queueName?: unknown
                url?: unknown
                host?: unknown
                path?: unknown
                label?: unknown
                flowControlKey?: unknown
                fromDate?: unknown
                toDate?: unknown
                scheduleId?: unknown
                callerIp?: unknown
                callerIP?: unknown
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
                messageIds?: unknown
                topicName?: unknown
                queueName?: unknown
                url?: unknown
                host?: unknown
                path?: unknown
                label?: unknown
                flowControlKey?: unknown
                fromDate?: unknown
                toDate?: unknown
                scheduleId?: unknown
                callerIp?: unknown
                callerIP?: unknown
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
    '/v2/bulkActions': {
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
    '/v2/bulkActions/:actionId': {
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
    '/v2/queues': {
      $post:
        | {
            input: { json: { queueName: string; parallelism: number } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { json: { queueName: string; parallelism: number } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: { queueName: string; parallelism: number } }
            output: Error
            outputFormat: 'json'
            status: 412
          }
      $get: { input: {}; output: Queue[]; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/v2/queues/:queueName': {
      $get:
        | {
            input: { param: { queueName: string } }
            output: Queue
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { queueName: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { queueName: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete: {
        input: { param: { queueName: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/queues/:queueName/pause': {
      $post:
        | { input: { param: { queueName: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { queueName: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/queues/:queueName/resume': {
      $post:
        | { input: { param: { queueName: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { queueName: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
    }
  } & {
    '/v2/schedules/:destination': {
      $post:
        | {
            input: { param: { destination: string } } & {
              header: {
                'Upstash-Cron': string
                'Upstash-Schedule-Id'?: string
                'Content-Type'?: string
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Callback'?: string
                'Upstash-Callback-Forward-*'?: string
                'Upstash-Callback-*'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Failure-Callback-*'?: string
                'Upstash-Redact-Fields'?: string
                'Upstash-Label'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: { scheduleId?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { destination: string } } & {
              header: {
                'Upstash-Cron': string
                'Upstash-Schedule-Id'?: string
                'Content-Type'?: string
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Callback'?: string
                'Upstash-Callback-Forward-*'?: string
                'Upstash-Callback-*'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Failure-Callback-*'?: string
                'Upstash-Redact-Fields'?: string
                'Upstash-Label'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { destination: string } } & {
              header: {
                'Upstash-Cron': string
                'Upstash-Schedule-Id'?: string
                'Content-Type'?: string
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Forward-*'?: string
                'Upstash-Callback'?: string
                'Upstash-Callback-Forward-*'?: string
                'Upstash-Callback-*'?: string
                'Upstash-Failure-Callback'?: string
                'Upstash-Failure-Callback-Forward-*'?: string
                'Upstash-Failure-Callback-*'?: string
                'Upstash-Redact-Fields'?: string
                'Upstash-Label'?: string
              }
            } & { json: { [key: string]: unknown } }
            output: Error
            outputFormat: 'json'
            status: 412
          }
    }
  } & {
    '/v2/schedules': { $get: { input: {}; output: Schedule[]; outputFormat: 'json'; status: 200 } }
  } & {
    '/v2/schedules/:scheduleId': {
      $get:
        | {
            input: { param: { scheduleId: string } }
            output: Schedule
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { scheduleId: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete: {
        input: { param: { scheduleId: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/schedules/:scheduleId/pause': {
      $post: {
        input: { param: { scheduleId: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/schedules/:scheduleId/resume': {
      $post: {
        input: { param: { scheduleId: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/topics': { $get: { input: {}; output: URLGroup[]; outputFormat: 'json'; status: 200 } }
  } & {
    '/v2/topics/:urlGroupName': {
      $get:
        | {
            input: { param: { urlGroupName: string } }
            output: URLGroup
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { urlGroupName: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete: {
        input: { param: { urlGroupName: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/topics/:urlGroupName/endpoints': {
      $post:
        | {
            input: { param: { urlGroupName: string } } & {
              json: {
                endpoints?: { url: string; name?: string }[]
                headers?: { [key: string]: string[] }
              }
            }
            output: {}
            outputFormat: string
            status: 201
          }
        | {
            input: { param: { urlGroupName: string } } & {
              json: {
                endpoints?: { url: string; name?: string }[]
                headers?: { [key: string]: string[] }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { urlGroupName: string } } & {
              json: {
                endpoints?: { url: string; name?: string }[]
                headers?: { [key: string]: string[] }
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
      $delete: {
        input: { param: { urlGroupName: string } } & { json: { endpoints: Endpoint[] } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/dlq': {
      $get: {
        input: {
          query: {
            cursor?: string
            messageId?: string
            url?: unknown
            topicName?: unknown
            scheduleId?: unknown
            queueName?: unknown
            fromDate?: unknown
            toDate?: unknown
            responseStatus?: unknown
            callerIp?: unknown
            label?: unknown
            count?: unknown
          }
        }
        output: { cursor?: string; messages?: DLQMessage[] }
        outputFormat: 'json'
        status: 200
      }
      $delete: {
        input: {
          query: {
            cursor?: string
            messageId?: string
            url?: unknown
            topicName?: unknown
            scheduleId?: unknown
            queueName?: unknown
            fromDate?: unknown
            toDate?: unknown
            responseStatus?: unknown
            callerIp?: unknown
            label?: unknown
            flowControlKey?: unknown
            count?: unknown
          }
        }
        output: { cursor?: string; deleted?: number }
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/dlq/bulk': {
      $delete:
        | {
            input: {
              query: {
                messageId?: string
                url?: unknown
                topicName?: unknown
                scheduleId?: unknown
                queueName?: unknown
                responseStatus?: unknown
                fromDate?: unknown
                toDate?: unknown
                callerIp?: unknown
                label?: unknown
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
                messageId?: string
                url?: unknown
                topicName?: unknown
                scheduleId?: unknown
                queueName?: unknown
                responseStatus?: unknown
                fromDate?: unknown
                toDate?: unknown
                callerIp?: unknown
                label?: unknown
                flowControlKey?: unknown
              }
            }
            output: Error
            outputFormat: 'json'
            status: 412
          }
    }
  } & {
    '/v2/dlq/retry/bulk': {
      $post:
        | {
            input: {
              query: {
                messageId?: string
                url?: unknown
                topicName?: unknown
                scheduleId?: unknown
                queueName?: unknown
                responseStatus?: unknown
                fromDate?: unknown
                toDate?: unknown
                callerIp?: unknown
                label?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Callback'?: string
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
                messageId?: string
                url?: unknown
                topicName?: unknown
                scheduleId?: unknown
                queueName?: unknown
                responseStatus?: unknown
                fromDate?: unknown
                toDate?: unknown
                callerIp?: unknown
                label?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Callback'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 412
          }
    }
  } & {
    '/v2/dlq/multi': {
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
    '/v2/dlq/:dlqId': {
      $get:
        | {
            input: { param: { dlqId: string } }
            output: DLQMessage
            outputFormat: 'json'
            status: 200
          }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 404 }
      $delete:
        | { input: { param: { dlqId: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { dlqId: string } }; output: Error; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/v2/dlq/retry/multi': {
      $post:
        | {
            input: { query: { dlqIds?: unknown } } & {
              header: {
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Callback'?: string
                'Upstash-Failure-Callback'?: string
              }
            } & { json: DLQMultipleIdsRequest }
            output: { responses: PublishResponse[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { dlqIds?: unknown } } & {
              header: {
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Callback'?: string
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
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Callback'?: string
                'Upstash-Failure-Callback'?: string
              }
            } & { json: DLQMultipleIdsRequest }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v2/dlq/retry/:dlqId': {
      $post:
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Callback'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: PublishResponse
            outputFormat: 'json'
            status: 201
          }
        | {
            input: { param: { dlqId: string } } & {
              header: {
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Callback'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
    }
  } & {
    '/v2/dlq/retry': {
      $post:
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                messageId?: string
                url?: unknown
                topicName?: unknown
                scheduleId?: unknown
                queueName?: unknown
                fromDate?: unknown
                toDate?: unknown
                responseStatus?: unknown
                callerIp?: unknown
                label?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Callback'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: { cursor?: string; responses?: PublishResponse[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                cursor?: string
                count?: unknown
                messageId?: string
                url?: unknown
                topicName?: unknown
                scheduleId?: unknown
                queueName?: unknown
                fromDate?: unknown
                toDate?: unknown
                responseStatus?: unknown
                callerIp?: unknown
                label?: unknown
                flowControlKey?: unknown
              }
            } & {
              header: {
                'Upstash-Method'?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
                'Upstash-Timeout'?: string
                'Upstash-Retries'?: unknown
                'Upstash-Retry-Delay'?: string
                'Upstash-Delay'?: string
                'Upstash-Not-Before'?: unknown
                'Upstash-Label'?: string
                'Upstash-Flow-Control-Key'?: string
                'Upstash-Flow-Control-Value'?: string
                'Upstash-Callback'?: string
                'Upstash-Failure-Callback'?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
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
    }
  } & {
    '/v2/logs': {
      $get: {
        input: {
          query: {
            cursor?: string
            messageId?: string
            state?:
              | 'CREATED'
              | 'ACTIVE'
              | 'RETRY'
              | 'ERROR'
              | 'IN_PROGRESS'
              | 'DELIVERED'
              | 'CANCEL_REQUESTED'
              | 'CANCELLED'
            url?: string
            topicName?: string
            scheduleId?: string
            queueName?: string
            fromDate?: unknown
            toDate?: unknown
            count?: unknown
            label?: unknown
          }
        }
        output: { cursor?: string; logs?: LogEntry[] }
        outputFormat: 'json'
        status: 200
      }
    }
  },
  '/'
>
export default routes
