type InputIdsInput = number[] | number[][]
type DecodeRequestInput = { ids: InputIdsInput; skip_special_tokens?: boolean }
type DecodeResponse = string[]
type ErrorType = 'Unhealthy' | 'Backend' | 'Overloaded' | 'Validation' | 'Tokenizer' | 'Empty'
type ErrorResponse = { error: string; error_type: ErrorType }
type InputTypeInput = string | number[]
type InputInput = InputTypeInput | InputTypeInput[]
type TruncationDirectionInput = 'Left' | 'Right'
type EmbedRequestInput = {
  dimensions?: number | null
  inputs: InputInput
  normalize?: boolean
  prompt_name?: string | null
  truncate?: boolean | null
  truncation_direction?: TruncationDirectionInput
}
type EmbedResponse = number[][]
type EmbedAllRequestInput = {
  inputs: InputInput
  prompt_name?: string | null
  truncate?: boolean | null
  truncation_direction?: TruncationDirectionInput
}
type EmbedAllResponse = number[][][]
type EmbedSparseRequestInput = {
  inputs: InputInput
  prompt_name?: string | null
  truncate?: boolean | null
  truncation_direction?: TruncationDirectionInput
}
type SparseValue = { index: number; value: number }
type EmbedSparseResponse = SparseValue[][]
type ClassifierModel = { id2label: { [key: string]: string }; label2id: { [key: string]: number } }
type EmbeddingModel = { pooling: string }
type ModelType =
  | { classifier: ClassifierModel }
  | { embedding: EmbeddingModel }
  | { reranker: ClassifierModel }
type Info = {
  auto_truncate: boolean
  docker_label?: (string | null) | undefined
  max_batch_requests?: (number | null) | undefined
  max_batch_tokens: number
  max_client_batch_size: number
  max_concurrent_requests: number
  max_input_length: number
  model_dtype: string
  model_id: string
  model_sha?: (string | null) | undefined
  model_type: ModelType
  served_model_name: string
  sha?: (string | null) | undefined
  tokenization_workers: number
  version: string
}
type PredictInputInput = string | string[] | (string[] | string[])[]
type PredictRequestInput = {
  inputs: PredictInputInput
  raw_scores?: boolean
  truncate?: boolean | null
  truncation_direction?: TruncationDirectionInput
}
type Prediction = { label: string; score: number }
type PredictResponse = Prediction[] | Prediction[][]
type RerankRequestInput = {
  query: string
  raw_scores?: boolean
  return_text?: boolean
  texts: string[]
  truncate?: boolean | null
  truncation_direction?: TruncationDirectionInput
}
type Rank = { index: number; score: number; text?: (string | null) | undefined }
type RerankResponse = Rank[]
type SimilarityInputInput = { sentences: string[]; source_sentence: string }
type SimilarityParametersInput = {
  prompt_name?: string | null
  truncate?: boolean | null
  truncation_direction?: TruncationDirectionInput
}
type SimilarityRequestInput = {
  inputs: SimilarityInputInput
  parameters?: SimilarityParametersInput | null
}
type SimilarityResponse = number[]
type TokenizeInputInput = string | string[]
type TokenizeRequestInput = {
  add_special_tokens?: boolean
  inputs: TokenizeInputInput
  prompt_name?: string | null
}
type SimpleToken = {
  id: number
  special: boolean
  start?: (number | null) | undefined
  stop?: (number | null) | undefined
  text: string
}
type TokenizeResponse = SimpleToken[][]
type EncodingFormatInput = 'float' | 'base64'
type OpenAICompatRequestInput = {
  dimensions?: number | null
  encoding_format?: EncodingFormatInput
  input: InputInput
  model?: string | null
  user?: string | null
}
type Embedding = number[] | string
type OpenAICompatEmbedding = { embedding: Embedding; index: number; object: string }
type OpenAICompatUsage = { prompt_tokens: number; total_tokens: number }
type OpenAICompatResponse = {
  data: OpenAICompatEmbedding[]
  model: string
  object: string
  usage: OpenAICompatUsage
}
type OpenAICompatErrorResponse = { code: number; error_type: ErrorType; message: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  {
    '/decode': {
      $post:
        | {
            input: { json: DecodeRequestInput }
            output: DecodeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: DecodeRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: DecodeRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: DecodeRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/embed': {
      $post:
        | {
            input: { json: EmbedRequestInput }
            output: EmbedResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EmbedRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: EmbedRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: EmbedRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: EmbedRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { json: EmbedRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/embed_all': {
      $post:
        | {
            input: { json: EmbedAllRequestInput }
            output: EmbedAllResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EmbedAllRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: EmbedAllRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: EmbedAllRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: EmbedAllRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { json: EmbedAllRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/embed_sparse': {
      $post:
        | {
            input: { json: EmbedSparseRequestInput }
            output: EmbedSparseResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: EmbedSparseRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: EmbedSparseRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: EmbedSparseRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: EmbedSparseRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { json: EmbedSparseRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/health': {
      $get:
        | { input: {}; output: {}; outputFormat: string; status: 200 }
        | { input: {}; output: ErrorResponse; outputFormat: 'json'; status: 503 }
    }
  } & { '/info': { $get: { input: {}; output: Info; outputFormat: 'json'; status: 200 } } } & {
    '/metrics': { $get: { input: {}; output: string; outputFormat: 'text'; status: 200 } }
  } & {
    '/predict': {
      $post:
        | {
            input: { json: PredictRequestInput }
            output: PredictResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: PredictRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: PredictRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: PredictRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: PredictRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { json: PredictRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/rerank': {
      $post:
        | {
            input: { json: RerankRequestInput }
            output: RerankResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: RerankRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: RerankRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: RerankRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: RerankRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { json: RerankRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/similarity': {
      $post:
        | {
            input: { json: SimilarityRequestInput }
            output: SimilarityResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: SimilarityRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: SimilarityRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: SimilarityRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: SimilarityRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { json: SimilarityRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 429
          }
    }
  } & {
    '/tokenize': {
      $post:
        | {
            input: { json: TokenizeRequestInput }
            output: TokenizeResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: TokenizeRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: TokenizeRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: TokenizeRequestInput }
            output: ErrorResponse
            outputFormat: 'json'
            status: 422
          }
    }
  } & {
    '/v1/embeddings': {
      $post:
        | {
            input: { json: OpenAICompatRequestInput }
            output: OpenAICompatResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { json: OpenAICompatRequestInput }
            output: OpenAICompatErrorResponse
            outputFormat: 'json'
            status: 400
          }
        | {
            input: { json: OpenAICompatRequestInput }
            output: OpenAICompatErrorResponse
            outputFormat: 'json'
            status: 413
          }
        | {
            input: { json: OpenAICompatRequestInput }
            output: OpenAICompatErrorResponse
            outputFormat: 'json'
            status: 422
          }
        | {
            input: { json: OpenAICompatRequestInput }
            output: OpenAICompatErrorResponse
            outputFormat: 'json'
            status: 424
          }
        | {
            input: { json: OpenAICompatRequestInput }
            output: OpenAICompatErrorResponse
            outputFormat: 'json'
            status: 429
          }
    }
  },
  '/'
>
export default routes
