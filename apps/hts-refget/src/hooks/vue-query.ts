import { useQuery } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  DefaultError,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getSequenceKey() {
  return ['sequence'] as const
}

export function getSequenceServiceInfoQueryKey() {
  return ['sequence', '/sequence/service-info'] as const
}

export function getSequenceServiceInfoQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getSequenceServiceInfoQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.sequence['service-info'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useSequenceServiceInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)['service-info']['$get']>>>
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
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.sequence)['service-info']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.sequence)['service-info']['$get']>>
              >
            >
          >,
          ReturnType<typeof getSequenceServiceInfoQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)['service-info']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSequenceServiceInfoQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getSequenceServiceInfoQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.sequence['service-info'].$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getSequenceIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.sequence)[':id']['$get']>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['sequence', '/sequence/:id', keyArgs] as const
}

export function getSequenceIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.sequence)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getSequenceIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.sequence[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useSequenceId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.sequence)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getSequenceIdQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getSequenceIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getSequenceIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.sequence[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getSequenceIdMetadataQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.sequence)[':id']['metadata']['$get']>>,
) {
  return ['sequence', '/sequence/:id/metadata', toValue(args)] as const
}

export function getSequenceIdMetadataQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.sequence)[':id']['metadata']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getSequenceIdMetadataQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.sequence[':id'].metadata.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useSequenceIdMetadata<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['metadata']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.sequence)[':id']['metadata']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.sequence)[':id']['metadata']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.sequence)[':id']['metadata']['$get']>>
              >
            >
          >,
          ReturnType<typeof getSequenceIdMetadataQueryKey>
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
          Awaited<ReturnType<(typeof client.sequence)[':id']['metadata']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSequenceIdMetadataQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getSequenceIdMetadataQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.sequence[':id'].metadata.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}
