import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  DefaultError,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getPostV1AppsAccesstokensMutationKey() {
  return ['v1', '/v1/apps/accesstokens', 'POST'] as const
}

export function getPostV1AppsAccesstokensMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.accesstokens.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.v1.apps.accesstokens.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsAccesstokensMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.apps.accesstokens.$post>) {
      return parseResponse(client.v1.apps.accesstokens.$post(args, options))
    },
  })
}

export function usePostV1AppsAccesstokens<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.accesstokens.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.v1.apps.accesstokens.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1AppsAccesstokensMutationOptions<TError, TOnMutateResult>(
    clientOptions,
  )
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountsQueryKey() {
  return ['v1', '/v1/accounts'] as const
}

export function getV1AccountsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV1AccountsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.accounts.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Accounts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
          >,
          ReturnType<typeof getV1AccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1AccountsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV1AccountsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.accounts.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsMutationKey() {
  return ['v1', '/v1/accounts', 'POST'] as const
}

export function getPostV1AccountsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.accounts.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.accounts.$post>) {
      return parseResponse(client.v1.accounts.$post(args, options))
    },
  })
}

export function usePostV1Accounts<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.accounts.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1AccountsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AccountsQueryKey() {
  return ['v2', '/v2/accounts'] as const
}

export function getV2AccountsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV2AccountsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.accounts.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV2Accounts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.accounts.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.accounts.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.accounts.$get>>>>
          >,
          ReturnType<typeof getV2AccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.accounts.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2AccountsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV2AccountsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.accounts.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2AccountsIcanQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v2.accounts)[':ican']['$get']>>,
) {
  return ['v2', '/v2/accounts/:ican', toValue(args)] as const
}

export function getV2AccountsIcanQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v2.accounts)[':ican']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2AccountsIcanQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.accounts[':ican'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2AccountsIcan<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v2.accounts)[':ican']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV2AccountsIcanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2AccountsIcanQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AccountsIcanQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.accounts[':ican'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV2AccountsIcanMutationKey() {
  return ['v2', '/v2/accounts/:ican', 'PUT'] as const
}

export function getPutV2AccountsIcanMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$put']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v2.accounts)[':ican']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV2AccountsIcanMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v2.accounts)[':ican']['$put']>) {
      return parseResponse(client.v2.accounts[':ican'].$put(args, options))
    },
  })
}

export function usePutV2AccountsIcan<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v2.accounts)[':ican']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutV2AccountsIcanMutationOptions<TError, TOnMutateResult>(
    clientOptions,
  )
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2AccountsIcanInternationaldetailsMutationKey() {
  return ['v2', '/v2/accounts/:ican/internationaldetails', 'PUT'] as const
}

export function getPutV2AccountsIcanInternationaldetailsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v2.accounts)[':ican']['internationaldetails']['$put']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v2.accounts)[':ican']['internationaldetails']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV2AccountsIcanInternationaldetailsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v2.accounts)[':ican']['internationaldetails']['$put']>,
    ) {
      return parseResponse(client.v2.accounts[':ican'].internationaldetails.$put(args, options))
    },
  })
}

export function usePutV2AccountsIcanInternationaldetails<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<
                    ReturnType<(typeof client.v2.accounts)[':ican']['internationaldetails']['$put']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v2.accounts)[':ican']['internationaldetails']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutV2AccountsIcanInternationaldetailsMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActivitiesQueryKey() {
  return ['v2', '/v2/activities'] as const
}

export function getV2ActivitiesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV2ActivitiesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.activities.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV2Activities<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.activities.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.activities.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.activities.$get>>>>
          >,
          ReturnType<typeof getV2ActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.activities.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV2ActivitiesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV2ActivitiesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.activities.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AccountsIcanQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.accounts)[':ican']['$get']>>,
) {
  return ['v1', '/v1/accounts/:ican', toValue(args)] as const
}

