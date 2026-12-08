import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  DefaultError,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getV1AccountsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1AccountsQueryKey>
  >({
    queryKey: getV1AccountsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.accounts.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1Accounts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Accounts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.accounts.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.v1.accounts.$post>,
        TOnMutateResult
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

export function getV2AccountsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.accounts.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.accounts.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2AccountsQueryKey>
  >({
    queryKey: getV2AccountsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.accounts.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV2Accounts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.accounts.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.accounts.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Accounts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.accounts.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.accounts.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AccountsIcanQueryKey(
  args: InferRequestType<(typeof client.v2.accounts)[':ican']['$get']>,
) {
  return ['v2', '/v2/accounts/:ican', args] as const
}

export function getV2AccountsIcanQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v2.accounts)[':ican']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2AccountsIcanQueryKey>
  >({
    queryKey: getV2AccountsIcanQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.accounts[':ican'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV2AccountsIcan<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v2.accounts)[':ican']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV2AccountsIcanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AccountsIcanQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AccountsIcan<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v2.accounts)[':ican']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.v2.accounts)[':ican']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV2AccountsIcanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AccountsIcanQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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

export function getV2ActivitiesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.activities.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.activities.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV2ActivitiesQueryKey>
  >({
    queryKey: getV2ActivitiesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.activities.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV2Activities<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.activities.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.activities.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2ActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Activities<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.activities.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.activities.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2ActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AccountsIcanQueryKey(
  args: InferRequestType<(typeof client.v1.accounts)[':ican']['$get']>,
) {
  return ['v1', '/v1/accounts/:ican', args] as const
}

export function getV1AccountsIcanQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':ican']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.accounts)[':ican']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':ican']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1AccountsIcanQueryKey>
  >({
    queryKey: getV1AccountsIcanQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.accounts[':ican'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1AccountsIcan<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':ican']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.accounts)[':ican']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':ican']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV1AccountsIcanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AccountsIcanQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AccountsIcan<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':ican']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.accounts)[':ican']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.v1.accounts)[':ican']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV1AccountsIcanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AccountsIcanQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3AccountsIcanTransactionsQueryKey(
  args: InferRequestType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>,
) {
  return ['v3', '/v3/accounts/:ican/transactions', args] as const
}

export function getV3AccountsIcanTransactionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV3AccountsIcanTransactionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v3.accounts[':ican'].transactions.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV3AccountsIcanTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3AccountsIcanTransactionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3AccountsIcanTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v3.accounts)[':ican']['transactions']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3AccountsIcanTransactionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CardsQueryKey() {
  return ['v1', '/v1/cards'] as const
}

export function getV1CardsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1CardsQueryKey>
  >({
    queryKey: getV1CardsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.cards.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1Cards<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getV1CardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Cards<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getV1CardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.cards.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.v1.cards.$post>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>,
) {
  return ['v1', '/v1/me/cards/:cardId/transactions', args] as const
}

export function getV1MeCardsCardIdTransactionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV1MeCardsCardIdTransactionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.me.cards[':cardId'].transactions.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV1MeCardsCardIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MeCardsCardIdTransactionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MeCardsCardIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.me.cards)[':cardId']['transactions']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MeCardsCardIdTransactionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>,
) {
  return ['v1', '/v1/paymentrequests/:paymentRequestCode', args] as const
}

export function getV1PaymentrequestsPaymentRequestCodeQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV1PaymentrequestsPaymentRequestCodeQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.paymentrequests[':paymentRequestCode'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PaymentrequestsPaymentRequestCodeQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentrequestsPaymentRequestCode<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.paymentrequests)[':paymentRequestCode']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PaymentrequestsPaymentRequestCodeQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey(
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']
  >,
) {
  return ['v2', '/v2/paymentrequests/:paymentRequestCode/payments', args] as const
}

export function getV2PaymentrequestsPaymentRequestCodePaymentsQueryOptions<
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
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.paymentrequests[':paymentRequestCode'].payments.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodePaymentsQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentrequestsPaymentRequestCodePayments<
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
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['payments']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodePaymentsQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodeReportsQueryKey(
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']
  >,
) {
  return ['v2', '/v2/paymentrequests/:paymentRequestCode/reports', args] as const
}

export function getV2PaymentrequestsPaymentRequestCodeReportsQueryOptions<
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
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV2PaymentrequestsPaymentRequestCodeReportsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.paymentrequests[':paymentRequestCode'].reports.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodeReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodeReportsQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentrequestsPaymentRequestCodeReports<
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
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['reports']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodeReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodeReportsQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentrequestsSentQueryKey() {
  return ['v2', '/v2/paymentrequests/sent'] as const
}

