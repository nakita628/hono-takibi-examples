import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getServer(options?: ClientRequestOptions) {
  return await parseResponse(client.server.$get(undefined, options))
}

export async function getCapabilities(options?: ClientRequestOptions) {
  return await parseResponse(client.capabilities.$get(undefined, options))
}

export async function getOpenapiJson(options?: ClientRequestOptions) {
  return await parseResponse(client['openapi.json'].$get(undefined, options))
}

export async function getAuthGrants(
  args: InferRequestType<typeof client.auth.grants.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.grants.$get(args, options))
}

export async function getOpenapiYaml(options?: ClientRequestOptions) {
  return await parseResponse(client['openapi.yaml'].$get(undefined, options))
}

export async function deleteAuthGrantsId(
  args: InferRequestType<(typeof client.auth.grants)[':id']['$delete']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.grants[':id'].$delete(args, options))
}

export async function postAuthLogout(options?: ClientRequestOptions) {
  return await parseResponse(client.auth.logout.$post(undefined, options))
}

export async function postAuthLogin(
  args: InferRequestType<typeof client.auth.login.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.login.$post(args, options))
}

export async function postAuthSetup(
  args: InferRequestType<typeof client.auth.setup.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.setup.$post(args, options))
}

export async function postAuthPassword(
  args: InferRequestType<typeof client.auth.password.$post>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.auth.password.$post(args, options))
}
