import { createRoute, z } from '@hono/zod-openapi'

type TensorDataType = (TensorDataType | number | string | boolean)[]

const MetadataServerResponseSchema = z
  .object({ name: z.string(), version: z.string(), extensions: z.array(z.string()) })
  .openapi({
    title: 'metadata_server_response',
    description: '',
    'x-examples': {},
    required: ['name', 'version', 'extensions'],
  })
  .openapi('MetadataServerResponse')

const MetadataServerErrorResponseSchema = z
  .object({ error: z.string() })
  .openapi({ title: 'metadata_server_error_response', required: ['error'] })
  .openapi('MetadataServerErrorResponse')

const MetadataTensorSchema = z
  .object({ name: z.string(), datatype: z.string(), shape: z.array(z.int()) })
  .openapi({ title: 'metadata_tensor', required: ['name', 'datatype', 'shape'] })
  .openapi('MetadataTensor')

const MetadataModelResponseSchema = z
  .object({
    name: z.string(),
    versions: z.array(z.string()).exactOptional(),
    platform: z.string(),
    inputs: z.array(MetadataTensorSchema).exactOptional(),
    outputs: z.array(MetadataTensorSchema).exactOptional(),
    properties: z.record(z.string(), z.string()).exactOptional(),
  })
  .openapi({ title: 'metadata_model_response', required: ['name', 'platform'] })
  .openapi('MetadataModelResponse')

const MetadataModelErrorResponseSchema = z
  .object({ error: z.string() })
  .openapi({ title: 'metadata_model_error_response', required: ['error'] })
  .openapi('MetadataModelErrorResponse')

const ParametersSchema = z
  .looseObject({})
  .openapi({ title: 'parameters', 'x-examples': {} })
  .openapi('Parameters')

const TensorDataSchema: z.ZodType<TensorDataType> = z
  .lazy(() =>
    z
      .array(z.union([TensorDataSchema, z.number(), z.string(), z.boolean()]))
      .openapi({ title: 'tensor_data' }),
  )
  .openapi('TensorData')

const RequestInputSchema = z
  .object({
    name: z.string(),
    shape: z.array(z.int()),
    datatype: z.string(),
    parameters: ParametersSchema.exactOptional(),
    data: TensorDataSchema,
  })
  .openapi({ title: 'request_input', required: ['name', 'shape', 'datatype', 'data'] })
  .openapi('RequestInput')

const RequestOutputSchema = z
  .object({ name: z.string(), parameters: ParametersSchema.exactOptional() })
  .openapi({ title: 'request_output', required: ['name'] })
  .openapi('RequestOutput')

const InferenceRequestSchema = z
  .object({
    id: z.string().exactOptional(),
    parameters: ParametersSchema.exactOptional(),
    inputs: z.array(RequestInputSchema),
    outputs: z.array(RequestOutputSchema).exactOptional(),
  })
  .openapi({
    title: 'inference_request',
    'x-examples': {
      'Example 1': {
        id: '42',
        inputs: [
          { name: 'input0', shape: [2, 2], datatype: 'UINT32', data: [1, 2, 3, 4] },
          { name: 'input1', shape: [3], datatype: 'BOOL', data: [true] },
        ],
        outputs: [{ name: 'output0' }],
      },
      'Example 2': {
        id: '42',
        outputs: [
          { name: 'output0', shape: [3, 2], datatype: 'FP32', data: [1, 1.1, 2, 2.1, 3, 3.1] },
        ],
      },
    },
    required: ['inputs'],
  })
  .openapi('InferenceRequest')

const ResponseOutputSchema = z
  .object({
    name: z.string(),
    shape: z.array(z.int()),
    datatype: z.string(),
    parameters: ParametersSchema.exactOptional(),
    data: TensorDataSchema,
  })
  .openapi({ title: 'response_output', required: ['name', 'shape', 'datatype', 'data'] })
  .openapi('ResponseOutput')

const InferenceResponseSchema = z
  .object({
    model_name: z.string(),
    model_version: z.string().exactOptional(),
    id: z.string().exactOptional(),
    parameters: ParametersSchema.exactOptional(),
    outputs: z.array(ResponseOutputSchema),
  })
  .openapi({ title: 'inference_response', required: ['model_name', 'outputs'] })
  .openapi('InferenceResponse')

const InferenceErrorResponseSchema = z
  .object({ error: z.string().exactOptional() })
  .openapi({ title: 'inference_error_response', required: [] })
  .openapi('InferenceErrorResponse')

export const getV2HealthLiveRoute = createRoute({
  method: 'get',
  path: '/v2/health/live',
  summary: 'Server Live',
  description:
    'The “server live” API indicates if the inference server is able to receive and respond to metadata and inference requests. The “server live” API can be used directly to implement the Kubernetes livenessProbe.',
  operationId: 'get-v2-health-live',
  responses: { 200: { description: 'OK' } },
})

