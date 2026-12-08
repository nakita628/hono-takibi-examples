import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function get(options?: ClientRequestOptions) {
  return await parseResponse(client.index.$get(undefined, options))
}

export async function getHealth(options?: ClientRequestOptions) {
  return await parseResponse(client.health.$get(undefined, options))
}

export async function getV1DocsIndex(options?: ClientRequestOptions) {
  return await parseResponse(client.v1.docs.index.$get(undefined, options))
}

export async function getV1Index(
  args: InferRequestType<typeof client.v1.index.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.index.$get(args, options))
}

export async function getV1NamesIndex(
  args: InferRequestType<typeof client.v1.names.index.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.names.index.$get(args, options))
}

export async function getV1ListsIndex(
  args: InferRequestType<typeof client.v1.lists.index.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.lists.index.$get(args, options))
}

export async function getV1SwatchIndex(
  args: InferRequestType<typeof client.v1.swatch.index.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.v1.swatch.index.$get(args, options))
}
