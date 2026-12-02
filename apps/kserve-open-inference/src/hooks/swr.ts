import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2HealthLiveKey() {
  return ['v2', '/v2/health/live'] as const
}

export function useGetV2HealthLive<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2HealthLiveKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v2.health.live.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2HealthLive<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2HealthLiveKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.live.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v2.health.live.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetV2HealthReadyKey() {
  return ['v2', '/v2/health/ready'] as const
}

export function useGetV2HealthReady<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2HealthReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v2.health.ready.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2HealthReady<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2HealthReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.health.ready.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v2.health.ready.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetV2ModelsMODELNAMEVersionsMODELVERSIONReadyKey(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
  >,
) {
  return ['v2', '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/ready', args] as const
}

export function useGetV2ModelsMODELNAMEVersionsMODELVERSIONReady<TError = unknown>(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ModelsMODELNAMEVersionsMODELVERSIONReadyKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].ready.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ModelsMODELNAMEVersionsMODELVERSIONReady<TError = unknown>(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['ready']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ModelsMODELNAMEVersionsMODELVERSIONReadyKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].ready.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetV2IndexKey() {
  return ['v2', '/v2/'] as const
}

export function useGetV2Index<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2IndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v2.index.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Index<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2IndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.v2.index.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.v2.index.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetV2ModelsMODELNAMEVersionsMODELVERSIONKey(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
  >,
) {
  return ['v2', '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}', args] as const
}

export function useGetV2ModelsMODELNAMEVersionsMODELVERSION<TError = unknown>(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ModelsMODELNAMEVersionsMODELVERSIONKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ModelsMODELNAMEVersionsMODELVERSION<TError = unknown>(
  args: InferRequestType<
    (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ModelsMODELNAMEVersionsMODELVERSIONKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostV2ModelsMODELNAMEVersionsMODELVERSIONInferKey() {
  return ['v2', '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/infer', 'POST'] as const
}

export function usePostV2ModelsMODELNAMEVersionsMODELVERSIONInfer<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['infer']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ModelsMODELNAMEVersionsMODELVERSIONInferKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<
            (typeof client.v2.models)['${MODEL_NAME}']['versions']['${MODEL_VERSION}']['infer']['$post']
          >
        },
      ) =>
        parseResponse(
          client.v2.models['${MODEL_NAME}'].versions['${MODEL_VERSION}'].infer.$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}
