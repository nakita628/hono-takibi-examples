type MetadataServerResponse = { name: string; version: string; extensions: string[] }
type MetadataServerErrorResponse = { error: string }
type MetadataTensor = { name: string; datatype: string; shape: number[] }
type MetadataModelResponse = {
  name: string
  versions?: string[]
  platform: string
  inputs?: MetadataTensor[]
  outputs?: MetadataTensor[]
  properties?: { [key: string]: string }
}
type Parameters = { [key: string]: unknown }
type TensorData = (TensorData | number | string | boolean)[]
type RequestInput = {
  name: string
  shape: number[]
  datatype: string
  parameters?: Parameters
  data: TensorData
}
type RequestOutput = { name: string; parameters?: Parameters }
type InferenceRequest = {
  id?: string
  parameters?: Parameters
  inputs: RequestInput[]
  outputs?: RequestOutput[]
}
type ResponseOutput = {
  name: string
  shape: number[]
  datatype: string
  parameters?: Parameters
  data: TensorData
}
type InferenceResponse = {
  model_name: string
  model_version?: string
  id?: string
  parameters?: Parameters
  outputs: ResponseOutput[]
}
type InferenceErrorResponse = { error?: string }
declare const routes: import('@hono/zod-openapi').OpenAPIHono<
  import('hono/types').Env,
  { '/v2/health/live': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } } } & {
    '/v2/health/ready': { $get: { input: {}; output: {}; outputFormat: string; status: 200 } }
  } & {
    '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/ready': {
      $get: {
        input: { param: { MODEL_NAME: string; MODEL_VERSION: string } }
        output: {}
        outputFormat: string
        status: 200
      }
    }
  } & {
    '/v2/': {
      $get:
        | { input: {}; output: MetadataServerResponse; outputFormat: 'json'; status: 200 }
        | { input: {}; output: MetadataServerErrorResponse; outputFormat: 'json'; status: 400 }
    }
  } & {
    '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}': {
      $get: {
        input: { param: { MODEL_NAME: string; MODEL_VERSION: string } }
        output: MetadataModelResponse
        outputFormat: 'json'
        status: 200
      }
    }
  } & {
    '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/infer': {
      $post:
        | {
            input: { param: { MODEL_NAME: string; MODEL_VERSION: string } } & {
              json: InferenceRequest
            }
            output: InferenceResponse
            outputFormat: 'json'
            status: 200
          }
        | {
            input: { param: { MODEL_NAME: string; MODEL_VERSION: string } } & {
              json: InferenceRequest
            }
            output: InferenceErrorResponse
            outputFormat: 'json'
            status: 400
          }
    }
  },
  '/'
>
export default routes
