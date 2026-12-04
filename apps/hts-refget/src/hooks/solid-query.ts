import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, DefaultError, QueryClient } from '@tanstack/solid-query'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getSequenceKey() {
  return ['sequence'] as const
}

export function getSequenceServiceInfoQueryKey() {
  return ['sequence', '/sequence/service-info'] as const
}

export function getSequenceServiceInfoQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)['service-info']['$get']>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)['service-info']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSequenceServiceInfoQueryKey>
  >({
    queryKey: getSequenceServiceInfoQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.sequence['service-info'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createSequenceServiceInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)['service-info']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.sequence)['service-info']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getSequenceServiceInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSequenceServiceInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSequenceIdQueryKey(
  args: InferRequestType<(typeof client.sequence)[':id']['$get']>,
) {
  const { header: _, ...keyArgs } = args
  return ['sequence', '/sequence/:id', keyArgs] as const
}

export function getSequenceIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<(typeof client.sequence)[':id']['$get']>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getSequenceIdQueryKey>
  >({
    queryKey: getSequenceIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.sequence[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createSequenceId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.sequence)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getSequenceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSequenceIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getSequenceIdMetadataQueryKey(
  args: InferRequestType<(typeof client.sequence)[':id']['metadata']['$get']>,
) {
  return ['sequence', '/sequence/:id/metadata', args] as const
}

export function getSequenceIdMetadataQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['metadata']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.sequence)[':id']['metadata']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getSequenceIdMetadataQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.sequence[':id'].metadata.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createSequenceIdMetadata<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.sequence)[':id']['metadata']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.sequence)[':id']['metadata']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSequenceIdMetadataQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}
