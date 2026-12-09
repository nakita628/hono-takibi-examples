type SystemOneContent = string | { [key: string]: unknown } | any[]
type SystemOneChoiceQuestion = {
  type: 'choice'
  instructions: SystemOneContent
  criteria: { [key: string]: string | null }
}
type SystemOneNoulQuestion = {
  type: 'noul'
  instructions: SystemOneContent
  criteria?: { false?: string; true?: string }
}
type SystemOneScoreQuestion = { type: 'score'; instructions: SystemOneContent; criteria: string[] }
type SystemOneRequest = {
  model: string
  state: SystemOneContent
  images?: string[]
  questions: {
    [key: string]: SystemOneChoiceQuestion | SystemOneNoulQuestion | SystemOneScoreQuestion
  }
  keep_alive?: string | number
}
type SystemOneProbabilities = { [key: string]: number }
type SystemOneConfidence = number
type SystemOneChoiceAnswer = {
  type: 'choice'
  choice: string
  probabilities: SystemOneProbabilities
  confidence: SystemOneConfidence
}
type SystemOneNoulAnswer = { type: 'noul'; noul: number }
type SystemOneScoreAnswer = {
  type: 'score'
  score: number
  legend: { [key: string]: string }
  probabilities: SystemOneProbabilities
  confidence: SystemOneConfidence
}
type SystemOneResponse = {
  model: string
  answers: { [key: string]: SystemOneChoiceAnswer | SystemOneNoulAnswer | SystemOneScoreAnswer }
  usage: { input_tokens: number; output_tokens: number }
}
type ErrorResponse = { error?: string }
type ThinkValue = boolean | string | null
type ModelOptions = {
  seed?: number
  temperature?: number
  top_k?: number
  top_p?: number
  min_p?: number
  stop?: string | string[]
  num_ctx?: number
  num_predict?: number
}
type GenerateRequest = {
  model: string
  prompt?: string
  suffix?: string
  images?: string[]
  format?: string | { [key: string]: unknown }
  system?: string
  stream?: boolean
  think?: ThinkValue
  raw?: boolean
  keep_alive?: string | number
  options?: ModelOptions
  logprobs?: boolean
  top_logprobs?: number
}
type TokenLogprob = { token?: string; logprob?: number; bytes?: number[] }
type Logprob = { token?: string; logprob?: number; bytes?: number[]; top_logprobs?: TokenLogprob[] }
type GenerateResponse = {
  model?: string
  created_at?: string
  response?: string
  thinking?: string
  done?: boolean
  done_reason?: string
  total_duration?: number
  load_duration?: number
  prompt_eval_count?: number
  prompt_eval_cached_count?: number
  prompt_eval_duration?: number
  eval_count?: number
  eval_duration?: number
  logprobs?: Logprob[]
}
type ToolCall = {
  function?: { name: string; description?: string; arguments?: { [key: string]: unknown } }
}
type ChatMessage = {
  role: 'system' | 'user' | 'assistant' | 'tool'
  content: string
  images?: string[]
  tool_calls?: ToolCall[]
}
type ToolDefinition = {
  type: 'function'
  function: { name: string; description?: string; parameters: { [key: string]: unknown } }
}
type ChatRequest = {
  model: string
  messages: ChatMessage[]
  tools?: ToolDefinition[]
  format?: 'json' | { [key: string]: unknown }
  options?: ModelOptions
  stream?: boolean
  think?: ThinkValue
  keep_alive?: string | number
  logprobs?: boolean
  top_logprobs?: number
}
type ChatResponse = {
  model?: string
  created_at?: string
  message?: {
    role?: 'assistant'
    content?: string
    thinking?: string
    tool_calls?: ToolCall[]
    images?: string[]
  }
  done?: boolean
  done_reason?: string
  total_duration?: number
  load_duration?: number
  prompt_eval_count?: number
  prompt_eval_cached_count?: number
  prompt_eval_duration?: number
  eval_count?: number
  eval_duration?: number
  logprobs?: Logprob[]
}
type EmbedRequest = {
  model: string
  input: string | string[]
  truncate?: boolean
  dimensions?: number
  keep_alive?: string
  options?: ModelOptions
}
type EmbedResponse = {
  model?: string
  embeddings?: number[][]
  total_duration?: number
  load_duration?: number
  prompt_eval_count?: number
}
type ModelSummary = {
  name?: string
  model?: string
  remote_model?: string
  remote_host?: string
  modified_at?: string
  size?: number
  digest?: string
  details?: {
    format?: string
    family?: string
    families?: string[]
    parameter_size?: string
    quantization_level?: string
  }
}
type ListResponse = { models?: ModelSummary[] }
type Ps = {
  name?: string
  model?: string
  size?: number
  digest?: string
  details?: { [key: string]: unknown }
  expires_at?: string
  size_vram?: number
  context_length?: number
}
type PsResponse = { models?: Ps[] }
type ShowRequest = { model: string; verbose?: boolean }
type Thinking = { values: (boolean | string)[]; default: boolean | string }
type ShowResponse = {
  thinking?: Thinking
  parameters?: string
  license?: string
  licenses?: string[]
  modified_at?: string
  details?: { [key: string]: unknown }
  template?: string
  renderer?: string
  parser?: string
  template_source?: string
  capabilities?: string[]
  model_info?: { [key: string]: unknown }
}
type CreateRequest = {
  model: string
  from?: string
  template?: string
  renderer?: string
  parser?: string
  files?: { [key: string]: string }
  draft_files?: { [key: string]: string }
  license?: string | string[]
  system?: string
  parameters?: { [key: string]: unknown }
  messages?: ChatMessage[]
  quantize?: string
  draft_quantize?: string
  requires?: string
  capabilities?: string[]
  stream?: boolean
}
type StatusResponse = { status?: string }
type CopyRequest = { source: string; destination: string }
type PullRequest = { model: string; insecure?: boolean; stream?: boolean }
type PushRequest = { model: string; insecure?: boolean; stream?: boolean }
type DeleteRequest = { model: string }
type VersionResponse = { version?: string }
type UsageMetrics = {
  request_count: number
  usage_usd?: number
  input_tokens?: number
  cached_input_tokens?: number
  output_tokens?: number
}
type UsageGroup = UsageMetrics & { model: string }
type UsageSummary = UsageMetrics & { groups?: UsageGroup[]; remainder?: UsageMetrics }
type UsageBucket = UsageSummary & { from: string; until: string; partial?: boolean }
type UsageResponse = {
  range: '24h' | '7d' | '30d'
  scope: 'self' | 'team'
  granularity: 'hour' | 'day'
  group_by?: 'model'
  from: string
  until: string
  totals: UsageSummary
  buckets: UsageBucket[]
}
type IncludedBalance = {
  balance_usd: number
  allowance_usd: number
  period: { from: string; until: string }
}
type LegacyBalanceLimit = { remaining_percent: number; resets_at: string }
type LegacyIncludedBalance = { session: LegacyBalanceLimit; weekly: LegacyBalanceLimit }
type BalanceResponse = {
  included: IncludedBalance | LegacyIncludedBalance
  purchased: { balance_usd: number }
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v1/systemone': {
      $post:
        | {
            input: { json: SystemOneRequest }
            output: SystemOneResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SystemOneRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: SystemOneRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { json: SystemOneRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 402
          }
        | {
            input: { json: SystemOneRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { json: SystemOneRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: SystemOneRequest }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/api/generate': {
      $post:
        | {
            input: { json: GenerateRequest }
            output: GenerateResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: GenerateRequest }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/chat': {
      $post:
        | { input: { json: ChatRequest }; output: ChatResponse; outputFormat: 'json'; status: 200 }
        | { input: { json: ChatRequest }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/embed': {
      $post: {
        input: { json: EmbedRequest }
        output: EmbedResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/tags': { $get: { input: {}; output: ListResponse; outputFormat: 'json'; status: 200 } }
  } & {
    '/api/ps': { $get: { input: {}; output: PsResponse; outputFormat: 'json'; status: 200 } }
  } & {
    '/api/show': {
      $post: {
        input: { json: ShowRequest }
        output: ShowResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/api/create': {
      $post:
        | {
            input: { json: CreateRequest }
            output: StatusResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: CreateRequest }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/blobs/:digest': {
      $head:
        | { input: { param: { digest: string } }; output: {}; outputFormat: string; status: 200 }
        | {
            input: { param: { digest: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { digest: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { digest: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
      $post:
        | { input: { param: { digest: string } }; output: {}; outputFormat: string; status: 200 }
        | { input: { param: { digest: string } }; output: {}; outputFormat: string; status: 201 }
        | {
            input: { param: { digest: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { digest: string } }
            output: ErrorResponse
            outputFormat: 'json'
            status: 500
          }
    }
  } & {
    '/api/copy': {
      $post:
        | {
            input: { json: CopyRequest }
            output: StatusResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: CopyRequest }; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: { json: CopyRequest }; output: ErrorResponse; outputFormat: 'json'; status: 404 }
    }
  } & {
    '/api/pull': {
      $post:
        | {
            input: { json: PullRequest }
            output: StatusResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: PullRequest }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/push': {
      $post:
        | {
            input: { json: PushRequest }
            output: StatusResponse
            outputFormat: 'json'
            status: 200
          }
        | { input: { json: PushRequest }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/delete': {
      $delete: { input: { json: DeleteRequest }; output: {}; outputFormat: string; status: 200 }
    }
  } & {
    '/api/version': {
      $get: { input: {}; output: VersionResponse; outputFormat: 'json'; status: 200 }
    }
  } & {
    '/api/usage': {
      $get:
        | {
            input: {
              query: { range?: '24h' | '7d' | '30d'; scope?: 'self' | 'team'; group_by?: 'model' }
            }
            output: UsageResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: { range?: '24h' | '7d' | '30d'; scope?: 'self' | 'team'; group_by?: 'model' }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: { range?: '24h' | '7d' | '30d'; scope?: 'self' | 'team'; group_by?: 'model' }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: { range?: '24h' | '7d' | '30d'; scope?: 'self' | 'team'; group_by?: 'model' }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: { range?: '24h' | '7d' | '30d'; scope?: 'self' | 'team'; group_by?: 'model' }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: { range?: '24h' | '7d' | '30d'; scope?: 'self' | 'team'; group_by?: 'model' }
            }
            output: ErrorResponse
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/api/balance': {
      $get:
        | { input: {}; output: BalanceResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 400 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 401 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 403 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 429 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 503 }
    }
  },
  '/'
>
export default routes
