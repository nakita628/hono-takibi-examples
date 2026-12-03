import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getWellKnownJwksJson(options?: ClientRequestOptions) {
  return await parseResponse(client['.well-known']['jwks.json'].$get(undefined, options))
}

export async function getDecisions(options?: ClientRequestOptions) {
  return await parseResponse(client.decisions.$get(undefined, options))
}

export async function getHealthAlive(options?: ClientRequestOptions) {
  return await parseResponse(client.health.alive.$get(undefined, options))
}

export async function getHealthReady(options?: ClientRequestOptions) {
  return await parseResponse(client.health.ready.$get(undefined, options))
}

export async function getRules(
  args: InferRequestType<typeof client.rules.$get>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.rules.$get(args, options))
}

export async function getRulesId(
  args: InferRequestType<(typeof client.rules)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client.rules[':id'].$get(args, options))
}

export async function getVersion(options?: ClientRequestOptions) {
  return await parseResponse(client.version.$get(undefined, options))
}
