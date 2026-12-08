import type { InferRequestType, ClientRequestOptions } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from './client'

export async function getWellKnownMercure(
  args: InferRequestType<(typeof client)['.well-known']['mercure']['$get']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['.well-known'].mercure.$get(args, options))
}

export async function postWellKnownMercure(
  args: InferRequestType<(typeof client)['.well-known']['mercure']['$post']>,
  options?: ClientRequestOptions,
) {
  return await parseResponse(client['.well-known'].mercure.$post(args, options))
}

export async function getWellKnownOauthProtectedResourceWellKnownMercure(
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['.well-known']['oauth-protected-resource']['.well-known'].mercure.$get(
      undefined,
      options,
    ),
  )
}

export async function getWellKnownMercureSubscriptions(options?: ClientRequestOptions) {
  return await parseResponse(client['.well-known'].mercure.subscriptions.$get(undefined, options))
}

export async function getWellKnownMercureSubscriptionsMatchTypeMatch(
  args: InferRequestType<
    (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['.well-known'].mercure.subscriptions[':match_type'][':match'].$get(args, options),
  )
}

export async function getWellKnownMercureSubscriptionsMatchTypeMatchSubscriber(
  args: InferRequestType<
    (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match'][':subscriber']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return await parseResponse(
    client['.well-known'].mercure.subscriptions[':match_type'][':match'][':subscriber'].$get(
      args,
      options,
    ),
  )
}