export const getV2HealthReadyRoute = createRoute({
  method: 'get',
  path: '/v2/health/ready',
  tags: [],
  summary: 'Server Ready',
  description:
    'The “server ready” health API indicates if all the models are ready for inferencing. The “server ready” health API can be used directly to implement the Kubernetes readinessProbe.',
  operationId: 'get-v2-health-ready',
  responses: { 200: { description: 'OK' } },
})

export const getV2ModelsMODELNAMEVersionsMODELVERSIONReadyRoute = createRoute({
  method: 'get',
  path: '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/ready',
  tags: [],
  summary: 'Model Ready',
  description:
    'The “model ready” health API indicates if a specific model is ready for inferencing. The model name and (optionally) version must be available in the URL. If a version is not provided the server may choose a version based on its own policies.',
  operationId: 'get-v2-models-$-modelName-versions-$-modelVersion-ready',
  request: {
    params: z.object({
      MODEL_NAME: z
        .string()
        .openapi({
          param: { schema: { type: 'string' }, name: 'MODEL_NAME', in: 'path', required: true },
        }),
      MODEL_VERSION: z
        .string()
        .openapi({
          param: { schema: { type: 'string' }, name: 'MODEL_VERSION', in: 'path', required: true },
        }),
    }),
  },
  responses: { 200: { description: 'OK' } },
})

export const getV2IndexRoute = createRoute({
  method: 'get',
  path: '/v2/',
  tags: [],
  summary: 'Server Metadata',
  description:
    'The server metadata endpoint provides information about the server. A server metadata request is made with an HTTP GET to a server metadata endpoint. In the corresponding response the HTTP body contains the [Server Metadata Response JSON Object](#server-metadata-response-json-object) or the [Server Metadata Response JSON Error Object](#server-metadata-response-json-error-object).',
  operationId: 'get-v2',
  responses: {
    200: {
      description: 'OK',
      content: { 'application/json': { schema: MetadataServerResponseSchema } },
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: MetadataServerErrorResponseSchema } },
    },
  },
})

export const getV2ModelsMODELNAMEVersionsMODELVERSIONRoute = createRoute({
  method: 'get',
  path: '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}',
  tags: [],
  summary: 'Model Metadata',
  description:
    'The per-model metadata endpoint provides information about a model. A model metadata request is made with an HTTP GET to a model metadata endpoint. In the corresponding response the HTTP body contains the [Model Metadata Response JSON Object](#model-metadata-response-json-object) or the [Model Metadata Response JSON Error Object](#model-metadata-response-json-error-object). The model name and (optionally) version must be available in the URL. If a version is not provided the server may choose a version based on its own policies or return an error.',
  operationId: 'get-v2-models-$-modelName-versions-$-modelVersion',
  request: {
    params: z.object({
      MODEL_NAME: z
        .string()
        .openapi({
          param: { schema: { type: 'string' }, name: 'MODEL_NAME', in: 'path', required: true },
        }),
      MODEL_VERSION: z
        .string()
        .openapi({
          param: { schema: { type: 'string' }, name: 'MODEL_VERSION', in: 'path', required: true },
        }),
    }),
  },
  responses: {
    200: {
      description: 'OK',
      content: { 'application/json': { schema: MetadataModelResponseSchema } },
    },
  },
})

export const postV2ModelsMODELNAMEVersionsMODELVERSIONInferRoute = createRoute({
  method: 'post',
  path: '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/infer',
  summary: 'Inference',
  description:
    'An inference request is made with an HTTP POST to an inference endpoint. In the request the HTTP body contains the [Inference Request JSON Object](#inference-request-json-object). In the corresponding response the HTTP body contains the [Inference Response JSON Object](#inference-response-json-object) or [Inference Response JSON Error Object](#inference-response-json-error-object). See [Inference Request Examples](#inference-request-examples) for some example HTTP/REST requests and responses.',
  operationId: 'post-v2-models-$-MODEL_NAME-versions-$-MODEL_VERSION-infer',
  request: {
    params: z.object({
      MODEL_NAME: z
        .string()
        .openapi({
          param: { schema: { type: 'string' }, name: 'MODEL_NAME', in: 'path', required: true },
        }),
      MODEL_VERSION: z
        .string()
        .openapi({
          param: { schema: { type: 'string' }, name: 'MODEL_VERSION', in: 'path', required: true },
        }),
    }),
    body: { content: { 'application/json': { schema: InferenceRequestSchema } } },
  },
  responses: {
    200: {
      description: 'OK',
      content: { 'application/json': { schema: InferenceResponseSchema } },
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: InferenceErrorResponseSchema } },
    },
  },
})