export function getV1AccountsIcanQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.accounts)[':ican']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AccountsIcanQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.accounts[':ican'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AccountsIcan<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':ican']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.accounts)[':ican']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.accounts)[':ican']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.accounts)[':ican']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1AccountsIcanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':ican']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AccountsIcanQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsIcanQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.accounts[':ican'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV3AccountsIcanTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>
  >,
) {
  return ['v3', '/v3/accounts/:ican/transactions', toValue(args)] as const
}

export function getV3AccountsIcanTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV3AccountsIcanTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v3.accounts[':ican'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV3AccountsIcanTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV3AccountsIcanTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV3AccountsIcanTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV3AccountsIcanTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v3.accounts[':ican'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1CardsQueryKey() {
  return ['v1', '/v1/cards'] as const
}

export function getV1CardsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV1CardsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.cards.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Cards<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$get>>>>
          >,
          ReturnType<typeof getV1CardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1CardsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV1CardsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.cards.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1CardsMutationKey() {
  return ['v1', '/v1/cards', 'POST'] as const
}

export function getPostV1CardsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.cards.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.cards.$post>) {
      return parseResponse(client.v1.cards.$post(args, options))
    },
  })
}

export function usePostV1Cards<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.cards.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1CardsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MeCardsCardIdTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>
  >,
) {
  return ['v1', '/v1/me/cards/:cardId/transactions', toValue(args)] as const
}

export function getV1MeCardsCardIdTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1MeCardsCardIdTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.me.cards[':cardId'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1MeCardsCardIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1MeCardsCardIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1MeCardsCardIdTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MeCardsCardIdTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.me.cards[':cardId'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1MeCardsCardIdBlockMutationKey() {
  return ['v1', '/v1/me/cards/:cardId/block', 'POST'] as const
}

export function getPostV1MeCardsCardIdBlockMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.me.cards)[':cardId']['block']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.me.cards)[':cardId']['block']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1MeCardsCardIdBlockMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.me.cards)[':cardId']['block']['$post']>,
    ) {
      return parseResponse(client.v1.me.cards[':cardId'].block.$post(args, options))
    },
  })
}

export function usePostV1MeCardsCardIdBlock<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.me.cards)[':cardId']['block']['$post']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.me.cards)[':cardId']['block']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1MeCardsCardIdBlockMutationOptions<TError, TOnMutateResult>(
    clientOptions,
  )
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1MeCardsCardIdUnblockMutationKey() {
  return ['v1', '/v1/me/cards/:cardId/unblock', 'POST'] as const
}

export function getPostV1MeCardsCardIdUnblockMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.me.cards)[':cardId']['unblock']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.me.cards)[':cardId']['unblock']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1MeCardsCardIdUnblockMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.me.cards)[':cardId']['unblock']['$post']>,
    ) {
      return parseResponse(client.v1.me.cards[':cardId'].unblock.$post(args, options))
    },
  })
}

export function usePostV1MeCardsCardIdUnblock<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.me.cards)[':cardId']['unblock']['$post']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.me.cards)[':cardId']['unblock']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1MeCardsCardIdUnblockMutationOptions<TError, TOnMutateResult>(
    clientOptions,
  )
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PaymentrequestsMutationKey() {
  return ['v1', '/v1/paymentrequests', 'POST'] as const
}

export function getPostV1PaymentrequestsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.paymentrequests.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.v1.paymentrequests.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentrequestsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.paymentrequests.$post>) {
      return parseResponse(client.v1.paymentrequests.$post(args, options))
    },
  })
}

export function usePostV1Paymentrequests<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.paymentrequests.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.v1.paymentrequests.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1PaymentrequestsMutationOptions<TError, TOnMutateResult>(
    clientOptions,
  )
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PaymentrequestsPaymentRequestCodeQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>
  >,
) {
  return ['v1', '/v1/paymentrequests/:paymentRequestCode', toValue(args)] as const
}

export function getV1PaymentrequestsPaymentRequestCodeQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PaymentrequestsPaymentRequestCodeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.paymentrequests[':paymentRequestCode'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1PaymentrequestsPaymentRequestCode<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>
                >
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1PaymentrequestsPaymentRequestCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1PaymentrequestsPaymentRequestCodeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PaymentrequestsPaymentRequestCodeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.paymentrequests[':paymentRequestCode'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']>
  >,
) {
  return ['v2', '/v2/paymentrequests/:paymentRequestCode/payments', toValue(args)] as const
}

export function getV2PaymentrequestsPaymentRequestCodePaymentsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.paymentrequests[':paymentRequestCode'].payments.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2PaymentrequestsPaymentRequestCodePayments<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.paymentrequests[':paymentRequestCode'].payments.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodeReportsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']>
  >,
) {
  return ['v2', '/v2/paymentrequests/:paymentRequestCode/reports', toValue(args)] as const
}

export function getV2PaymentrequestsPaymentRequestCodeReportsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodeReportsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.paymentrequests[':paymentRequestCode'].reports.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2PaymentrequestsPaymentRequestCodeReports<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV2PaymentrequestsPaymentRequestCodeReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2PaymentrequestsPaymentRequestCodeReportsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodeReportsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.paymentrequests[':paymentRequestCode'].reports.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2PaymentrequestsSentQueryKey() {
  return ['v2', '/v2/paymentrequests/sent'] as const
}

export function getV2PaymentrequestsSentQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV2PaymentrequestsSentQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.paymentrequests.sent.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2PaymentrequestsSent<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.$get>>>
            >
          >,
          ReturnType<typeof getV2PaymentrequestsSentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2PaymentrequestsSentQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV2PaymentrequestsSentQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.paymentrequests.sent.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodePublicQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']>
  >,
) {
  return ['v2', '/v2/paymentrequests/:paymentRequestCode/public', toValue(args)] as const
}

export function getV2PaymentrequestsPaymentRequestCodePublicQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodePublicQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.paymentrequests[':paymentRequestCode'].public.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2PaymentrequestsPaymentRequestCodePublic<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePublicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePublicQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentrequestsPaymentRequestCodePublicQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.paymentrequests[':paymentRequestCode'].public.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2FxRateQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v2.fx.rate.$get>>,
) {
  return ['v2', '/v2/fx/rate', toValue(args)] as const
}

export function getV2FxRateQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v2.fx.rate.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2FxRateQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.fx.rate.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV2FxRate<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.fx.rate.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v2.fx.rate.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.fx.rate.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.fx.rate.$get>>>>
          >,
          ReturnType<typeof getV2FxRateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.fx.rate.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2FxRateQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2FxRateQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.fx.rate.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2LimitsQueryKey() {
  return ['v2', '/v2/limits'] as const
}

export function getV2LimitsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV2LimitsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.limits.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV2Limits<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.limits.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.limits.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.limits.$get>>>>
          >,
          ReturnType<typeof getV2LimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.limits.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2LimitsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV2LimitsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.limits.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdEventsEventTestQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']>
  >,
) {
  return ['v2', '/v2/webhooks/:webhookId/events/:event/test', toValue(args)] as const
}

export function getV2WebhooksWebhookIdEventsEventTestQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2WebhooksWebhookIdEventsEventTestQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.webhooks[':webhookId'].events[':event'].test.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2WebhooksWebhookIdEventsEventTest<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV2WebhooksWebhookIdEventsEventTestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2WebhooksWebhookIdEventsEventTestQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2WebhooksWebhookIdEventsEventTestQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.webhooks[':webhookId'].events[':event'].test.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2WebhooksQueryKey() {
  return ['v2', '/v2/webhooks'] as const
}

export function getV2WebhooksQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV2WebhooksQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.webhooks.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV2Webhooks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.webhooks.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.webhooks.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.webhooks.$get>>>>
          >,
          ReturnType<typeof getV2WebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.webhooks.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2WebhooksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV2WebhooksQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.webhooks.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2BatchesBatchUuidNewpayeesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>
  >,
) {
  return ['v2', '/v2/batches/:batchUuid/newpayees', toValue(args)] as const
}

export function getV2BatchesBatchUuidNewpayeesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2BatchesBatchUuidNewpayeesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.batches[':batchUuid'].newpayees.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2BatchesBatchUuidNewpayees<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV2BatchesBatchUuidNewpayeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2BatchesBatchUuidNewpayeesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2BatchesBatchUuidNewpayeesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.batches[':batchUuid'].newpayees.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2PaymentsPaymentUuidQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v2.payments)[':paymentUuid']['$get']>>,
) {
  return ['v2', '/v2/payments/:paymentUuid', toValue(args)] as const
}

export function getV2PaymentsPaymentUuidQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v2.payments)[':paymentUuid']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2PaymentsPaymentUuidQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.payments[':paymentUuid'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2PaymentsPaymentUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v2.payments)[':paymentUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v2.payments)[':paymentUuid']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v2.payments)[':paymentUuid']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v2.payments)[':paymentUuid']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV2PaymentsPaymentUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v2.payments)[':paymentUuid']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentUuidQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsPaymentUuidQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.payments[':paymentUuid'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AspspsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.aspsps.$get>>,
) {
  return ['v1', '/v1/aspsps', toValue(args)] as const
}

export function getV1AspspsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.aspsps.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AspspsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.aspsps.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Aspsps<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.aspsps.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.aspsps.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.aspsps.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.aspsps.$get>>>>
          >,
          ReturnType<typeof getV1AspspsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.aspsps.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1AspspsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AspspsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.aspsps.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1UsersQueryKey() {
  return ['v1', '/v1/users'] as const
}

export function getV1UsersQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV1UsersQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.users.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Users<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>
          >,
          ReturnType<typeof getV1UsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1UsersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV1UsersQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.users.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1UsersUserIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.users)[':userId']['$get']>>,
) {
  return ['v1', '/v1/users/:userId', toValue(args)] as const
}

export function getV1UsersUserIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.users)[':userId']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1UsersUserIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.users[':userId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1UsersUserId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':userId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.users)[':userId']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':userId']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':userId']['$get']>>>
            >
          >,
          ReturnType<typeof getV1UsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':userId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1UsersUserIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersUserIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.users[':userId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AppsQueryKey() {
  return ['v1', '/v1/apps'] as const
}

export function getV1AppsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV1AppsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.apps.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Apps<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$get>>>>
          >,
          ReturnType<typeof getV1AppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1AppsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV1AppsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.apps.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1AppsMutationKey() {
  return ['v1', '/v1/apps', 'POST'] as const
}

export function getPostV1AppsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.apps.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.apps.$post>) {
      return parseResponse(client.v1.apps.$post(args, options))
    },
  })
}

export function usePostV1Apps<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.apps.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1AppsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdPermissionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>
  >,
) {
  return ['v1', '/v1/apps/:applicationId/permissions', toValue(args)] as const
}

export function getV1AppsApplicationIdPermissionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1AppsApplicationIdPermissionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.apps[':applicationId'].permissions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AppsApplicationIdPermissions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>
                >
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1AppsApplicationIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AppsApplicationIdPermissionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsApplicationIdPermissionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.apps[':applicationId'].permissions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1AppsPermissionsQueryKey() {
  return ['v1', '/v1/apps/permissions'] as const
}

export function getV1AppsPermissionsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV1AppsPermissionsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.apps.permissions.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1AppsPermissions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.permissions.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.permissions.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.permissions.$get>>>
            >
          >,
          ReturnType<typeof getV1AppsPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.permissions.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1AppsPermissionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV1AppsPermissionsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.apps.permissions.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1PayeesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.payees.$get>>,
) {
  return ['v1', '/v1/payees', toValue(args)] as const
}

export function getV1PayeesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.payees.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PayeesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.payees.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Payees<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.payees.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.payees.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.payees.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.payees.$get>>>>
          >,
          ReturnType<typeof getV1PayeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.payees.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1PayeesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PayeesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.payees.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1PayeesPayeeIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.payees)[':payeeId']['$get']>>,
) {
  return ['v1', '/v1/payees/:payeeId', toValue(args)] as const
}

