import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  DefaultError,
  QueryClient,
} from '@tanstack/solid-query'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getV2Key() {
  return ['v2'] as const
}

export function getV2HealthLiveQueryKey() {
  return ['v2', '/v2/health/live'] as const
}

export function getV2HealthLiveQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV2HealthLiveQueryKey>
  >({
    queryKey: getV2HealthLiveQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.health.live.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createV2HealthLive<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getV2HealthLiveQueryKey>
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
    return { ...getV2HealthLiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2HealthReadyQueryKey() {
  return ['v2', '/v2/health/ready'] as const
}

export function getV2HealthReadyQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV2HealthReadyQueryKey>
  >({
    queryKey: getV2HealthReadyQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.health.ready.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createV2HealthReady<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getV2HealthReadyQueryKey>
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
    return { ...getV2HealthReadyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryKey(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
  >,
) {
  return ['v2', '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/ready', args] as const
}

export function getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryKey>
  >({
    queryKey: getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].ready.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createV2ModelsMODELNAMEVersionsMODELVERSIONReady<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
  >,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryKey>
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
    return {
      ...getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV2IndexQueryKey() {
  return ['v2', '/v2/'] as const
}

export function getV2IndexQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2IndexQueryKey>
  >({
    queryKey: getV2IndexQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.index.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createV2Index<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getV2IndexQueryKey>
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
    return { ...getV2IndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2ModelsMODELNAMEVersionsMODELVERSIONQueryKey(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
  >,
) {
  return ['v2', '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}', args] as const
}

export function getV2ModelsMODELNAMEVersionsMODELVERSIONQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2ModelsMODELNAMEVersionsMODELVERSIONQueryKey>
  >({
    queryKey: getV2ModelsMODELNAMEVersionsMODELVERSIONQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createV2ModelsMODELNAMEVersionsMODELVERSION<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
  >,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getV2ModelsMODELNAMEVersionsMODELVERSIONQueryKey>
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
    return {
      ...getV2ModelsMODELNAMEVersionsMODELVERSIONQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV2ModelsMODELNAMEVersionsMODELVERSIONInferMutationKey() {
  return ['v2', '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/infer', 'POST'] as const
}

export function getPostV2ModelsMODELNAMEVersionsMODELVERSIONInferMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['infer']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['infer']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostV2ModelsMODELNAMEVersionsMODELVERSIONInferMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['infer']['$post']
      >,
    ) {
      return parseResponse(
        client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].infer.$post(args, options),
      )
    },
  })
}

export function createPostV2ModelsMODELNAMEVersionsMODELVERSIONInfer<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<
                    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['infer']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['infer']['$post']
          >,
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation, options: clientOptions } = options?.() ?? {}
    const mutationDefaults = getPostV2ModelsMODELNAMEVersionsMODELVERSIONInferMutationOptions<
      TError,
      TOnMutateResult
    >(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
