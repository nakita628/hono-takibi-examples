import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getSequenceServiceInfo(options?: ClientRequestOptions) {
  return await parseResponse(client.sequence['service-info'].$get(undefined, options))
}

export async function getSequenceId(
  args: InferRequestType<(typeof client.sequence)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.sequence[':id'].$get(args, options))
}

export async function getSequenceIdMetadata(
  args: InferRequestType<(typeof client.sequence)[':id']['metadata']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.sequence[':id'].metadata.$get(args, options))
}