export function getV1PayeesPayeeIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.payees)[':payeeId']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PayeesPayeeIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.payees[':payeeId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1PayeesPayeeId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.payees)[':payeeId']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1PayeesPayeeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1PayeesPayeeIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PayeesPayeeIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.payees[':payeeId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1PayeesPayeeIdTransactionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>
  >,
) {
  return ['v1', '/v1/payees/:payeeId/transactions', toValue(args)] as const
}

export function getV1PayeesPayeeIdTransactionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1PayeesPayeeIdTransactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.payees[':payeeId'].transactions.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1PayeesPayeeIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1PayeesPayeeIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1PayeesPayeeIdTransactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PayeesPayeeIdTransactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.payees[':payeeId'].transactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DirectdebitsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.directdebits.$get>>,
) {
  return ['v1', '/v1/directdebits', toValue(args)] as const
}

export function getV1DirectdebitsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.directdebits.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DirectdebitsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.directdebits.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1Directdebits<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.directdebits.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.directdebits.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.directdebits.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v1.directdebits.$get>>>
            >
          >,
          ReturnType<typeof getV1DirectdebitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.directdebits.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1DirectdebitsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DirectdebitsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.directdebits.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1DirectdebitsDirectDebitUuidQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>
  >,
) {
  return ['v1', '/v1/directdebits/:directDebitUuid', toValue(args)] as const
}

export function getV1DirectdebitsDirectDebitUuidQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1DirectdebitsDirectDebitUuidQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.directdebits[':directDebitUuid'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1DirectdebitsDirectDebitUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1DirectdebitsDirectDebitUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1DirectdebitsDirectDebitUuidQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DirectdebitsDirectDebitUuidQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.directdebits[':directDebitUuid'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1DirectdebitsDirectDebitUuidRejectMutationKey() {
  return ['v1', '/v1/directdebits/:directDebitUuid/reject', 'POST'] as const
}

export function getPostV1DirectdebitsDirectDebitUuidRejectMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.v1.directdebits)[':directDebitUuid']['reject']['$post']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['reject']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1DirectdebitsDirectDebitUuidRejectMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.directdebits)[':directDebitUuid']['reject']['$post']
      >,
    ) {
      return parseResponse(client.v1.directdebits[':directDebitUuid'].reject.$post(args, options))
    },
  })
}

export function usePostV1DirectdebitsDirectDebitUuidReject<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<
                    ReturnType<
                      (typeof client.v1.directdebits)[':directDebitUuid']['reject']['$post']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['reject']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1DirectdebitsDirectDebitUuidRejectMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MandatesQueryKey() {
  return ['v1', '/v1/mandates'] as const
}

export function getV1MandatesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV1MandatesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.mandates.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Mandates<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.mandates.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.mandates.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.mandates.$get>>>>
          >,
          ReturnType<typeof getV1MandatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.mandates.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1MandatesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV1MandatesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.mandates.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV1MandatesMandateUuidQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$get']>>,
) {
  return ['v1', '/v1/mandates/:mandateUuid', toValue(args)] as const
}

export function getV1MandatesMandateUuidQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1MandatesMandateUuidQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.mandates[':mandateUuid'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1MandatesMandateUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1MandatesMandateUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1MandatesMandateUuidQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MandatesMandateUuidQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.mandates[':mandateUuid'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1MandatesMandateUuidMutationKey() {
  return ['v1', '/v1/mandates/:mandateUuid', 'PUT'] as const
}

export function getPutV1MandatesMandateUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1MandatesMandateUuidMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$put']>) {
      return parseResponse(client.v1.mandates[':mandateUuid'].$put(args, options))
    },
  })
}

export function usePutV1MandatesMandateUuid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutV1MandatesMandateUuidMutationOptions<TError, TOnMutateResult>(
    clientOptions,
  )
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1MandatesMandateUuidCancelMutationKey() {
  return ['v1', '/v1/mandates/:mandateUuid/cancel', 'POST'] as const
}

export function getPostV1MandatesMandateUuidCancelMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['cancel']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['cancel']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1MandatesMandateUuidCancelMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['cancel']['$post']>,
    ) {
      return parseResponse(client.v1.mandates[':mandateUuid'].cancel.$post(args, options))
    },
  })
}

export function usePostV1MandatesMandateUuidCancel<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<
                    ReturnType<(typeof client.v1.mandates)[':mandateUuid']['cancel']['$post']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['cancel']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1MandatesMandateUuidCancelMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1MandatesMandateUuidActivateMutationKey() {
  return ['v1', '/v1/mandates/:mandateUuid/activate', 'POST'] as const
}

export function getPostV1MandatesMandateUuidActivateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['activate']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['activate']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1MandatesMandateUuidActivateMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['activate']['$post']>,
    ) {
      return parseResponse(client.v1.mandates[':mandateUuid'].activate.$post(args, options))
    },
  })
}

export function usePostV1MandatesMandateUuidActivate<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<
                    ReturnType<(typeof client.v1.mandates)[':mandateUuid']['activate']['$post']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['activate']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1MandatesMandateUuidActivateMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.batches.$get>>,
) {
  return ['v1', '/v1/batches', toValue(args)] as const
}

export function getV1BatchesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.batches.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BatchesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.batches.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV1Batches<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.v1.batches.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$get>>>>
          >,
          ReturnType<typeof getV1BatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1BatchesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BatchesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.batches.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1BatchesMutationKey() {
  return ['v1', '/v1/batches', 'POST'] as const
}

export function getPostV1BatchesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$post>>>>>,
    TError,
    InferRequestType<typeof client.v1.batches.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.v1.batches.$post>) {
      return parseResponse(client.v1.batches.$post(args, options))
    },
  })
}

export function usePostV1Batches<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.v1.batches.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1BatchesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchesBatchUuidInternaltransfersQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>
  >,
) {
  return ['v1', '/v1/batches/:batchUuid/internaltransfers', toValue(args)] as const
}

export function getV1BatchesBatchUuidInternaltransfersQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BatchesBatchUuidInternaltransfersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.batches[':batchUuid'].internaltransfers.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BatchesBatchUuidInternaltransfers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>
                >
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1BatchesBatchUuidInternaltransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchUuidInternaltransfersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BatchesBatchUuidInternaltransfersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.batches[':batchUuid'].internaltransfers.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1BatchesBatchUuidInternaltransfersMutationKey() {
  return ['v1', '/v1/batches/:batchUuid/internaltransfers', 'POST'] as const
}

export function getPostV1BatchesBatchUuidInternaltransfersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesBatchUuidInternaltransfersMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.batches)[':batchUuid']['internaltransfers']['$post']
      >,
    ) {
      return parseResponse(client.v1.batches[':batchUuid'].internaltransfers.$post(args, options))
    },
  })
}

export function usePostV1BatchesBatchUuidInternaltransfers<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1BatchesBatchUuidInternaltransfersMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchesBatchUuidBanktransfersQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>
  >,
) {
  return ['v1', '/v1/batches/:batchUuid/banktransfers', toValue(args)] as const
}

export function getV1BatchesBatchUuidBanktransfersQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BatchesBatchUuidBanktransfersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.batches[':batchUuid'].banktransfers.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BatchesBatchUuidBanktransfers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>
                >
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getV1BatchesBatchUuidBanktransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchUuidBanktransfersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BatchesBatchUuidBanktransfersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.batches[':batchUuid'].banktransfers.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV1BatchesBatchUuidBanktransfersMutationKey() {
  return ['v1', '/v1/batches/:batchUuid/banktransfers', 'POST'] as const
}

export function getPostV1BatchesBatchUuidBanktransfersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesBatchUuidBanktransfersMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$post']>,
    ) {
      return parseResponse(client.v1.batches[':batchUuid'].banktransfers.$post(args, options))
    },
  })
}

