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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2HealthLiveQueryKey() {
  return ['v2', '/v2/health/live'] as const
}

export function getV2HealthLiveQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV2HealthLiveQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.health.live.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV2HealthLive<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
          >,
          ReturnType<typeof getV2HealthLiveQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV2HealthLiveQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV2HealthLiveQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.health.live.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2HealthReadyQueryKey() {
  return ['v2', '/v2/health/ready'] as const
}

export function getV2HealthReadyQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV2HealthReadyQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.health.ready.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV2HealthReady<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>
            >
          >,
          ReturnType<typeof getV2HealthReadyQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getV2HealthReadyQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV2HealthReadyQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.health.ready.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
    >
  >,
) {
  return ['v2', '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/ready', toValue(args)] as const
}

export function getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].ready.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2ModelsMODELNAMEVersionsMODELVERSIONReady<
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
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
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
                    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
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
                    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryKey>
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
              (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ModelsMODELNAMEVersionsMODELVERSIONReadyQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].ready.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2IndexQueryKey() {
  return ['v2', '/v2/'] as const
}

export function getV2IndexQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getV2IndexQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.index.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useV2Index<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>
          >,
          ReturnType<typeof getV2IndexQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getV2IndexQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getV2IndexQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.index.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getV2ModelsMODELNAMEVersionsMODELVERSIONQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
    >
  >,
) {
  return ['v2', '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}', toValue(args)] as const
}

export function getV2ModelsMODELNAMEVersionsMODELVERSIONQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getV2ModelsMODELNAMEVersionsMODELVERSIONQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useV2ModelsMODELNAMEVersionsMODELVERSION<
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
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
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
                    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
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
                    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getV2ModelsMODELNAMEVersionsMODELVERSIONQueryKey>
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
              (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getV2ModelsMODELNAMEVersionsMODELVERSIONQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ModelsMODELNAMEVersionsMODELVERSIONQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostV2ModelsMODELNAMEVersionsMODELVERSIONInfer<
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
  const mutationDefaults = getPostV2ModelsMODELNAMEVersionsMODELVERSIONInferMutationOptions<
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
