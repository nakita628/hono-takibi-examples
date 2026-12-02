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

export function getEthKey() {
  return ['eth'] as const
}

export function getEthV1KeystoresQueryKey() {
  return ['eth', '/eth/v1/keystores'] as const
}

export function getEthV1KeystoresQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getEthV1KeystoresQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.eth.v1.keystores.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useEthV1Keystores<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$get>>>
            >
          >,
          ReturnType<typeof getEthV1KeystoresQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getEthV1KeystoresQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getEthV1KeystoresQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.eth.v1.keystores.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostEthV1KeystoresMutationKey() {
  return ['eth', '/eth/v1/keystores', 'POST'] as const
}

export function getPostEthV1KeystoresMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.eth.v1.keystores.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEthV1KeystoresMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.eth.v1.keystores.$post>) {
      return parseResponse(client.eth.v1.keystores.$post(args, options))
    },
  })
}

export function usePostEthV1Keystores<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.eth.v1.keystores.$post>,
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
  const mutationDefaults = getPostEthV1KeystoresMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteEthV1KeystoresMutationKey() {
  return ['eth', '/eth/v1/keystores', 'DELETE'] as const
}

export function getDeleteEthV1KeystoresMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$delete>>>>
    >,
    TError,
    InferRequestType<typeof client.eth.v1.keystores.$delete>,
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1KeystoresMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.eth.v1.keystores.$delete>) {
      return parseResponse(client.eth.v1.keystores.$delete(args, options))
    },
  })
}

export function useDeleteEthV1Keystores<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.keystores.$delete>>>
            >
          >,
          TError,
          InferRequestType<typeof client.eth.v1.keystores.$delete>,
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
  const mutationDefaults = getDeleteEthV1KeystoresMutationOptions<TError, TOnMutateResult>(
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

export function getEthV1RemotekeysQueryKey() {
  return ['eth', '/eth/v1/remotekeys'] as const
}

export function getEthV1RemotekeysQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getEthV1RemotekeysQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.eth.v1.remotekeys.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useEthV1Remotekeys<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$get>>>
            >
          >,
          ReturnType<typeof getEthV1RemotekeysQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getEthV1RemotekeysQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getEthV1RemotekeysQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.eth.v1.remotekeys.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostEthV1RemotekeysMutationKey() {
  return ['eth', '/eth/v1/remotekeys', 'POST'] as const
}

export function getPostEthV1RemotekeysMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.eth.v1.remotekeys.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEthV1RemotekeysMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.eth.v1.remotekeys.$post>) {
      return parseResponse(client.eth.v1.remotekeys.$post(args, options))
    },
  })
}

export function usePostEthV1Remotekeys<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.eth.v1.remotekeys.$post>,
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
  const mutationDefaults = getPostEthV1RemotekeysMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteEthV1RemotekeysMutationKey() {
  return ['eth', '/eth/v1/remotekeys', 'DELETE'] as const
}

export function getDeleteEthV1RemotekeysMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$delete>>>>
    >,
    TError,
    InferRequestType<typeof client.eth.v1.remotekeys.$delete>,
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1RemotekeysMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.eth.v1.remotekeys.$delete>) {
      return parseResponse(client.eth.v1.remotekeys.$delete(args, options))
    },
  })
}

export function useDeleteEthV1Remotekeys<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.eth.v1.remotekeys.$delete>>>
            >
          >,
          TError,
          InferRequestType<typeof client.eth.v1.remotekeys.$delete>,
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
  const mutationDefaults = getDeleteEthV1RemotekeysMutationOptions<TError, TOnMutateResult>(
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

export function getEthV1ValidatorPubkeyBuilderConfigQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>
  >,
) {
  return ['eth', '/eth/v1/validator/:pubkey/builder_config', toValue(args)] as const
}

export function getEthV1ValidatorPubkeyBuilderConfigQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEthV1ValidatorPubkeyBuilderConfigQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.eth.v1.validator[':pubkey'].builder_config.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useEthV1ValidatorPubkeyBuilderConfig<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>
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
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getEthV1ValidatorPubkeyBuilderConfigQueryKey>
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
          Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEthV1ValidatorPubkeyBuilderConfigQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEthV1ValidatorPubkeyBuilderConfigQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.eth.v1.validator[':pubkey'].builder_config.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostEthV1ValidatorPubkeyBuilderConfigMutationKey() {
  return ['eth', '/eth/v1/validator/:pubkey/builder_config', 'POST'] as const
}

