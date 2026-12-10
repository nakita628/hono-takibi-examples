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

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getConformanceKey() {
  return ['conformance'] as const
}

export function getQueryKey(args: MaybeRefOrGetter<InferRequestType<typeof client.index.$get>>) {
  return ['', '/', toValue(args)] as const
}

export function getQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.index.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.index.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useGet<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.index.$get>>>>>,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.index.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.index.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.index.$get>>>>>,
          ReturnType<typeof getQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.index.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.index.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getConformanceQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.conformance.$get>>,
) {
  return ['conformance', '/conformance', toValue(args)] as const
}

export function getConformanceQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.conformance.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getConformanceQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.conformance.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useConformance<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.conformance.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.conformance.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.conformance.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.conformance.$get>>>>
          >,
          ReturnType<typeof getConformanceQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.conformance.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getConformanceQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getConformanceQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.conformance.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getCollectionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.collections.$get>>,
) {
  return ['collections', '/collections', toValue(args)] as const
}

export function getCollectionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.collections.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useCollections<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.collections.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.collections.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.collections.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.collections.$get>>>>
          >,
          ReturnType<typeof getCollectionsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.collections.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.collections)[':collectionId']['$get']>>,
) {
  return ['collections', '/collections/:collectionId', toValue(args)] as const
}

export function getCollectionsCollectionIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.collections)[':collectionId']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.collections)[':collectionId']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['$get']>>
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdQueryKey>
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
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdPositionQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['position']['$get']>
  >,
) {
  return ['collections', '/collections/:collectionId/position', toValue(args)] as const
}

export function getCollectionsCollectionIdPositionQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['position']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdPositionQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].position.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdPosition<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['position']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['position']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.collections)[':collectionId']['position']['$get']>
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
                  ReturnType<(typeof client.collections)[':collectionId']['position']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdPositionQueryKey>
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
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['position']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdPositionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdPositionQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].position.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdPositionMutationKey() {
  return ['collections', '/collections/:collectionId/position', 'POST'] as const
}

export function getPostCollectionsCollectionIdPositionMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['position']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.collections)[':collectionId']['position']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdPositionMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.collections)[':collectionId']['position']['$post']>,
    ) {
      return parseResponse(client.collections[':collectionId'].position.$post(args, options))
    },
  })
}

export function usePostCollectionsCollectionIdPosition<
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
                  ReturnType<(typeof client.collections)[':collectionId']['position']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.collections)[':collectionId']['position']['$post']>,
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
  const mutationDefaults = getPostCollectionsCollectionIdPositionMutationOptions<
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

export function getCollectionsCollectionIdRadiusQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['radius']['$get']>
  >,
) {
  return ['collections', '/collections/:collectionId/radius', toValue(args)] as const
}

export function getCollectionsCollectionIdRadiusQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['radius']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdRadiusQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].radius.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdRadius<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['radius']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['radius']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['radius']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['radius']['$get']>>
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdRadiusQueryKey>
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
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['radius']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdRadiusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdRadiusQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].radius.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdRadiusMutationKey() {
  return ['collections', '/collections/:collectionId/radius', 'POST'] as const
}

export function getPostCollectionsCollectionIdRadiusMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['radius']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.collections)[':collectionId']['radius']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdRadiusMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.collections)[':collectionId']['radius']['$post']>,
    ) {
      return parseResponse(client.collections[':collectionId'].radius.$post(args, options))
    },
  })
}

export function usePostCollectionsCollectionIdRadius<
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
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['radius']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.collections)[':collectionId']['radius']['$post']>,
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
  const mutationDefaults = getPostCollectionsCollectionIdRadiusMutationOptions<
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

export function getCollectionsCollectionIdAreaQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['area']['$get']>
  >,
) {
  return ['collections', '/collections/:collectionId/area', toValue(args)] as const
}

export function getCollectionsCollectionIdAreaQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['area']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdAreaQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].area.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdArea<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['area']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['area']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['area']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['area']['$get']>>
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdAreaQueryKey>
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
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['area']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdAreaQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdAreaQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].area.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdAreaMutationKey() {
  return ['collections', '/collections/:collectionId/area', 'POST'] as const
}

export function getPostCollectionsCollectionIdAreaMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['area']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.collections)[':collectionId']['area']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdAreaMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.collections)[':collectionId']['area']['$post']>,
    ) {
      return parseResponse(client.collections[':collectionId'].area.$post(args, options))
    },
  })
}

export function usePostCollectionsCollectionIdArea<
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
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['area']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.collections)[':collectionId']['area']['$post']>,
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
  const mutationDefaults = getPostCollectionsCollectionIdAreaMutationOptions<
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

export function getCollectionsCollectionIdCubeQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['cube']['$get']>
  >,
) {
  return ['collections', '/collections/:collectionId/cube', toValue(args)] as const
}

export function getCollectionsCollectionIdCubeQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['cube']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdCubeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].cube.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdCube<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['cube']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['cube']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['cube']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['cube']['$get']>>
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdCubeQueryKey>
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
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['cube']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdCubeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdCubeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].cube.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdCubeMutationKey() {
  return ['collections', '/collections/:collectionId/cube', 'POST'] as const
}

export function getPostCollectionsCollectionIdCubeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['cube']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.collections)[':collectionId']['cube']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdCubeMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.collections)[':collectionId']['cube']['$post']>,
    ) {
      return parseResponse(client.collections[':collectionId'].cube.$post(args, options))
    },
  })
}

export function usePostCollectionsCollectionIdCube<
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
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['cube']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.collections)[':collectionId']['cube']['$post']>,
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
  const mutationDefaults = getPostCollectionsCollectionIdCubeMutationOptions<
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

export function getCollectionsCollectionIdTrajectoryQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$get']>
  >,
) {
  return ['collections', '/collections/:collectionId/trajectory', toValue(args)] as const
}

export function getCollectionsCollectionIdTrajectoryQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdTrajectoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].trajectory.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdTrajectory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['trajectory']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.collections)[':collectionId']['trajectory']['$get']>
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
                  ReturnType<(typeof client.collections)[':collectionId']['trajectory']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdTrajectoryQueryKey>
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
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['trajectory']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdTrajectoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdTrajectoryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].trajectory.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdTrajectoryMutationKey() {
  return ['collections', '/collections/:collectionId/trajectory', 'POST'] as const
}

export function getPostCollectionsCollectionIdTrajectoryMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['trajectory']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdTrajectoryMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$post']>,
    ) {
      return parseResponse(client.collections[':collectionId'].trajectory.$post(args, options))
    },
  })
}

export function usePostCollectionsCollectionIdTrajectory<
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
                  ReturnType<(typeof client.collections)[':collectionId']['trajectory']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$post']>,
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
  const mutationDefaults = getPostCollectionsCollectionIdTrajectoryMutationOptions<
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

export function getCollectionsCollectionIdCorridorQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$get']>
  >,
) {
  return ['collections', '/collections/:collectionId/corridor', toValue(args)] as const
}

export function getCollectionsCollectionIdCorridorQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdCorridorQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].corridor.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdCorridor<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['corridor']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.collections)[':collectionId']['corridor']['$get']>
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
                  ReturnType<(typeof client.collections)[':collectionId']['corridor']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdCorridorQueryKey>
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
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['corridor']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdCorridorQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdCorridorQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].corridor.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdCorridorMutationKey() {
  return ['collections', '/collections/:collectionId/corridor', 'POST'] as const
}

export function getPostCollectionsCollectionIdCorridorMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['corridor']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdCorridorMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$post']>,
    ) {
      return parseResponse(client.collections[':collectionId'].corridor.$post(args, options))
    },
  })
}

export function usePostCollectionsCollectionIdCorridor<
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
                  ReturnType<(typeof client.collections)[':collectionId']['corridor']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$post']>,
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
  const mutationDefaults = getPostCollectionsCollectionIdCorridorMutationOptions<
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

export function getCollectionsCollectionIdItemsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['items']['$get']>
  >,
) {
  return ['collections', '/collections/:collectionId/items', toValue(args)] as const
}

export function getCollectionsCollectionIdItemsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['items']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdItemsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].items.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdItems<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['items']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['items']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['items']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['items']['$get']>>
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdItemsQueryKey>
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
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['items']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdItemsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdItemsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].items.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdItemsMutationKey() {
  return ['collections', '/collections/:collectionId/items', 'POST'] as const
}

export function getPostCollectionsCollectionIdItemsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['items']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.collections)[':collectionId']['items']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdItemsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.collections)[':collectionId']['items']['$post']>,
    ) {
      return parseResponse(client.collections[':collectionId'].items.$post(args, options))
    },
  })
}

export function usePostCollectionsCollectionIdItems<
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
                Awaited<ReturnType<(typeof client.collections)[':collectionId']['items']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.collections)[':collectionId']['items']['$post']>,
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
  const mutationDefaults = getPostCollectionsCollectionIdItemsMutationOptions<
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

export function getCollectionsCollectionIdItemsItemIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['items'][':itemId']['$get']>
  >,
) {
  return ['collections', '/collections/:collectionId/items/:itemId', toValue(args)] as const
}

export function getCollectionsCollectionIdItemsItemIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['items'][':itemId']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdItemsItemIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].items[':itemId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdItemsItemId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.collections)[':collectionId']['items'][':itemId']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['items'][':itemId']['$get']>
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
                    (typeof client.collections)[':collectionId']['items'][':itemId']['$get']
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
                    (typeof client.collections)[':collectionId']['items'][':itemId']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdItemsItemIdQueryKey>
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
            ReturnType<(typeof client.collections)[':collectionId']['items'][':itemId']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdItemsItemIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdItemsItemIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].items[':itemId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdItemsItemIdMutationKey() {
  return ['collections', '/collections/:collectionId/items/:itemId', 'POST'] as const
}

export function getPostCollectionsCollectionIdItemsItemIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.collections)[':collectionId']['items'][':itemId']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.collections)[':collectionId']['items'][':itemId']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdItemsItemIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.collections)[':collectionId']['items'][':itemId']['$post']
      >,
    ) {
      return parseResponse(
        client.collections[':collectionId'].items[':itemId'].$post(args, options),
      )
    },
  })
}

export function usePostCollectionsCollectionIdItemsItemId<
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
                    (typeof client.collections)[':collectionId']['items'][':itemId']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.collections)[':collectionId']['items'][':itemId']['$post']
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
  const mutationDefaults = getPostCollectionsCollectionIdItemsItemIdMutationOptions<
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

export function getCollectionsCollectionIdInstancesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['instances']['$get']>
  >,
) {
  return ['collections', '/collections/:collectionId/instances', toValue(args)] as const
}

export function getCollectionsCollectionIdInstancesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['instances']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdInstancesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].instances.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdInstances<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['instances']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['instances']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.collections)[':collectionId']['instances']['$get']>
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
                  ReturnType<(typeof client.collections)[':collectionId']['instances']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdInstancesQueryKey>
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
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['instances']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdInstancesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].instances.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
    >
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/position',
    toValue(args),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdPositionQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].position.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdPosition<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
    >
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey>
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
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].instances[':instanceId'].position.$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationKey() {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/position',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$post']
      >,
    ) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].position.$post(args, options),
      )
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdPosition<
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$post']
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
  const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
    >
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/radius',
    toValue(args),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdRadiusQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].radius.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdRadius<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
    >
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey>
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
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].instances[':instanceId'].radius.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationKey() {
  return ['collections', '/collections/:collectionId/instances/:instanceId/radius', 'POST'] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$post']
      >,
    ) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].radius.$post(args, options),
      )
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdRadius<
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$post']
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
  const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
    >
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/area',
    toValue(args),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdAreaQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].area.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdArea<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
    >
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey>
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
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].instances[':instanceId'].area.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationKey() {
  return ['collections', '/collections/:collectionId/instances/:instanceId/area', 'POST'] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$post']
      >,
    ) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].area.$post(args, options),
      )
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdArea<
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$post']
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
  const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
    >
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/cube',
    toValue(args),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdCubeQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].cube.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdCube<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
    >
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey>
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
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].instances[':instanceId'].cube.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationKey() {
  return ['collections', '/collections/:collectionId/instances/:instanceId/cube', 'POST'] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$post']
      >,
    ) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].cube.$post(args, options),
      )
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdCube<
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$post']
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
  const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
    >
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/trajectory',
    toValue(args),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].trajectory.$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdTrajectory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
    >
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey>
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
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].instances[':instanceId'].trajectory.$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationKey() {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/trajectory',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$post']
      >,
    ) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].trajectory.$post(
          args,
          options,
        ),
      )
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdTrajectory<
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$post']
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
  const mutationDefaults =
    getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
    >
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/corridor',
    toValue(args),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdCorridorQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].corridor.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdCorridor<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
    >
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey>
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
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].instances[':instanceId'].corridor.$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationKey() {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/corridor',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$post']
      >,
    ) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].corridor.$post(args, options),
      )
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdCorridor<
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$post']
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
  const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationOptions<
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

export function getCollectionsCollectionIdLocationsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['locations']['$get']>
  >,
) {
  return ['collections', '/collections/:collectionId/locations', toValue(args)] as const
}

export function getCollectionsCollectionIdLocationsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['locations']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdLocationsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].locations.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdLocations<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['locations']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.collections)[':collectionId']['locations']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.collections)[':collectionId']['locations']['$get']>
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
                  ReturnType<(typeof client.collections)[':collectionId']['locations']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdLocationsQueryKey>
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
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['locations']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdLocationsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdLocationsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].locations.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdLocationsMutationKey() {
  return ['collections', '/collections/:collectionId/locations', 'POST'] as const
}

export function getPostCollectionsCollectionIdLocationsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.collections)[':collectionId']['locations']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.collections)[':collectionId']['locations']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdLocationsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.collections)[':collectionId']['locations']['$post']>,
    ) {
      return parseResponse(client.collections[':collectionId'].locations.$post(args, options))
    },
  })
}

export function usePostCollectionsCollectionIdLocations<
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
                  ReturnType<(typeof client.collections)[':collectionId']['locations']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.collections)[':collectionId']['locations']['$post']>,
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
  const mutationDefaults = getPostCollectionsCollectionIdLocationsMutationOptions<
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

export function getCollectionsCollectionIdLocationsLocationIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
    >
  >,
) {
  return ['collections', '/collections/:collectionId/locations/:locationId', toValue(args)] as const
}

export function getCollectionsCollectionIdLocationsLocationIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdLocationsLocationIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].locations[':locationId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdLocationsLocationId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
    >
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
                    (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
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
                    (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdLocationsLocationIdQueryKey>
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
              (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdLocationsLocationIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdLocationsLocationIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].locations[':locationId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdLocationsLocationIdMutationKey() {
  return ['collections', '/collections/:collectionId/locations/:locationId', 'POST'] as const
}

export function getPostCollectionsCollectionIdLocationsLocationIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.collections)[':collectionId']['locations'][':locationId']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.collections)[':collectionId']['locations'][':locationId']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdLocationsLocationIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.collections)[':collectionId']['locations'][':locationId']['$post']
      >,
    ) {
      return parseResponse(
        client.collections[':collectionId'].locations[':locationId'].$post(args, options),
      )
    },
  })
}

export function usePostCollectionsCollectionIdLocationsLocationId<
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
                    (typeof client.collections)[':collectionId']['locations'][':locationId']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.collections)[':collectionId']['locations'][':locationId']['$post']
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
  const mutationDefaults = getPostCollectionsCollectionIdLocationsLocationIdMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
    >
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/locations',
    toValue(args),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].locations.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdLocations<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
    >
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey>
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
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].instances[':instanceId'].locations.$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationKey() {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/locations',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$post']
      >,
    ) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].locations.$post(args, options),
      )
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdLocations<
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$post']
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
  const mutationDefaults =
    getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
    >
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/locations/:locationId',
    toValue(args),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey(args),
    ),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].locations[':locationId'].$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdLocationsLocationId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
    >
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<
            typeof getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey
          >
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
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.collections[':collectionId'].instances[':instanceId'].locations[
            ':locationId'
          ].$get(toValue(args), { ...clientOptions, init: { ...clientOptions?.init, signal } }),
        )
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationKey() {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/locations/:locationId',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$post']
      >,
    ) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].locations[':locationId'].$post(
          args,
          options,
        ),
      )
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdLocationsLocationId<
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
                    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$post']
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
  const mutationDefaults =
    getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationOptions<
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
