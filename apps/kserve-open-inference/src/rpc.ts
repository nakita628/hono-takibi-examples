import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getV2HealthLive(options?: ClientRequestOptions) {
  return await parseResponse(client.v2.health.live.$get(undefined, options))
}

export async function getV2HealthReady(options?: ClientRequestOptions) {
  return await parseResponse(client.v2.health.ready.$get(undefined, options))
}

export async function getV2ModelsMODELNAMEVersionsMODELVERSIONReady(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].ready.$get(args, options),
  )
}

export async function getV2Index(options?: ClientRequestOptions) {
  return await parseResponse(client.v2.index.$get(undefined, options))
}

export async function getV2ModelsMODELNAMEVersionsMODELVERSION(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].$get(args, options),
  )
}

export async function postV2ModelsMODELNAMEVersionsMODELVERSIONInfer(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['infer']['$post']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].infer.$post(args, options),
  )
}
