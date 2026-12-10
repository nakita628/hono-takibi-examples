import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type {
  CreateQueryOptions,
  CreateMutationOptions,
  DefaultError,
} from '@tanstack/angular-query'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getConformanceKey() {
  return ['conformance'] as const
}

export function getQueryKey(args: InferRequestType<typeof client.index.$get>) {
  return ['', '/', args] as const
}

export function getQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.index.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.index.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.index.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getQueryKey>
  >({
    queryKey: getQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.index.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectGet<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.index.$get>>>>>,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.index.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.index.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getConformanceQueryKey(args: InferRequestType<typeof client.conformance.$get>) {
  return ['conformance', '/conformance', args] as const
}

export function getConformanceQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.conformance.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.conformance.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.conformance.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getConformanceQueryKey>
  >({
    queryKey: getConformanceQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.conformance.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectConformance<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.conformance.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.conformance.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.conformance.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getConformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConformanceQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getCollectionsQueryKey(args: InferRequestType<typeof client.collections.$get>) {
  return ['collections', '/collections', args] as const
}

export function getCollectionsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.collections.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.collections.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.collections.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function injectCollections<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.collections.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.collections.$get>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.collections.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  })
}

export function getCollectionsCollectionIdQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['$get']>,
) {
  return ['collections', '/collections/:collectionId', args] as const
}

export function getCollectionsCollectionIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.collections)[':collectionId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.collections)[':collectionId']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getCollectionsCollectionIdPositionQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['position']['$get']>,
) {
  return ['collections', '/collections/:collectionId/position', args] as const
}

export function getCollectionsCollectionIdPositionQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['position']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.collections)[':collectionId']['position']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdPositionQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].position.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdPosition<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['position']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.collections)[':collectionId']['position']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdPositionQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdPosition<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdPositionMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdRadiusQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['radius']['$get']>,
) {
  return ['collections', '/collections/:collectionId/radius', args] as const
}

export function getCollectionsCollectionIdRadiusQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['radius']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.collections)[':collectionId']['radius']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdRadiusQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].radius.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdRadius<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['radius']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.collections)[':collectionId']['radius']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdRadiusQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdRadius<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdRadiusMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdAreaQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['area']['$get']>,
) {
  return ['collections', '/collections/:collectionId/area', args] as const
}

export function getCollectionsCollectionIdAreaQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['area']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.collections)[':collectionId']['area']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdAreaQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].area.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdArea<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['area']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.collections)[':collectionId']['area']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdAreaQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdArea<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdAreaMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdCubeQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['cube']['$get']>,
) {
  return ['collections', '/collections/:collectionId/cube', args] as const
}

export function getCollectionsCollectionIdCubeQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['cube']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.collections)[':collectionId']['cube']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdCubeQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].cube.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdCube<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['cube']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.collections)[':collectionId']['cube']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdCubeQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdCube<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdCubeMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdTrajectoryQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$get']>,
) {
  return ['collections', '/collections/:collectionId/trajectory', args] as const
}

export function getCollectionsCollectionIdTrajectoryQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['trajectory']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdTrajectoryQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].trajectory.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdTrajectory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['trajectory']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.collections)[':collectionId']['trajectory']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getCollectionsCollectionIdTrajectoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdTrajectoryQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdTrajectory<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdTrajectoryMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdCorridorQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$get']>,
) {
  return ['collections', '/collections/:collectionId/corridor', args] as const
}

export function getCollectionsCollectionIdCorridorQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['corridor']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdCorridorQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].corridor.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdCorridor<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['corridor']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.collections)[':collectionId']['corridor']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdCorridorQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdCorridor<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdCorridorMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdItemsQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['items']['$get']>,
) {
  return ['collections', '/collections/:collectionId/items', args] as const
}

export function getCollectionsCollectionIdItemsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['items']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.collections)[':collectionId']['items']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdItemsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].items.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdItems<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['items']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.collections)[':collectionId']['items']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdItemsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdItems<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdItemsMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdItemsItemIdQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['items'][':itemId']['$get']>,
) {
  return ['collections', '/collections/:collectionId/items/:itemId', args] as const
}

