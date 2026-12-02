import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getEthKey() {
  return ['eth'] as const
}

export function getGetEthV1KeystoresKey() {
  return ['eth', '/eth/v1/keystores'] as const
}

export function useGetEthV1Keystores<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1KeystoresKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.eth.v1.keystores.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1Keystores<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1KeystoresKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.eth.v1.keystores.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostEthV1KeystoresKey() {
  return ['eth', '/eth/v1/keystores', 'POST'] as const
}

export function usePostEthV1Keystores<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.eth.v1.keystores.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1KeystoresKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.eth.v1.keystores.$post> }) =>
        parseResponse(client.eth.v1.keystores.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1KeystoresKey() {
  return ['eth', '/eth/v1/keystores', 'DELETE'] as const
}

export function useDeleteEthV1Keystores<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$delete>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.eth.v1.keystores.$delete>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1KeystoresKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.eth.v1.keystores.$delete> }) =>
        parseResponse(client.eth.v1.keystores.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetEthV1RemotekeysKey() {
  return ['eth', '/eth/v1/remotekeys'] as const
}

export function useGetEthV1Remotekeys<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1RemotekeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.eth.v1.remotekeys.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1Remotekeys<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1RemotekeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.eth.v1.remotekeys.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostEthV1RemotekeysKey() {
  return ['eth', '/eth/v1/remotekeys', 'POST'] as const
}

export function usePostEthV1Remotekeys<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.eth.v1.remotekeys.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1RemotekeysKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.eth.v1.remotekeys.$post> }) =>
        parseResponse(client.eth.v1.remotekeys.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1RemotekeysKey() {
  return ['eth', '/eth/v1/remotekeys', 'DELETE'] as const
}

export function useDeleteEthV1Remotekeys<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$delete>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.eth.v1.remotekeys.$delete>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1RemotekeysKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.eth.v1.remotekeys.$delete> }) =>
        parseResponse(client.eth.v1.remotekeys.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorPubkeyBuilderConfigKey(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>,
) {
  return ['eth', '/eth/v1/validator/:pubkey/builder_config', args] as const
}

export function useGetEthV1ValidatorPubkeyBuilderConfig<TError = unknown>(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>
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
        ? getGetEthV1ValidatorPubkeyBuilderConfigKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.eth.v1.validator[':pubkey'].builder_config.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorPubkeyBuilderConfig<TError = unknown>(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>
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
        ? getGetEthV1ValidatorPubkeyBuilderConfigKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.eth.v1.validator[':pubkey'].builder_config.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorPubkeyBuilderConfigKey() {
  return ['eth', '/eth/v1/validator/:pubkey/builder_config', 'POST'] as const
}

export function usePostEthV1ValidatorPubkeyBuilderConfig<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$post']>
          >
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPubkeyBuilderConfigKey()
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
            (typeof client.eth.v1.validator)[':pubkey']['builder_config']['$post']
          >
        },
      ) =>
        parseResponse(client.eth.v1.validator[':pubkey'].builder_config.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1ValidatorPubkeyBuilderConfigKey() {
  return ['eth', '/eth/v1/validator/:pubkey/builder_config', 'DELETE'] as const
}

export function useDeleteEthV1ValidatorPubkeyBuilderConfig<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1ValidatorPubkeyBuilderConfigKey()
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
            (typeof client.eth.v1.validator)[':pubkey']['builder_config']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.eth.v1.validator[':pubkey'].builder_config.$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorPubkeyFeerecipientKey(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>,
) {
  return ['eth', '/eth/v1/validator/:pubkey/feerecipient', args] as const
}

export function useGetEthV1ValidatorPubkeyFeerecipient<TError = unknown>(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>>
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
        ? getGetEthV1ValidatorPubkeyFeerecipientKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.eth.v1.validator[':pubkey'].feerecipient.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorPubkeyFeerecipient<TError = unknown>(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>>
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
        ? getGetEthV1ValidatorPubkeyFeerecipientKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.eth.v1.validator[':pubkey'].feerecipient.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorPubkeyFeerecipientKey() {
  return ['eth', '/eth/v1/validator/:pubkey/feerecipient', 'POST'] as const
}

export function usePostEthV1ValidatorPubkeyFeerecipient<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPubkeyFeerecipientKey()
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
            (typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$post']
          >
        },
      ) => parseResponse(client.eth.v1.validator[':pubkey'].feerecipient.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1ValidatorPubkeyFeerecipientKey() {
  return ['eth', '/eth/v1/validator/:pubkey/feerecipient', 'DELETE'] as const
}

export function useDeleteEthV1ValidatorPubkeyFeerecipient<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1ValidatorPubkeyFeerecipientKey()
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
            (typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$delete']
          >
        },
      ) =>
        parseResponse(client.eth.v1.validator[':pubkey'].feerecipient.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorPubkeyGasLimitKey(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>,
) {
  return ['eth', '/eth/v1/validator/:pubkey/gas_limit', args] as const
}

export function useGetEthV1ValidatorPubkeyGasLimit<TError = unknown>(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>>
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
        ? getGetEthV1ValidatorPubkeyGasLimitKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.eth.v1.validator[':pubkey'].gas_limit.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorPubkeyGasLimit<TError = unknown>(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>>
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
        ? getGetEthV1ValidatorPubkeyGasLimitKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.eth.v1.validator[':pubkey'].gas_limit.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorPubkeyGasLimitKey() {
  return ['eth', '/eth/v1/validator/:pubkey/gas_limit', 'POST'] as const
}

export function usePostEthV1ValidatorPubkeyGasLimit<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPubkeyGasLimitKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$post']>
        },
      ) => parseResponse(client.eth.v1.validator[':pubkey'].gas_limit.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1ValidatorPubkeyGasLimitKey() {
  return ['eth', '/eth/v1/validator/:pubkey/gas_limit', 'DELETE'] as const
}

export function useDeleteEthV1ValidatorPubkeyGasLimit<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1ValidatorPubkeyGasLimitKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$delete']>
        },
      ) => parseResponse(client.eth.v1.validator[':pubkey'].gas_limit.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorPubkeyGraffitiKey(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>,
) {
  return ['eth', '/eth/v1/validator/:pubkey/graffiti', args] as const
}

export function useGetEthV1ValidatorPubkeyGraffiti<TError = unknown>(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>>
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
        ? getGetEthV1ValidatorPubkeyGraffitiKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.eth.v1.validator[':pubkey'].graffiti.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorPubkeyGraffiti<TError = unknown>(
  args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>>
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
        ? getGetEthV1ValidatorPubkeyGraffitiKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.eth.v1.validator[':pubkey'].graffiti.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorPubkeyGraffitiKey() {
  return ['eth', '/eth/v1/validator/:pubkey/graffiti', 'POST'] as const
}

export function usePostEthV1ValidatorPubkeyGraffiti<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPubkeyGraffitiKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$post']>
        },
      ) => parseResponse(client.eth.v1.validator[':pubkey'].graffiti.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1ValidatorPubkeyGraffitiKey() {
  return ['eth', '/eth/v1/validator/:pubkey/graffiti', 'DELETE'] as const
}

export function useDeleteEthV1ValidatorPubkeyGraffiti<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1ValidatorPubkeyGraffitiKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$delete']>
        },
      ) => parseResponse(client.eth.v1.validator[':pubkey'].graffiti.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostEthV1ValidatorPubkeyVoluntaryExitKey() {
  return ['eth', '/eth/v1/validator/:pubkey/voluntary_exit', 'POST'] as const
}

export function usePostEthV1ValidatorPubkeyVoluntaryExit<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.eth.v1.validator)[':pubkey']['voluntary_exit']['$post']>
          >
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['voluntary_exit']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPubkeyVoluntaryExitKey()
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
            (typeof client.eth.v1.validator)[':pubkey']['voluntary_exit']['$post']
          >
        },
      ) =>
        parseResponse(client.eth.v1.validator[':pubkey'].voluntary_exit.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}