export function usePostV1BatchesBatchUuidBanktransfers<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV1BatchesBatchUuidBanktransfersMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2BatchesBatchUuidInternationaltransfersQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']>
  >,
) {
  return ['v2', '/v2/batches/:batchUuid/internationaltransfers', toValue(args)] as const
}

export function getV2BatchesBatchUuidInternationaltransfersQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2BatchesBatchUuidInternationaltransfersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.batches[':batchUuid'].internationaltransfers.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2BatchesBatchUuidInternationaltransfers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV2BatchesBatchUuidInternationaltransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2BatchesBatchUuidInternationaltransfersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2BatchesBatchUuidInternationaltransfersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.batches[':batchUuid'].internationaltransfers.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostV2BatchesBatchUuidInternationaltransfersMutationKey() {
  return ['v2', '/v2/batches/:batchUuid/internationaltransfers', 'POST'] as const
}

export function getPostV2BatchesBatchUuidInternationaltransfersMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostV2BatchesBatchUuidInternationaltransfersMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$post']
      >,
    ) {
      return parseResponse(
        client.v2.batches[':batchUuid'].internationaltransfers.$post(args, options),
      )
    },
  })
}

export function usePostV2BatchesBatchUuidInternationaltransfers<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$post']
          >,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostV2BatchesBatchUuidInternationaltransfersMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationKey() {
  return ['v1', '/v1/batches/:batchUuid/internaltransfers/:itemUuid', 'DELETE'] as const
}

export function getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v1.batches)[':batchUuid']['internaltransfers'][':itemUuid']['$delete']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.v1.batches)[':batchUuid']['internaltransfers'][':itemUuid']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.batches)[':batchUuid']['internaltransfers'][':itemUuid']['$delete']
      >,
    ) {
      return parseResponse(
        client.v1.batches[':batchUuid'].internaltransfers[':itemUuid'].$delete(args, options),
      )
    },
  })
}

export function useDeleteV1BatchesBatchUuidInternaltransfersItemUuid<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v1.batches)[':batchUuid']['internaltransfers'][':itemUuid']['$delete']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v1.batches)[':batchUuid']['internaltransfers'][':itemUuid']['$delete']
          >,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationKey() {
  return ['v1', '/v1/batches/:batchUuid/banktransfers/:itemUuid', 'DELETE'] as const
}

export function getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v1.batches)[':batchUuid']['banktransfers'][':itemUuid']['$delete']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.v1.batches)[':batchUuid']['banktransfers'][':itemUuid']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v1.batches)[':batchUuid']['banktransfers'][':itemUuid']['$delete']
      >,
    ) {
      return parseResponse(
        client.v1.batches[':batchUuid'].banktransfers[':itemUuid'].$delete(args, options),
      )
    },
  })
}

export function useDeleteV1BatchesBatchUuidBanktransfersItemUuid<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v1.batches)[':batchUuid']['banktransfers'][':itemUuid']['$delete']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v1.batches)[':batchUuid']['banktransfers'][':itemUuid']['$delete']
          >,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationKey() {
  return ['v2', '/v2/batches/:batchUuid/internationaltransfers/:itemUuid', 'DELETE'] as const
}

export function getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v2.batches)[':batchUuid']['internationaltransfers'][':itemUuid']['$delete']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.v2.batches)[':batchUuid']['internationaltransfers'][':itemUuid']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v2.batches)[':batchUuid']['internationaltransfers'][':itemUuid']['$delete']
      >,
    ) {
      return parseResponse(
        client.v2.batches[':batchUuid'].internationaltransfers[':itemUuid'].$delete(args, options),
      )
    },
  })
}

export function useDeleteV2BatchesBatchUuidInternationaltransfersItemUuid<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.batches)[':batchUuid']['internationaltransfers'][':itemUuid']['$delete']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v2.batches)[':batchUuid']['internationaltransfers'][':itemUuid']['$delete']
          >,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchesBatchUuidQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.batches)[':batchUuid']['$get']>>,
) {
  return ['v1', '/v1/batches/:batchUuid', toValue(args)] as const
}