export function getCollectionsCollectionIdItemsItemIdQueryOptions<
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
  args: InferRequestType<(typeof client.collections)[':collectionId']['items'][':itemId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdItemsItemIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].items[':itemId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdItemsItemId<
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
  args: () => InferRequestType<
    (typeof client.collections)[':collectionId']['items'][':itemId']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdItemsItemIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdItemsItemId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        InferRequestType<(typeof client.collections)[':collectionId']['items'][':itemId']['$post']>,
        TOnMutateResult
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdItemsItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['instances']['$get']>,
) {
  return ['collections', '/collections/:collectionId/instances', args] as const
}

export function getCollectionsCollectionIdInstancesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['instances']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.collections)[':collectionId']['instances']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdInstancesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].instances.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdInstances<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['instances']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.collections)[':collectionId']['instances']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
  >,
) {
  return ['collections', '/collections/:collectionId/instances/:instanceId/position', args] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdPositionQueryOptions<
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
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].position.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdPosition<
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
  args: () => InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['position']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdPositionQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdInstancesInstanceIdPosition<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationOptions<
        TError,
        TOnMutateResult
      >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
  >,
) {
  return ['collections', '/collections/:collectionId/instances/:instanceId/radius', args] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdRadiusQueryOptions<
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
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].radius.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdRadius<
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
  args: () => InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['radius']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdRadiusQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdInstancesInstanceIdRadius<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
  >,
) {
  return ['collections', '/collections/:collectionId/instances/:instanceId/area', args] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdAreaQueryOptions<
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
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].area.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdArea<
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
  args: () => InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['area']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdAreaQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdInstancesInstanceIdArea<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
  >,
) {
  return ['collections', '/collections/:collectionId/instances/:instanceId/cube', args] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdCubeQueryOptions<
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
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].cube.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdCube<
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
  args: () => InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['cube']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdCubeQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdInstancesInstanceIdCube<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/trajectory',
    args,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryOptions<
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
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].trajectory.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdTrajectory<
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
  args: () => InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['trajectory']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdInstancesInstanceIdTrajectory<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationOptions<
        TError,
        TOnMutateResult
      >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
  >,
) {
  return ['collections', '/collections/:collectionId/instances/:instanceId/corridor', args] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdCorridorQueryOptions<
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
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].corridor.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdCorridor<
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
  args: () => InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['corridor']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdCorridorQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdInstancesInstanceIdCorridor<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationOptions<
        TError,
        TOnMutateResult
      >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdLocationsQueryKey(
  args: InferRequestType<(typeof client.collections)[':collectionId']['locations']['$get']>,
) {
  return ['collections', '/collections/:collectionId/locations', args] as const
}

export function getCollectionsCollectionIdLocationsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['locations']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.collections)[':collectionId']['locations']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdLocationsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].locations.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdLocations<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.collections)[':collectionId']['locations']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.collections)[':collectionId']['locations']['$get']>,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdLocationsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdLocations<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdLocationsMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdLocationsLocationIdQueryKey(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
  >,
) {
  return ['collections', '/collections/:collectionId/locations/:locationId', args] as const
}

export function getCollectionsCollectionIdLocationsLocationIdQueryOptions<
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
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdLocationsLocationIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].locations[':locationId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdLocationsLocationId<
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
  args: () => InferRequestType<
    (typeof client.collections)[':collectionId']['locations'][':locationId']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdLocationsLocationIdQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdLocationsLocationId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionIdLocationsLocationIdMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/locations',
    args,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsQueryOptions<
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
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].locations.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdLocations<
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
  args: () => InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdLocationsQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdInstancesInstanceIdLocations<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationOptions<
        TError,
        TOnMutateResult
      >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey(
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
  >,
) {
  return [
    'collections',
    '/collections/:collectionId/instances/:instanceId/locations/:locationId',
    args,
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryOptions<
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
  args: InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.collections[':collectionId'].instances[':instanceId'].locations[':locationId'].$get(
          args,
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  })
}

export function injectCollectionsCollectionIdInstancesInstanceIdLocationsLocationId<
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
  args: () => InferRequestType<
    (typeof client.collections)[':collectionId']['instances'][':instanceId']['locations'][':locationId']['$get']
  >,
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryOptions<
        TData,
        TError
      >(args(), clientOptions),
      ...query,
    }
  })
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

export function injectPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
) {
  return injectMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults =
      getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationOptions<
        TError,
        TOnMutateResult
      >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