export function getPostEthV1ValidatorPubkeyBuilderConfigMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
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
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPubkeyBuilderConfigMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.eth.v1.validator)[':pubkey']['builder_config']['$post']
      >,
    ) {
      return parseResponse(client.eth.v1.validator[':pubkey'].builder_config.$post(args, options))
    },
  })
}

export function usePostEthV1ValidatorPubkeyBuilderConfig<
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
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$post']>,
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
  const mutationDefaults = getPostEthV1ValidatorPubkeyBuilderConfigMutationOptions<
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

export function getDeleteEthV1ValidatorPubkeyBuilderConfigMutationKey() {
  return ['eth', '/eth/v1/validator/:pubkey/builder_config', 'DELETE'] as const
}

export function getDeleteEthV1ValidatorPubkeyBuilderConfigMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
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
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['builder_config']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1ValidatorPubkeyBuilderConfigMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.eth.v1.validator)[':pubkey']['builder_config']['$delete']
      >,
    ) {
      return parseResponse(client.eth.v1.validator[':pubkey'].builder_config.$delete(args, options))
    },
  })
}

export function useDeleteEthV1ValidatorPubkeyBuilderConfig<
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
                      (typeof client.eth.v1.validator)[':pubkey']['builder_config']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.eth.v1.validator)[':pubkey']['builder_config']['$delete']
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
  const mutationDefaults = getDeleteEthV1ValidatorPubkeyBuilderConfigMutationOptions<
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

export function getEthV1ValidatorPubkeyFeerecipientQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>
  >,
) {
  return ['eth', '/eth/v1/validator/:pubkey/feerecipient', toValue(args)] as const
}

export function getEthV1ValidatorPubkeyFeerecipientQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEthV1ValidatorPubkeyFeerecipientQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.eth.v1.validator[':pubkey'].feerecipient.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useEthV1ValidatorPubkeyFeerecipient<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>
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
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getEthV1ValidatorPubkeyFeerecipientQueryKey>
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
          Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEthV1ValidatorPubkeyFeerecipientQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEthV1ValidatorPubkeyFeerecipientQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.eth.v1.validator[':pubkey'].feerecipient.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostEthV1ValidatorPubkeyFeerecipientMutationKey() {
  return ['eth', '/eth/v1/validator/:pubkey/feerecipient', 'POST'] as const
}

export function getPostEthV1ValidatorPubkeyFeerecipientMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPubkeyFeerecipientMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$post']>,
    ) {
      return parseResponse(client.eth.v1.validator[':pubkey'].feerecipient.$post(args, options))
    },
  })
}

export function usePostEthV1ValidatorPubkeyFeerecipient<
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
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$post']>,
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
  const mutationDefaults = getPostEthV1ValidatorPubkeyFeerecipientMutationOptions<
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

export function getDeleteEthV1ValidatorPubkeyFeerecipientMutationKey() {
  return ['eth', '/eth/v1/validator/:pubkey/feerecipient', 'DELETE'] as const
}

export function getDeleteEthV1ValidatorPubkeyFeerecipientMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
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
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1ValidatorPubkeyFeerecipientMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$delete']
      >,
    ) {
      return parseResponse(client.eth.v1.validator[':pubkey'].feerecipient.$delete(args, options))
    },
  })
}

export function useDeleteEthV1ValidatorPubkeyFeerecipient<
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
                      (typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['feerecipient']['$delete']>,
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
  const mutationDefaults = getDeleteEthV1ValidatorPubkeyFeerecipientMutationOptions<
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

export function getEthV1ValidatorPubkeyGasLimitQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>
  >,
) {
  return ['eth', '/eth/v1/validator/:pubkey/gas_limit', toValue(args)] as const
}

export function getEthV1ValidatorPubkeyGasLimitQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEthV1ValidatorPubkeyGasLimitQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.eth.v1.validator[':pubkey'].gas_limit.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useEthV1ValidatorPubkeyGasLimit<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>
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
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getEthV1ValidatorPubkeyGasLimitQueryKey>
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
          Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEthV1ValidatorPubkeyGasLimitQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEthV1ValidatorPubkeyGasLimitQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.eth.v1.validator[':pubkey'].gas_limit.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostEthV1ValidatorPubkeyGasLimitMutationKey() {
  return ['eth', '/eth/v1/validator/:pubkey/gas_limit', 'POST'] as const
}

