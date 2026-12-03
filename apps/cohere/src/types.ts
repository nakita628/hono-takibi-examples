type ChatRole = 'CHATBOT' | 'SYSTEM' | 'USER' | 'TOOL'
type ToolCall = { name: string; parameters: { [key: string]: unknown } }
type ChatMessage = { role: ChatRole; message: string; tool_calls?: ToolCall[] }
type ToolResult = { call: ToolCall; outputs: { [key: string]: unknown }[] }
type ChatToolMessage = { role: ChatRole; tool_results?: ToolResult[] }
type Message = ChatMessage | ChatToolMessage
type ChatConnector = {
  id: string
  user_access_token?: string
  continue_on_failure?: boolean
  options?: { [key: string]: unknown }
}
type ChatDocument = { id?: string }
type Tool = {
  name: string
  description: string
  parameter_definitions?: {
    [key: string]: { description?: string; type: string; required?: boolean }
  }
}
type ResponseFormatType = 'text' | 'json_object'
type ChatTextResponseFormat = { type: ResponseFormatType }
type JSONResponseFormat = { type: ResponseFormatType; schema?: { [key: string]: unknown } }
type ResponseFormat = ChatTextResponseFormat | JSONResponseFormat
type ChatCitation = {
  start: number
  end: number
  text: string
  document_ids: string[]
  type?: 'TEXT_CONTENT' | 'PLAN'
}
type ChatSearchQuery = { text: string; generation_id: string }
type ChatSearchResultConnector = { id: string }
type ChatSearchResult = {
  search_query?: ChatSearchQuery
  connector: ChatSearchResultConnector
  document_ids: string[]
  error_message?: string
  continue_on_failure?: boolean
}
type FinishReason =
  | 'COMPLETE'
  | 'STOP_SEQUENCE'
  | 'ERROR'
  | 'ERROR_TOXIC'
  | 'ERROR_LIMIT'
  | 'USER_CANCEL'
  | 'MAX_TOKENS'
  | 'TIMEOUT'
type ApiMeta = {
  api_version?: { version: string; is_deprecated?: boolean; is_experimental?: boolean }
  billed_units?: {
    images?: number
    input_tokens?: number
    image_tokens?: number
    text_tokens?: number
    output_tokens?: number
    search_units?: number
    classifications?: number
    pages?: number
  }
  tokens?: { input_tokens?: number; output_tokens?: number }
  cached_tokens?: number
  warnings?: string[]
}
type NonStreamedChatResponse = {
  text: string
  generation_id?: string
  response_id?: string
  citations?: ChatCitation[]
  documents?: ChatDocument[]
  is_search_required?: boolean
  search_queries?: ChatSearchQuery[]
  search_results?: ChatSearchResult[]
  finish_reason?: FinishReason
  tool_calls?: ToolCall[]
  chat_history?: Message[]
  meta?: ApiMeta
}
type ChatStreamEvent = {
  event_type:
    | 'stream-start'
    | 'search-queries-generation'
    | 'search-results'
    | 'text-generation'
    | 'citation-generation'
    | 'stream-end'
    | 'debug'
}
type ChatStreamStartEvent = ChatStreamEvent & { generation_id: string }
type ChatSearchQueriesGenerationEvent = ChatStreamEvent & { search_queries: ChatSearchQuery[] }
type ChatSearchResultsEvent = ChatStreamEvent & {
  search_results?: ChatSearchResult[]
  documents?: ChatDocument[]
}
type ChatTextGenerationEvent = ChatStreamEvent & { text: string }
type ChatCitationGenerationEvent = ChatStreamEvent & { citations: ChatCitation[] }
type ChatToolCallsGenerationEvent = ChatStreamEvent & { text?: string; tool_calls: ToolCall[] }
type ChatStreamEndEvent = ChatStreamEvent & {
  finish_reason: 'COMPLETE' | 'ERROR_LIMIT' | 'MAX_TOKENS' | 'ERROR' | 'ERROR_TOXIC'
  response: NonStreamedChatResponse
}
type ToolCallDelta = { name?: string; index?: number; parameters?: string; text?: string }
type ChatToolCallsChunkEvent = ChatStreamEvent & { tool_call_delta: ToolCallDelta; text?: string }
type ChatDebugEvent = ChatStreamEvent & { prompt?: string }
type StreamedChatResponse =
  | ChatStreamStartEvent
  | ChatSearchQueriesGenerationEvent
  | ChatSearchResultsEvent
  | ChatTextGenerationEvent
  | ChatCitationGenerationEvent
  | ChatToolCallsGenerationEvent
  | ChatStreamEndEvent
  | ChatToolCallsChunkEvent
  | ChatDebugEvent