export function getV2PaymentrequestsSentQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2PaymentrequestsSentQueryKey>
  >({
    queryKey: getV2PaymentrequestsSentQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.paymentrequests.sent.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV2PaymentrequestsSentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PaymentrequestsSentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PaymentrequestsSent<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.$get>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV2PaymentrequestsSentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PaymentrequestsSentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodePublicQueryKey(
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']
  >,
) {
  return ['v2', '/v2/paymentrequests/:paymentRequestCode/public', args] as const
}

export function getV2PaymentrequestsPaymentRequestCodePublicQueryOptions<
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
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV2PaymentrequestsPaymentRequestCodePublicQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.paymentrequests[':paymentRequestCode'].public.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodePublicQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentrequestsPaymentRequestCodePublic<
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
  args: InferRequestType<
    (typeof client.v2.paymentrequests)[':paymentRequestCode']['public']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodePublicQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2FxRateQueryKey(args: InferRequestType<typeof client.v2.fx.rate.$get>) {
  return ['v2', '/v2/fx/rate', args] as const
}

export function getV2FxRateQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.fx.rate.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.v2.fx.rate.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.fx.rate.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2FxRateQueryKey>
  >({
    queryKey: getV2FxRateQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.fx.rate.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV2FxRate<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.fx.rate.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.v2.fx.rate.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.fx.rate.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2FxRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2FxRateQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2FxRate<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.fx.rate.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.v2.fx.rate.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.fx.rate.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2FxRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2FxRateQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LimitsQueryKey() {
  return ['v2', '/v2/limits'] as const
}

export function getV2LimitsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.limits.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.limits.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2LimitsQueryKey>
  >({
    queryKey: getV2LimitsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.limits.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV2Limits<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.limits.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.limits.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2LimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Limits<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.limits.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.limits.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2LimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdEventsEventTestQueryKey(
  args: InferRequestType<
    (typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']
  >,
) {
  return ['v2', '/v2/webhooks/:webhookId/events/:event/test', args] as const
}

export function getV2WebhooksWebhookIdEventsEventTestQueryOptions<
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
  args: InferRequestType<
    (typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV2WebhooksWebhookIdEventsEventTestQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.webhooks[':webhookId'].events[':event'].test.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV2WebhooksWebhookIdEventsEventTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2WebhooksWebhookIdEventsEventTestQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2WebhooksWebhookIdEventsEventTest<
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
  args: InferRequestType<
    (typeof client.v2.webhooks)[':webhookId']['events'][':event']['test']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2WebhooksWebhookIdEventsEventTestQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2WebhooksQueryKey() {
  return ['v2', '/v2/webhooks'] as const
}

export function getV2WebhooksQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.webhooks.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.webhooks.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2WebhooksQueryKey>
  >({
    queryKey: getV2WebhooksQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.webhooks.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV2Webhooks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.webhooks.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.webhooks.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Webhooks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.webhooks.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.webhooks.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2BatchesBatchUuidNewpayeesQueryKey(
  args: InferRequestType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>,
) {
  return ['v2', '/v2/batches/:batchUuid/newpayees', args] as const
}

export function getV2BatchesBatchUuidNewpayeesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV2BatchesBatchUuidNewpayeesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.batches[':batchUuid'].newpayees.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV2BatchesBatchUuidNewpayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2BatchesBatchUuidNewpayeesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BatchesBatchUuidNewpayees<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v2.batches)[':batchUuid']['newpayees']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BatchesBatchUuidNewpayeesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentsPaymentUuidQueryKey(
  args: InferRequestType<(typeof client.v2.payments)[':paymentUuid']['$get']>,
) {
  return ['v2', '/v2/payments/:paymentUuid', args] as const
}

export function getV2PaymentsPaymentUuidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v2.payments)[':paymentUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v2.payments)[':paymentUuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV2PaymentsPaymentUuidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.payments[':paymentUuid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useV2PaymentsPaymentUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v2.payments)[':paymentUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v2.payments)[':paymentUuid']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV2PaymentsPaymentUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentsPaymentUuidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v2.payments)[':paymentUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v2.payments)[':paymentUuid']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentUuidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AspspsQueryKey(args: InferRequestType<typeof client.v1.aspsps.$get>) {
  return ['v1', '/v1/aspsps', args] as const
}

export function getV1AspspsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.aspsps.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.v1.aspsps.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.aspsps.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1AspspsQueryKey>
  >({
    queryKey: getV1AspspsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.aspsps.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1Aspsps<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.aspsps.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.v1.aspsps.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.aspsps.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1AspspsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AspspsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Aspsps<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.aspsps.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.v1.aspsps.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.aspsps.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1AspspsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AspspsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UsersQueryKey() {
  return ['v1', '/v1/users'] as const
}

export function getV1UsersQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1UsersQueryKey>
  >({
    queryKey: getV1UsersQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.users.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1Users<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Users<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.users.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UsersUserIdQueryKey(
  args: InferRequestType<(typeof client.v1.users)[':userId']['$get']>,
) {
  return ['v1', '/v1/users/:userId', args] as const
}

export function getV1UsersUserIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':userId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.users)[':userId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':userId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1UsersUserIdQueryKey>
  >({
    queryKey: getV1UsersUserIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.users[':userId'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1UsersUserId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':userId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.users)[':userId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':userId']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV1UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersUserIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UsersUserId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':userId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.users)[':userId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.v1.users)[':userId']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV1UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersUserIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppsQueryKey() {
  return ['v1', '/v1/apps'] as const
}

export function getV1AppsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1AppsQueryKey>
  >({
    queryKey: getV1AppsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.apps.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1Apps<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getV1AppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Apps<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getV1AppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.$post>>>>>,
        TError,
        InferRequestType<typeof client.v1.apps.$post>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>,
) {
  return ['v1', '/v1/apps/:applicationId/permissions', args] as const
}

export function getV1AppsApplicationIdPermissionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV1AppsApplicationIdPermissionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.apps[':applicationId'].permissions.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsApplicationIdPermissionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsApplicationIdPermissions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.apps)[':applicationId']['permissions']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsApplicationIdPermissionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsPermissionsQueryKey() {
  return ['v1', '/v1/apps/permissions'] as const
}

export function getV1AppsPermissionsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.permissions.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.permissions.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1AppsPermissionsQueryKey>
  >({
    queryKey: getV1AppsPermissionsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.apps.permissions.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useV1AppsPermissions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.permissions.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.permissions.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV1AppsPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppsPermissions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.permissions.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.v1.apps.permissions.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV1AppsPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PayeesQueryKey(args: InferRequestType<typeof client.v1.payees.$get>) {
  return ['v1', '/v1/payees', args] as const
}

export function getV1PayeesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.payees.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.v1.payees.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.payees.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1PayeesQueryKey>
  >({
    queryKey: getV1PayeesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.payees.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1Payees<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.payees.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.v1.payees.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.payees.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1PayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PayeesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Payees<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.payees.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.v1.payees.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.payees.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1PayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PayeesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PayeesPayeeIdQueryKey(
  args: InferRequestType<(typeof client.v1.payees)[':payeeId']['$get']>,
) {
  return ['v1', '/v1/payees/:payeeId', args] as const
}

export function getV1PayeesPayeeIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.payees)[':payeeId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1PayeesPayeeIdQueryKey>
  >({
    queryKey: getV1PayeesPayeeIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.payees[':payeeId'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1PayeesPayeeId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.payees)[':payeeId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV1PayeesPayeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PayeesPayeeIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PayeesPayeeId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.payees)[':payeeId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV1PayeesPayeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PayeesPayeeIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PayeesPayeeIdTransactionsQueryKey(
  args: InferRequestType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>,
) {
  return ['v1', '/v1/payees/:payeeId/transactions', args] as const
}

export function getV1PayeesPayeeIdTransactionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV1PayeesPayeeIdTransactionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.payees[':payeeId'].transactions.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV1PayeesPayeeIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PayeesPayeeIdTransactionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PayeesPayeeIdTransactions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.payees)[':payeeId']['transactions']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PayeesPayeeIdTransactionsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DirectdebitsQueryKey(
  args: InferRequestType<typeof client.v1.directdebits.$get>,
) {
  return ['v1', '/v1/directdebits', args] as const
}

export function getV1DirectdebitsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.directdebits.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.v1.directdebits.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.directdebits.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV1DirectdebitsQueryKey>
  >({
    queryKey: getV1DirectdebitsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.directdebits.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1Directdebits<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.directdebits.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.v1.directdebits.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.directdebits.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1DirectdebitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DirectdebitsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Directdebits<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.directdebits.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.v1.directdebits.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.directdebits.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1DirectdebitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DirectdebitsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DirectdebitsDirectDebitUuidQueryKey(
  args: InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>,
) {
  return ['v1', '/v1/directdebits/:directDebitUuid', args] as const
}

export function getV1DirectdebitsDirectDebitUuidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV1DirectdebitsDirectDebitUuidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.directdebits[':directDebitUuid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV1DirectdebitsDirectDebitUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DirectdebitsDirectDebitUuidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DirectdebitsDirectDebitUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.directdebits)[':directDebitUuid']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DirectdebitsDirectDebitUuidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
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

export function getV1MandatesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.mandates.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.mandates.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1MandatesQueryKey>
  >({
    queryKey: getV1MandatesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.mandates.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1Mandates<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.mandates.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.mandates.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1MandatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MandatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Mandates<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.mandates.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.mandates.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1MandatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MandatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1MandatesMandateUuidQueryKey(
  args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$get']>,
) {
  return ['v1', '/v1/mandates/:mandateUuid', args] as const
}

export function getV1MandatesMandateUuidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV1MandatesMandateUuidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.mandates[':mandateUuid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useV1MandatesMandateUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV1MandatesMandateUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MandatesMandateUuidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MandatesMandateUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.mandates)[':mandateUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.mandates)[':mandateUuid']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MandatesMandateUuidQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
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

export function getV1BatchesQueryKey(args: InferRequestType<typeof client.v1.batches.$get>) {
  return ['v1', '/v1/batches', args] as const
}

export function getV1BatchesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.v1.batches.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV1BatchesQueryKey>
  >({
    queryKey: getV1BatchesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.batches.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV1Batches<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.v1.batches.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1BatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BatchesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Batches<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.v1.batches.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV1BatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BatchesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v1.batches.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.v1.batches.$post>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>,
) {
  return ['v1', '/v1/batches/:batchUuid/internaltransfers', args] as const
}

export function getV1BatchesBatchUuidInternaltransfersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV1BatchesBatchUuidInternaltransfersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.batches[':batchUuid'].internaltransfers.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV1BatchesBatchUuidInternaltransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BatchesBatchUuidInternaltransfersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BatchesBatchUuidInternaltransfers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['internaltransfers']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV1BatchesBatchUuidInternaltransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BatchesBatchUuidInternaltransfersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>,
) {
  return ['v1', '/v1/batches/:batchUuid/banktransfers', args] as const
}

export function getV1BatchesBatchUuidBanktransfersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV1BatchesBatchUuidBanktransfersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.batches[':batchUuid'].banktransfers.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BatchesBatchUuidBanktransfersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BatchesBatchUuidBanktransfers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['banktransfers']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BatchesBatchUuidBanktransfersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']
  >,
) {
  return ['v2', '/v2/batches/:batchUuid/internationaltransfers', args] as const
}

export function getV2BatchesBatchUuidInternationaltransfersQueryOptions<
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
  args: InferRequestType<
    (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV2BatchesBatchUuidInternationaltransfersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.batches[':batchUuid'].internationaltransfers.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV2BatchesBatchUuidInternationaltransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2BatchesBatchUuidInternationaltransfersQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BatchesBatchUuidInternationaltransfers<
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
  args: InferRequestType<
    (typeof client.v2.batches)[':batchUuid']['internationaltransfers']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV2BatchesBatchUuidInternationaltransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BatchesBatchUuidInternationaltransfersQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['$get']>,
) {
  return ['v1', '/v1/batches/:batchUuid', args] as const
}

export function getV1BatchesBatchUuidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchUuidQueryKey>
  >({
    queryKey: getV1BatchesBatchUuidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.batches[':batchUuid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useV1BatchesBatchUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV1BatchesBatchUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BatchesBatchUuidQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BatchesBatchUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BatchesBatchUuidQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>,
) {
  return ['v1', '/v1/batches/:batchUuid/approvals', args] as const
}

export function getV1BatchesBatchUuidApprovalsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV1BatchesBatchUuidApprovalsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v1.batches[':batchUuid'].approvals.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV1BatchesBatchUuidApprovalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BatchesBatchUuidApprovalsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BatchesBatchUuidApprovals<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v1.batches)[':batchUuid']['approvals']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BatchesBatchUuidApprovalsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UsersUserIdAddressQueryKey(
  args: InferRequestType<(typeof client.v2.users)[':userId']['address']['$get']>,
) {
  return ['v2', '/v2/users/:userId/address', args] as const
}

export function getV2UsersUserIdAddressQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v2.users)[':userId']['address']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v2.users)[':userId']['address']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getV2UsersUserIdAddressQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.users[':userId'].address.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.v2.users)[':userId']['address']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV2UsersUserIdAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UsersUserIdAddressQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UsersUserIdAddress<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.v2.users)[':userId']['address']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.v2.users)[':userId']['address']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UsersUserIdAddressQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ServicesQueryKey() {
  return ['v2', '/v2/services'] as const
}

export function getV2ServicesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.services.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.services.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2ServicesQueryKey>
  >({
    queryKey: getV2ServicesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.services.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useV2Services<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.services.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.services.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2ServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Services<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.services.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.services.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getV2ServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