export function getPostEthV1ValidatorPubkeyGasLimitMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPubkeyGasLimitMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$post']>,
    ) {
      return parseResponse(client.eth.v1.validator[':pubkey'].gas_limit.$post(args, options))
    },
  })
}

export function usePostEthV1ValidatorPubkeyGasLimit<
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
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$post']>,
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
  const mutationDefaults = getPostEthV1ValidatorPubkeyGasLimitMutationOptions<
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

export function getDeleteEthV1ValidatorPubkeyGasLimitMutationKey() {
  return ['eth', '/eth/v1/validator/:pubkey/gas_limit', 'DELETE'] as const
}

export function getDeleteEthV1ValidatorPubkeyGasLimitMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1ValidatorPubkeyGasLimitMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$delete']>,
    ) {
      return parseResponse(client.eth.v1.validator[':pubkey'].gas_limit.$delete(args, options))
    },
  })
}

export function useDeleteEthV1ValidatorPubkeyGasLimit<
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
                    ReturnType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['gas_limit']['$delete']>,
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
  const mutationDefaults = getDeleteEthV1ValidatorPubkeyGasLimitMutationOptions<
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

export function getEthV1ValidatorPubkeyGraffitiQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>
  >,
) {
  return ['eth', '/eth/v1/validator/:pubkey/graffiti', toValue(args)] as const
}

export function getEthV1ValidatorPubkeyGraffitiQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEthV1ValidatorPubkeyGraffitiQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.eth.v1.validator[':pubkey'].graffiti.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useEthV1ValidatorPubkeyGraffiti<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>>
              >
            >
          >,
          ReturnType<typeof getEthV1ValidatorPubkeyGraffitiQueryKey>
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
          Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEthV1ValidatorPubkeyGraffitiQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEthV1ValidatorPubkeyGraffitiQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.eth.v1.validator[':pubkey'].graffiti.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostEthV1ValidatorPubkeyGraffitiMutationKey() {
  return ['eth', '/eth/v1/validator/:pubkey/graffiti', 'POST'] as const
}

export function getPostEthV1ValidatorPubkeyGraffitiMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPubkeyGraffitiMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$post']>,
    ) {
      return parseResponse(client.eth.v1.validator[':pubkey'].graffiti.$post(args, options))
    },
  })
}

export function usePostEthV1ValidatorPubkeyGraffiti<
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
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$post']>,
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
  const mutationDefaults = getPostEthV1ValidatorPubkeyGraffitiMutationOptions<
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

export function getDeleteEthV1ValidatorPubkeyGraffitiMutationKey() {
  return ['eth', '/eth/v1/validator/:pubkey/graffiti', 'DELETE'] as const
}

export function getDeleteEthV1ValidatorPubkeyGraffitiMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteEthV1ValidatorPubkeyGraffitiMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$delete']>,
    ) {
      return parseResponse(client.eth.v1.validator[':pubkey'].graffiti.$delete(args, options))
    },
  })
}

export function useDeleteEthV1ValidatorPubkeyGraffiti<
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
                    ReturnType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['graffiti']['$delete']>,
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
  const mutationDefaults = getDeleteEthV1ValidatorPubkeyGraffitiMutationOptions<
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

export function getPostEthV1ValidatorPubkeyVoluntaryExitMutationKey() {
  return ['eth', '/eth/v1/validator/:pubkey/voluntary_exit', 'POST'] as const
}

export function getPostEthV1ValidatorPubkeyVoluntaryExitMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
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
    InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['voluntary_exit']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPubkeyVoluntaryExitMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.eth.v1.validator)[':pubkey']['voluntary_exit']['$post']
      >,
    ) {
      return parseResponse(client.eth.v1.validator[':pubkey'].voluntary_exit.$post(args, options))
    },
  })
}

export function usePostEthV1ValidatorPubkeyVoluntaryExit<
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
                  ReturnType<(typeof client.eth.v1.validator)[':pubkey']['voluntary_exit']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.eth.v1.validator)[':pubkey']['voluntary_exit']['$post']>,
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
  const mutationDefaults = getPostEthV1ValidatorPubkeyVoluntaryExitMutationOptions<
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