type ChatTextContent = { type: 'text'; text: string }
type ContentType = 'text' | 'image_url'
type ImageUrl = { url: string; detail?: 'auto' | 'low' | 'high' }
type ImageContent = { type: ContentType; image_url: ImageUrl }
type Content = ChatTextContent | ImageContent
type UserMessageV2 = { role: 'user'; content: string | Content[] }
type ToolCallV2 = { id: string; type: 'function'; function?: { name?: string; arguments?: string } }
type ChatThinkingContent = { type: 'thinking'; thinking: string }
type ChatToolSource = { id?: string; tool_output?: { [key: string]: unknown } }
type ChatDocumentSource = { id?: string; document?: { [key: string]: unknown } }
type Source = ChatToolSource | ChatDocumentSource
type CitationType = 'TEXT_CONTENT' | 'THINKING_CONTENT' | 'PLAN'
type Citation = {
  start?: number
  end?: number
  text?: string
  sources?: Source[]
  content_index?: number
  type?: CitationType
}
type AssistantMessageV2 = {
  role: 'assistant'
  tool_calls?: ToolCallV2[]
  tool_plan?: string
  content?: string | (ChatTextContent | ChatThinkingContent)[]
  citations?: Citation[]
}
type SystemMessageV2 = { role: 'system'; content: string | ChatTextContent[] }
type Document = { data: { [key: string]: unknown }; id?: string }
type DocumentContent = { type: 'document'; document: Document }
type ToolContent = ChatTextContent | DocumentContent
type ToolMessageV2 = { role: 'tool'; tool_call_id: string; content: string | ToolContent[] }
type ChatMessageV2 = UserMessageV2 | AssistantMessageV2 | SystemMessageV2 | ToolMessageV2
type ChatMessages = ChatMessageV2[]
type ToolV2 = {
  type: 'function'
  function?: { name: string; description?: string; parameters: { [key: string]: unknown } }
}
type CitationOptions = { mode?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF' }
type ResponseFormatTypeV2 = 'text' | 'json_object'
type ChatTextResponseFormatV2 = { type: ResponseFormatTypeV2 }
type JsonResponseFormatV2 = { type: ResponseFormatTypeV2; json_schema?: { [key: string]: unknown } }
type ResponseFormatV2 = ChatTextResponseFormatV2 | JsonResponseFormatV2
type Thinking = { type: 'enabled' | 'disabled'; token_budget?: number }
type ChatFinishReason =
  | 'COMPLETE'
  | 'STOP_SEQUENCE'
  | 'MAX_TOKENS'
  | 'TOOL_CALL'
  | 'ERROR'
  | 'TIMEOUT'
type AssistantMessageResponse = {
  role: 'assistant'
  tool_calls?: ToolCallV2[]
  tool_plan?: string
  content?: (ChatTextContent | ChatThinkingContent)[]
  citations?: Citation[]
}
type Usage = {
  billed_units?: {
    input_tokens?: number
    output_tokens?: number
    search_units?: number
    classifications?: number
  }
  tokens?: { input_tokens?: number; output_tokens?: number }
  cached_tokens?: number
}
type LogprobItem = { text?: string; token_ids: number[]; logprobs?: number[] }
type ChatResponseV2 = {
  id: string
  finish_reason: ChatFinishReason
  message: AssistantMessageResponse
  usage?: Usage
  logprobs?: LogprobItem[]
}
type ChatStreamEventType = {
  type:
    | 'message-start'
    | 'content-start'
    | 'content-delta'
    | 'content-end'
    | 'tool-call-start'
    | 'tool-call-delta'
    | 'tool-call-end'
    | 'tool-plan-delta'
    | 'citation-start'
    | 'citation-end'
    | 'message-end'
}
type ChatMessageStartEvent = ChatStreamEventType & {
  id?: string
  delta?: { message?: { role?: 'assistant' } }
}
type ChatContentStartEvent = ChatStreamEventType & {
  index?: number
  delta?: {
    message?: { content?: { thinking?: string; text?: string; type?: 'text' | 'thinking' } }
  }
}
type ChatContentDeltaEvent = ChatStreamEventType & {
  index?: number
  delta?: { message?: { content?: { thinking?: string; text?: string } } }
  logprobs?: LogprobItem
}
type ChatContentEndEvent = ChatStreamEventType & { index?: number }
type ChatToolPlanDeltaEvent = ChatStreamEventType & { delta?: { message?: { tool_plan?: string } } }
type ChatToolCallStartEvent = ChatStreamEventType & {
  index?: number
  delta?: { message?: { tool_calls?: ToolCallV2 } }
}
type ChatToolCallDeltaEvent = ChatStreamEventType & {
  index?: number
  delta?: { message?: { tool_calls?: { function?: { arguments?: string } } } }
}
type ChatToolCallEndEvent = ChatStreamEventType & { index?: number }
type ChatMessageEndEvent = ChatStreamEventType & {
  id?: string
  delta?: { error?: string; finish_reason?: ChatFinishReason; usage?: Usage }
}
type StreamedChatResponseV2 =
  | ChatMessageStartEvent
  | ChatContentStartEvent
  | ChatContentDeltaEvent
  | ChatContentEndEvent
  | ChatToolPlanDeltaEvent
  | ChatToolCallStartEvent
  | ChatToolCallDeltaEvent
  | ChatToolCallEndEvent
  | ChatMessageEndEvent
  | ChatDebugEvent
type ParseDocument = { type: 'image_url'; image_url: string }
type ParseOutputFormat = 'blocks' | 'markdown'
type ParseTextBlock = { content: string }
type ParseTextContentBlock = { type: 'text'; text: ParseTextBlock }
type ParseImageCategory = 'other' | 'flowchart' | 'logo' | 'signature'
type ParseBoundingBox = {
  top_left_x: number
  top_left_y: number
  bottom_right_x: number
  bottom_right_y: number
}
type ParseBoundingBoxNormalized = {
  top_left_x: number
  top_left_y: number
  bottom_right_x: number
  bottom_right_y: number
}
type ParseImageBlock = {
  id: string
  description: string
  category: ParseImageCategory
  bounding_box: ParseBoundingBox
  bounding_box_normalized: ParseBoundingBoxNormalized
}
type ParseImageContentBlock = { type: 'image'; image: ParseImageBlock }
type ParseTableContentType = 'html'
type ParseTableBlock = {
  type: ParseTableContentType
  html: string
  title?: string
  description?: string
  bounding_box: ParseBoundingBox
  bounding_box_normalized: ParseBoundingBoxNormalized
}
type ParseTableContentBlock = { type: 'table'; table: ParseTableBlock }
type ParseBlock = ParseTextContentBlock | ParseImageContentBlock | ParseTableContentBlock
type ParseBlocksPageVariant = { index: number; type: 'blocks'; blocks: ParseBlock[] }
type ParseMarkdownPage = { content: string; images?: ParseImageBlock[] }
type ParseMarkdownPageVariant = { index: number; type: 'markdown'; markdown: ParseMarkdownPage }
type ParsePage = ParseBlocksPageVariant | ParseMarkdownPageVariant
type ParseResponse = {
  id: string
  pages: ParsePage[]
  meta?: ApiMeta
  finish_reason?: ChatFinishReason
}
type SingleGeneration = {
  id: string
  text: string
  index?: number
  likelihood?: number
  token_likelihoods?: { token: string; likelihood: number }[]
}
type Generation = { id: string; prompt?: string; generations: SingleGeneration[]; meta?: ApiMeta }
type GenerateStreamEvent = { event_type: 'text-generation' | 'stream-end' | 'stream-error' }
type GenerateStreamText = GenerateStreamEvent & {
  text: string
  index?: number
  is_finished: boolean
}
type SingleGenerationInStream = {
  id: string
  text: string
  index?: number
  finish_reason: FinishReason
}
type GenerateStreamEnd = GenerateStreamEvent & {
  is_finished: boolean
  finish_reason?: FinishReason
  response: { id: string; prompt?: string; generations?: SingleGenerationInStream[] }
}
type GenerateStreamError = GenerateStreamEvent & {
  index?: number
  is_finished: boolean
  finish_reason: FinishReason
  err: string
}
type GenerateStreamedResponse = GenerateStreamText | GenerateStreamEnd | GenerateStreamError
type EmbedInputType = 'search_document' | 'search_query' | 'classification' | 'clustering' | 'image'
type EmbeddingType = 'float' | 'int8' | 'uint8' | 'binary' | 'ubinary' | 'base64'
type Image = { width: number; height: number; format: string; bit_depth: number }
type EmbedFloatsResponse = {
  response_type?: 'embeddings_floats' | 'embeddings_by_type'
  id: string
  embeddings: number[][]
  texts: string[]
  images?: Image[]
  meta?: ApiMeta
}
type EmbedByTypeResponse = {
  response_type?: 'embeddings_floats' | 'embeddings_by_type'
  id: string
  embeddings: {
    float?: number[][]
    int8?: number[][]
    uint8?: number[][]
    binary?: number[][]
    ubinary?: number[][]
    base64?: string[]
  }
  texts?: string[]
  images?: Image[]
  meta?: ApiMeta
}
type EmbedContentType = 'text' | 'image_url'
type EmbedImageUrl = { url: string }
type EmbedImage = { type?: EmbedContentType; image_url?: EmbedImageUrl }
type EmbedText = { type?: EmbedContentType; text?: string }
type EmbedContent = EmbedImage | EmbedText
type EmbedInput = { content: EmbedContent[] }
type BatchStatus =
  | 'BATCH_STATUS_UNSPECIFIED'
  | 'BATCH_STATUS_QUEUED'
  | 'BATCH_STATUS_IN_PROGRESS'
  | 'BATCH_STATUS_CANCELING'
  | 'BATCH_STATUS_COMPLETED'
  | 'BATCH_STATUS_FAILED'
  | 'BATCH_STATUS_CANCELED'
type Batch = {
  id?: string
  name: string
  creator_id?: string
  org_id?: string
  status?: BatchStatus
  created_at?: string
  updated_at?: string
  input_dataset_id: string
  output_dataset_id?: string
  input_tokens?: string
  output_tokens?: string
  model: string
  num_records?: number
  num_successful_records?: number
  num_failed_records?: number
  status_reason?: string
}
type ListBatchesResponse = { batches?: Batch[]; next_page_token?: string }
type BatchError = { message?: string }
type CreateBatchResponse = { batch: Batch }
type GetBatchResponse = { batch: Batch }
type CancelBatchResponse = { [key: string]: unknown }
type CreateEmbedJobRequest = {
  model: string
  dataset_id: string
  input_type: EmbedInputType
  name?: string
  embedding_types?: EmbeddingType[]
  truncate?: 'START' | 'END'
}
type CreateEmbedJobResponse = { job_id: string; meta?: ApiMeta }
type EmbedJob = {
  job_id: string
  name?: string
  status: 'processing' | 'complete' | 'cancelling' | 'cancelled' | 'failed'
  created_at: string
  input_dataset_id: string
  output_dataset_id?: string
  model: string
  truncate: 'START' | 'END'
  meta?: ApiMeta
}
type ListEmbedJobResponse = { embed_jobs?: EmbedJob[] }
type RerankDocument = { text: string }
type RerankRelevantSpans = { mode: 'enabled' | 'disabled'; threshold?: number; max_spans?: number }
type RerankRelevantSpanResponse = { start: number; end: number; score: number }
type ClassifyExample = { text?: string; label?: string }
type DatasetType =
  | 'embed-input'
  | 'embed-result'
  | 'cluster-result'
  | 'cluster-outliers'
  | 'reranker-finetune-input'
  | 'single-label-classification-finetune-input'
  | 'chat-finetune-input'
  | 'multi-label-classification-finetune-input'
  | 'batch-chat-input'
  | 'batch-openai-chat-input'
  | 'batch-embed-v2-input'
  | 'batch-chat-v2-input'
type DatasetValidationStatus =
  | 'unknown'
  | 'queued'
  | 'processing'
  | 'failed'
  | 'validated'
  | 'skipped'
type DatasetPart = {
  id: string
  name: string
  url?: string
  index?: number
  size_bytes?: number
  num_rows?: number
  original_url?: string
  samples?: string[]
}
type ParseInfo = { separator?: string; delimiter?: string }
type RerankerDataMetrics = {
  num_train_queries?: number
  num_train_relevant_passages?: number
  num_train_hard_negatives?: number
  num_eval_queries?: number
  num_eval_relevant_passages?: number
  num_eval_hard_negatives?: number
}
type ChatDataMetrics = { num_train_turns?: number; num_eval_turns?: number; preamble?: string }
type LabelMetric = { total_examples?: number; label?: string; samples?: string[] }
type ClassifyDataMetrics = { label_metrics?: LabelMetric[] }
type FinetuneDatasetMetrics = {
  trainable_token_count?: number
  total_examples?: number
  train_examples?: number
  train_size_bytes?: number
  eval_examples?: number
  eval_size_bytes?: number
  reranker_data_metrics?: RerankerDataMetrics
  chat_data_metrics?: ChatDataMetrics
  classify_data_metrics?: ClassifyDataMetrics
}
type Metrics = { finetune_dataset_metrics?: FinetuneDatasetMetrics }
type Dataset = {
  id: string
  name: string
  created_at: string
  updated_at: string
  dataset_type: DatasetType
  validation_status: DatasetValidationStatus
  validation_error?: string
  schema?: string
  required_fields?: string[]
  preserve_fields?: string[]
  dataset_parts?: DatasetPart[]
  validation_warnings?: string[]
  parse_info?: ParseInfo
  metrics?: Metrics
}
type ConnectorOAuth = {
  client_id?: string
  client_secret?: string
  authorize_url: string
  token_url: string
  scope?: string
}
type Connector = {
  id: string
  organization_id?: string
  name: string
  description?: string
  url?: string
  created_at: string
  updated_at: string
  excludes?: string[]
  auth_type?: string
  oauth?: ConnectorOAuth
  auth_status?: 'valid' | 'expired'
  active?: boolean
  continue_on_failure?: boolean
}
type ListConnectorsResponse = { connectors: Connector[]; total_count?: number }
type CreateConnectorOAuth = {
  client_id?: string
  client_secret?: string
  authorize_url?: string
  token_url?: string
  scope?: string
}
type AuthTokenType = 'bearer' | 'basic' | 'noscheme'
type CreateConnectorServiceAuth = { type: AuthTokenType; token: string }
type CreateConnectorRequest = {
  name: string
  description?: string
  url: string
  excludes?: string[]
  oauth?: CreateConnectorOAuth
  active?: boolean
  continue_on_failure?: boolean
  service_auth?: CreateConnectorServiceAuth
}
type CreateConnectorResponse = { connector: Connector }
type GetConnectorResponse = { connector: Connector }
type UpdateConnectorRequest = {
  name?: string
  url?: string
  excludes?: string[]
  oauth?: CreateConnectorOAuth
  active?: boolean
  continue_on_failure?: boolean
  service_auth?: CreateConnectorServiceAuth
}
type UpdateConnectorResponse = { connector: Connector }
type DeleteConnectorResponse = { [key: string]: unknown }
type OAuthAuthorizeResponse = { redirect_url?: string }
type CompatibleEndpoint =
  | 'chat'
  | 'embed'
  | 'classify'
  | 'summarize'
  | 'rerank'
  | 'rate'
  | 'generate'
type GetModelResponse = {
  name?: string
  is_deprecated?: boolean
  endpoints?: CompatibleEndpoint[]
  finetuned?: boolean
  context_length?: number
  tokenizer_url?: string
  default_endpoints?: CompatibleEndpoint[]
  features?: string[]
  sampling_defaults?: {
    temperature?: number
    k?: number
    p?: number
    frequency_penalty?: number
    presence_penalty?: number
    max_tokens_per_doc?: number
  }
}
type ListModelsResponse = { models: GetModelResponse[]; next_page_token?: string }
type BaseType =
  | 'BASE_TYPE_UNSPECIFIED'
  | 'BASE_TYPE_GENERATIVE'
  | 'BASE_TYPE_CLASSIFICATION'
  | 'BASE_TYPE_RERANK'
  | 'BASE_TYPE_CHAT'
type Strategy = 'STRATEGY_UNSPECIFIED' | 'STRATEGY_VANILLA' | 'STRATEGY_TFEW'
type BaseModel = { name?: string; version?: string; base_type: BaseType; strategy?: Strategy }
type LoraTargetModules =
  | 'LORA_TARGET_MODULES_UNSPECIFIED'
  | 'LORA_TARGET_MODULES_QV'
  | 'LORA_TARGET_MODULES_QKVO'
  | 'LORA_TARGET_MODULES_QKVO_FFN'
type Hyperparameters = {
  early_stopping_patience?: number
  early_stopping_threshold?: number
  train_batch_size?: number
  train_epochs?: number
  learning_rate?: number
  lora_alpha?: number
  lora_rank?: number
  lora_target_modules?: LoraTargetModules
}
type WandbConfig = { project: string; api_key: string; entity?: string }
type Settings = {
  base_model: BaseModel
  dataset_id: string
  hyperparameters?: Hyperparameters
  multi_label?: boolean
  wandb?: WandbConfig
}
type Status =
  | 'STATUS_UNSPECIFIED'
  | 'STATUS_FINETUNING'
  | 'STATUS_DEPLOYING_API'
  | 'STATUS_READY'
  | 'STATUS_FAILED'
  | 'STATUS_DELETED'
  | 'STATUS_TEMPORARILY_OFFLINE'
  | 'STATUS_PAUSED'
  | 'STATUS_QUEUED'
type FinetunedModel = {
  id?: string
  name: string
  creator_id?: string
  organization_id?: string
  settings: Settings
  status?: Status
  created_at?: string
  updated_at?: string
  completed_at?: string
  last_used?: string
}
type ListFinetunedModelsResponse = {
  finetuned_models?: FinetunedModel[]
  next_page_token?: string
  total_size?: number
}
type Error = { message?: string }
type CreateFinetunedModelResponse = { finetuned_model?: FinetunedModel }
type UpdateFinetunedModelResponse = { finetuned_model?: FinetunedModel }
type GetFinetunedModelResponse = { finetuned_model?: FinetunedModel }
type DeleteFinetunedModelResponse = { [key: string]: unknown }
type Event = { user_id?: string; status?: Status; created_at?: string }
type ListEventsResponse = { events?: Event[]; next_page_token?: string; total_size?: number }
type TrainingStepMetrics = {
  created_at?: string
  step_number?: number
  metrics?: { [key: string]: number }
}
type ListTrainingStepMetricsResponse = {
  step_metrics?: TrainingStepMetrics[]
  next_page_token?: string
}
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/v1/chat': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: NonStreamedChatResponse | StreamedChatResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string; Accepts?: 'text/event-stream' } } & {
              json: {
                message: string
                model?: string
                stream?: boolean
                preamble?: string
                chat_history?: Message[]
                conversation_id?: string
                prompt_truncation?: 'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'
                connectors?: ChatConnector[]
                search_queries_only?: boolean
                documents?: ChatDocument[]
                citation_quality?: 'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'
                temperature?: number
                max_tokens?: number
                max_input_tokens?: number
                k?: number
                p?: number
                seed?: number
                stop_sequences?: string[]
                frequency_penalty?: number
                presence_penalty?: number
                raw_prompting?: boolean
                tools?: Tool[]
                tool_results?: ToolResult[]
                force_single_step?: boolean
                response_format?: ResponseFormat
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'NONE'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v2/chat': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: ChatResponseV2 | StreamedChatResponseV2
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                stream?: boolean
                model: string
                messages: ChatMessages
                tools?: ToolV2[]
                strict_tools?: boolean
                documents?: (string | Document)[]
                citation_options?: CitationOptions
                response_format?: ResponseFormatV2
                safety_mode?: 'CONTEXTUAL' | 'STRICT' | 'OFF'
                max_tokens?: number
                stop_sequences?: string[]
                temperature?: number
                seed?: number
                frequency_penalty?: number
                presence_penalty?: number
                k?: number
                p?: number
                logprobs?: boolean
                tool_choice?: 'REQUIRED' | 'NONE'
                thinking?: Thinking
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v2/parse': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: ParseResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { model: string; document: ParseDocument; output_format?: ParseOutputFormat }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/generate': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: Generation
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: GenerateStreamedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                prompt: string
                model?: string
                num_generations?: number
                stream?: boolean
                max_tokens?: number
                truncate?: 'NONE' | 'START' | 'END'
                temperature?: number
                seed?: number
                preset?: string
                end_sequences?: string[]
                stop_sequences?: string[]
                k?: number
                p?: number
                frequency_penalty?: number
                presence_penalty?: number
                return_likelihoods?: 'GENERATION' | 'ALL' | 'NONE'
                raw_prompting?: boolean
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/embed': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: EmbedFloatsResponse | EmbedByTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model?: string
                input_type?: EmbedInputType
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v2/embed': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: EmbedByTypeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                texts?: string[]
                images?: string[]
                model: string
                input_type: EmbedInputType
                inputs?: EmbedInput[]
                max_tokens?: number
                output_dimension?: number
                embedding_types?: EmbeddingType[]
                truncate?: 'NONE' | 'START' | 'END'
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v2/audio/transcriptions': {
      $post:
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { text: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { form: { model: string; language: string; temperature?: number; file: File } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v2/batches': {
      $get:
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: ListBatchesResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: BatchError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: BatchError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: BatchError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: BatchError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: BatchError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: BatchError
            outputFormat: 'json'
            status: 503
          }
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: Batch }
            output: CreateBatchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: Batch }
            output: BatchError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: Batch }
            output: BatchError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: Batch }
            output: BatchError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: Batch }
            output: BatchError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: Batch }
            output: BatchError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: Batch }
            output: BatchError
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/batches/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: GetBatchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v2/batches/:id:cancel': {
      $post:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: CancelBatchResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: BatchError
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v1/embed-jobs': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: CreateEmbedJobResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateEmbedJobRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
      $get:
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: ListEmbedJobResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/embed-jobs/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: EmbedJob
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/embed-jobs/:id/cancel': {
      $post:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: {}
            outputFormat: string
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/rerank': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: {
              id?: string
              results: { document?: { text: string }; index: number; relevance_score: number }[]
              meta?: ApiMeta
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model?: string
                query: string
                documents: (string | RerankDocument)[]
                top_n?: number
                rank_fields?: string[]
                return_documents?: boolean
                max_chunks_per_doc?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v2/rerank': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: {
              id?: string
              results: {
                index: number
                relevance_score: number
                relevant_spans?: RerankRelevantSpanResponse[]
              }[]
              meta?: ApiMeta
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                model: string
                query: string
                documents: string[]
                top_n?: number
                max_tokens_per_doc?: number
                relevant_spans?: RerankRelevantSpans
                priority?: number
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/classify': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: {
              id: string
              classifications: {
                id: string
                input?: string
                prediction?: string
                predictions: string[]
                confidence?: number
                confidences: number[]
                labels: { [key: string]: { confidence?: number } }
                classification_type: 'single-label' | 'multi-label'
              }[]
              meta?: ApiMeta
            }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                inputs: string[]
                examples?: ClassifyExample[]
                model?: string
                preset?: string
                truncate?: 'NONE' | 'START' | 'END'
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/datasets': {
      $post:
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { id?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: {
              query: {
                name: string
                type: DatasetType
                keep_original_file?: string
                skip_malformed_input?: string
                keep_fields?: unknown
                optional_fields?: unknown
                text_separator?: string
                csv_delimiter?: string
              }
            } & { header: { 'X-Client-Name'?: string } } & {
              form: { data: File; eval_data?: File }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
      $get:
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { datasets?: Dataset[] }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: {
              query: {
                datasetType?: string
                before?: string
                after?: string
                limit?: unknown
                offset?: unknown
                validationStatus?: DatasetValidationStatus
              }
            } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/datasets/usage': {
      $get:
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { organization_usage?: number }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/datasets/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { dataset: Dataset }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { [key: string]: unknown }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/summarize': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { id?: string; summary?: string; meta?: ApiMeta }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: {
                text: string
                length?: 'short' | 'medium' | 'long'
                format?: 'paragraph' | 'bullets'
                model?: string
                extractiveness?: 'low' | 'medium' | 'high'
                temperature?: number
                additional_command?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/tokenize': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { tokens: number[]; token_strings: string[]; meta?: ApiMeta }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { text: string; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/detokenize': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { text: string; meta?: ApiMeta }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & {
              json: { tokens: number[]; model: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/connectors': {
      $get:
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: ListConnectorsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { query: { limit?: unknown; offset?: unknown } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: CreateConnectorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: CreateConnectorRequest }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/connectors/:id': {
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: GetConnectorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
      $patch:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: UpdateConnectorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: UpdateConnectorRequest
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: DeleteConnectorResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/connectors/:id/oauth/authorize': {
      $post:
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: OAuthAuthorizeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { id: string } } & { query: { after_token_redirect?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/models/:model': {
      $get:
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: GetModelResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { param: { model: string } } & { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/models': {
      $get:
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: ListModelsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: {
              query: {
                page_size?: unknown
                page_token?: string
                endpoint?: CompatibleEndpoint
                default_only?: string
              }
            }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/check-api-key': {
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { valid: boolean; organization_id?: string; owner_id?: string }
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 429
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 501
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 503
          }
        | {
            input: { header: { 'X-Client-Name'?: string } }
            output: { message?: string; id?: string }
            outputFormat: 'json'
            status: 504
          }
    }
  } & {
    '/v1/finetuning/finetuned-models': {
      $get:
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: ListFinetunedModelsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { query: { page_size?: unknown; page_token?: string; order_by?: string } } & {
              header: { 'X-Client-Name'?: string }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $post:
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: FinetunedModel }
            output: CreateFinetunedModelResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: FinetunedModel }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: FinetunedModel }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: FinetunedModel }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: FinetunedModel }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: FinetunedModel }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { header: { 'X-Client-Name'?: string } } & { json: FinetunedModel }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v1/finetuning/finetuned-models/:id': {
      $patch:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: {
                name: string
                creator_id?: string
                organization_id?: string
                settings: Settings
                status?: Status
                created_at?: string
                updated_at?: string
                completed_at?: string
                last_used?: string
              }
            }
            output: UpdateFinetunedModelResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: {
                name: string
                creator_id?: string
                organization_id?: string
                settings: Settings
                status?: Status
                created_at?: string
                updated_at?: string
                completed_at?: string
                last_used?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: {
                name: string
                creator_id?: string
                organization_id?: string
                settings: Settings
                status?: Status
                created_at?: string
                updated_at?: string
                completed_at?: string
                last_used?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: {
                name: string
                creator_id?: string
                organization_id?: string
                settings: Settings
                status?: Status
                created_at?: string
                updated_at?: string
                completed_at?: string
                last_used?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: {
                name: string
                creator_id?: string
                organization_id?: string
                settings: Settings
                status?: Status
                created_at?: string
                updated_at?: string
                completed_at?: string
                last_used?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: {
                name: string
                creator_id?: string
                organization_id?: string
                settings: Settings
                status?: Status
                created_at?: string
                updated_at?: string
                completed_at?: string
                last_used?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } } & {
              json: {
                name: string
                creator_id?: string
                organization_id?: string
                settings: Settings
                status?: Status
                created_at?: string
                updated_at?: string
                completed_at?: string
                last_used?: string
              }
            }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $get:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: GetFinetunedModelResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
      $delete:
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: DeleteFinetunedModelResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { id: string } } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v1/finetuning/finetuned-models/:finetuned_model_id/events': {
      $get:
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string; order_by?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: ListEventsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string; order_by?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string; order_by?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string; order_by?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string; order_by?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string; order_by?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string; order_by?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  } & {
    '/v1/finetuning/finetuned-models/:finetuned_model_id/training-step-metrics': {
      $get:
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: ListTrainingStepMetricsResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 401
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 403
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 404
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 500
          }
        | {
            input: { param: { finetuned_model_id: string } } & {
              query: { page_size?: unknown; page_token?: string }
            } & { header: { 'X-Client-Name'?: string } }
            output: Error
            outputFormat: 'json'
            status: 503
          }
    }
  },
  '/'
>
export default routes
