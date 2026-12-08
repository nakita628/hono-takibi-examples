import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type {
  CreateQueryOptions,
  CreateMutationOptions,
  DefaultError,
} from '@tanstack/angular-query'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getWellKnownKey() {
  return ['.well-known'] as const
}

export function getWellKnownMercureQueryKey(
  args: InferRequestType<(typeof client)['.well-known']['mercure']['$get']>,
) {
  const { header: _, ...keyArgs } = args
  return ['.well-known', '/.well-known/mercure', keyArgs] as const
}

export function getWellKnownMercureQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['.well-known']['mercure']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client)['.well-known']['mercure']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client)['.well-known']['mercure']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWellKnownMercureQueryKey>
  >({
    queryKey: getWellKnownMercureQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['.well-known'].mercure.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectWellKnownMercure<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['.well-known']['mercure']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client)['.well-known']['mercure']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client)['.well-known']['mercure']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWellKnownMercureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWellKnownMercureQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getPostWellKnownMercureMutationKey() {
  return ['.well-known', '/.well-known/mercure', 'POST'] as const
}

export function getPostWellKnownMercureMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['.well-known']['mercure']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client)['.well-known']['mercure']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostWellKnownMercureMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client)['.well-known']['mercure']['$post']>) {
      return parseResponse(client['.well-known'].mercure.$post(args, options))
    },
  })
}

export function injectPostWellKnownMercure<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client)['.well-known']['mercure']['$post']>>
            >
          >
        >,
        TError,
        InferRequestType<(typeof client)['.well-known']['mercure']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostWellKnownMercureMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWellKnownOauthProtectedResourceWellKnownMercureQueryKey() {
  return ['.well-known', '/.well-known/oauth-protected-resource/.well-known/mercure'] as const
}

export function getWellKnownOauthProtectedResourceWellKnownMercureQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWellKnownOauthProtectedResourceWellKnownMercureQueryKey>
  >({
    queryKey: getWellKnownOauthProtectedResourceWellKnownMercureQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client['.well-known']['oauth-protected-resource']['.well-known'].mercure.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectWellKnownOauthProtectedResourceWellKnownMercure<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client)['.well-known']['oauth-protected-resource']['.well-known']['mercure']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWellKnownOauthProtectedResourceWellKnownMercureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownOauthProtectedResourceWellKnownMercureQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWellKnownMercureSubscriptionsQueryKey() {
  return ['.well-known', '/.well-known/mercure/subscriptions'] as const
}

export function getWellKnownMercureSubscriptionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWellKnownMercureSubscriptionsQueryKey>
  >({
    queryKey: getWellKnownMercureSubscriptionsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client['.well-known'].mercure.subscriptions.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectWellKnownMercureSubscriptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<(typeof client)['.well-known']['mercure']['subscriptions']['$get']>
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWellKnownMercureSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownMercureSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey(
  args: InferRequestType<
    (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match']['$get']
  >,
) {
  return ['.well-known', '/.well-known/mercure/subscriptions/:match_type/:match', args] as const
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey>
  >({
    queryKey: getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['.well-known'].mercure.subscriptions[':match_type'][':match'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectWellKnownMercureSubscriptionsMatchTypeMatch<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<
    (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWellKnownMercureSubscriptionsMatchTypeMatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownMercureSubscriptionsMatchTypeMatchQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey(
  args: InferRequestType<
    (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match'][':subscriber']['$get']
  >,
) {
  return [
    '.well-known',
    '/.well-known/mercure/subscriptions/:match_type/:match/:subscriber',
    args,
  ] as const
}

export function getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match'][':subscriber']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match'][':subscriber']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match'][':subscriber']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey>
  >({
    queryKey: getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client['.well-known'].mercure.subscriptions[':match_type'][':match'][':subscriber'].$get(
          args,
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  })
}

export function injectWellKnownMercureSubscriptionsMatchTypeMatchSubscriber<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match'][':subscriber']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<
    (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match'][':subscriber']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<
                ReturnType<
                  (typeof client)['.well-known']['mercure']['subscriptions'][':match_type'][':match'][':subscriber']['$get']
                >
              >
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
}