export function getV1BatchesBatchUuidQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.batches)[':batchUuid']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BatchesBatchUuidQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.batches[':batchUuid'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BatchesBatchUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v1.batches)[':batchUuid']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1BatchesBatchUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchUuidQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BatchesBatchUuidQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.batches[':batchUuid'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV1BatchesBatchUuidMutationKey() {
  return ['v1', '/v1/batches/:batchUuid', 'PUT'] as const
}

export function getPutV1BatchesBatchUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$put']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV1BatchesBatchUuidMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['$put']>) {
      return parseResponse(client.v1.batches[':batchUuid'].$put(args, options))
    },
  })
}

export function usePutV1BatchesBatchUuid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$put']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.v1.batches)[':batchUuid']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutV1BatchesBatchUuidMutationOptions<TError, TOnMutateResult>(
    clientOptions,
  )
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BatchesBatchUuidMutationKey() {
  return ['v1', '/v1/batches/:batchUuid', 'DELETE'] as const
}

export function getDeleteV1BatchesBatchUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchesBatchUuidMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['$delete']>) {
      return parseResponse(client.v1.batches[':batchUuid'].$delete(args, options))
    },
  })
}

export function useDeleteV1BatchesBatchUuid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.v1.batches)[':batchUuid']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteV1BatchesBatchUuidMutationOptions<TError, TOnMutateResult>(
    clientOptions,
  )
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchesBatchUuidApprovalsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>
  >,
) {
  return ['v1', '/v1/batches/:batchUuid/approvals', toValue(args)] as const
}

export function getV1BatchesBatchUuidApprovalsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV1BatchesBatchUuidApprovalsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v1.batches[':batchUuid'].approvals.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV1BatchesBatchUuidApprovals<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV1BatchesBatchUuidApprovalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchUuidApprovalsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BatchesBatchUuidApprovalsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v1.batches[':batchUuid'].approvals.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2UsersUserIdAddressQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v2.users)[':userId']['address']['$get']>>,
) {
  return ['v2', '/v2/users/:userId/address', toValue(args)] as const
}

export function getV2UsersUserIdAddressQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v2.users)[':userId']['address']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2UsersUserIdAddressQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.users[':userId'].address.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2UsersUserIdAddress<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v2.users)[':userId']['address']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.v2.users)[':userId']['address']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v2.users)[':userId']['address']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.v2.users)[':userId']['address']['$get']>>
              >
            >
          >,
          ReturnType<typeof getV2UsersUserIdAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.v2.users)[':userId']['address']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2UsersUserIdAddressQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2UsersUserIdAddressQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.users[':userId'].address.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2ServicesQueryKey() {
  return ['v2', '/v2/services'] as const
}

export function getV2ServicesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV2ServicesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.services.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV2Services<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.services.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.services.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.services.$get>>>>
          >,
          ReturnType<typeof getV2ServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.services.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2ServicesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV2ServicesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.services.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutV2PaymentrequestsPaymentRequestCodeStatusMutationKey() {
  return ['v2', '/v2/paymentrequests/:paymentRequestCode/status', 'PUT'] as const
}

export function getPutV2PaymentrequestsPaymentRequestCodeStatusMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.v2.paymentrequests)[':paymentRequestCode']['status']['$put']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.v2.paymentrequests)[':paymentRequestCode']['status']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutV2PaymentrequestsPaymentRequestCodeStatusMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v2.paymentrequests)[':paymentRequestCode']['status']['$put']
      >,
    ) {
      return parseResponse(
        client.v2.paymentrequests[':paymentRequestCode'].status.$put(args, options),
      )
    },
  })
}

export function usePutV2PaymentrequestsPaymentRequestCodeStatus<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<
                    ReturnType<
                      (typeof client.v2.paymentrequests)[':paymentRequestCode']['status']['$put']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.v2.paymentrequests)[':paymentRequestCode']['status']['$put']
          >,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutV2PaymentrequestsPaymentRequestCodeStatusMutationOptions<
    TError,
    TOnMutateResult
  >(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
