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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiAuthMutationKey() {
  return ['api', '/api/auth', 'POST'] as const
}

export function getPostApiAuthMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.auth.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.auth.$post>) {
      return parseResponse(client.api.auth.$post(args, options))
    },
  })
}

export function usePostApiAuth<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.auth.$post>,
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
  const mutationDefaults = getPostApiAuthMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAuthCheckMutationKey() {
  return ['api', '/api/auth/check', 'POST'] as const
}

export function getPostApiAuthCheckMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.check.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.auth.check.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthCheckMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.auth.check.$post>) {
      return parseResponse(client.api.auth.check.$post(args, options))
    },
  })
}

export function usePostApiAuthCheck<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.check.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.auth.check.$post>,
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
  const mutationDefaults = getPostApiAuthCheckMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiAuthLogoutMutationKey() {
  return ['api', '/api/auth/logout', 'POST'] as const
}

export function getPostApiAuthLogoutMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.logout.$post>>>>
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthLogoutMutationKey(),
    async mutationFn() {
      return parseResponse(client.api.auth.logout.$post(undefined, options))
    },
  })
}

export function usePostApiAuthLogout<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.logout.$post>>>
            >
          >,
          TError,
          void,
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
  const mutationDefaults = getPostApiAuthLogoutMutationOptions<TError, TOnMutateResult>(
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

export function getApiBlockImageQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.block.image.$get>>,
) {
  return ['api', '/api/block/image', toValue(args)] as const
}

export function getApiBlockImageQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.block.image.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockImageQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.image.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockImage<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.block.image.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>
            >
          >,
          ReturnType<typeof getApiBlockImageQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockImageQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockImageQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.image.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiBlockImageMutationKey() {
  return ['api', '/api/block/image', 'POST'] as const
}

export function getPostApiBlockImageMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.block.image.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.block.image.$post>) {
      return parseResponse(client.api.block.image.$post(args, options))
    },
  })
}

export function usePostApiBlockImage<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.block.image.$post>,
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
  const mutationDefaults = getPostApiBlockImageMutationOptions<TError, TOnMutateResult>(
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

export function getApiBlockImageCloneFormatVersionQueryKey() {
  return ['api', '/api/block/image/clone_format_version'] as const
}

export function getApiBlockImageCloneFormatVersionQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiBlockImageCloneFormatVersionQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.image.clone_format_version.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockImageCloneFormatVersion<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
      >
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
                Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
              >
            >
          >,
          ReturnType<typeof getApiBlockImageCloneFormatVersionQueryKey>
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
          Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockImageCloneFormatVersionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiBlockImageCloneFormatVersionQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.image.clone_format_version.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiBlockImageDefaultFeaturesQueryKey() {
  return ['api', '/api/block/image/default_features'] as const
}

export function getApiBlockImageDefaultFeaturesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiBlockImageDefaultFeaturesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.image.default_features.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockImageDefaultFeatures<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>>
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
                Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>
              >
            >
          >,
          ReturnType<typeof getApiBlockImageDefaultFeaturesQueryKey>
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
          Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockImageDefaultFeaturesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiBlockImageDefaultFeaturesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.image.default_features.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiBlockImageTrashQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.block.image.trash.$get>>,
) {
  return ['api', '/api/block/image/trash', toValue(args)] as const
}

export function getApiBlockImageTrashQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.block.image.trash.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockImageTrashQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.image.trash.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockImageTrash<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.block.image.trash.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>
            >
          >,
          ReturnType<typeof getApiBlockImageTrashQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockImageTrashQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockImageTrashQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.image.trash.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiBlockImageTrashPurgeMutationKey() {
  return ['api', '/api/block/image/trash/purge', 'POST'] as const
}

export function getPostApiBlockImageTrashPurgeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.purge.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.block.image.trash.purge.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageTrashPurgeMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.block.image.trash.purge.$post>) {
      return parseResponse(client.api.block.image.trash.purge.$post(args, options))
    },
  })
}

export function usePostApiBlockImageTrashPurge<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.block.image.trash.purge.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.block.image.trash.purge.$post>,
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
  const mutationDefaults = getPostApiBlockImageTrashPurgeMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiBlockImageTrashImageIdSpecMutationKey() {
  return ['api', '/api/block/image/trash/:image_id_spec', 'DELETE'] as const
}

export function getDeleteApiBlockImageTrashImageIdSpecMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.image.trash)[':image_id_spec']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.block.image.trash)[':image_id_spec']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockImageTrashImageIdSpecMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.block.image.trash)[':image_id_spec']['$delete']>,
    ) {
      return parseResponse(client.api.block.image.trash[':image_id_spec'].$delete(args, options))
    },
  })
}

export function useDeleteApiBlockImageTrashImageIdSpec<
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
                    ReturnType<(typeof client.api.block.image.trash)[':image_id_spec']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.block.image.trash)[':image_id_spec']['$delete']>,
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
  const mutationDefaults = getDeleteApiBlockImageTrashImageIdSpecMutationOptions<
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

export function getPostApiBlockImageTrashImageIdSpecRestoreMutationKey() {
  return ['api', '/api/block/image/trash/:image_id_spec/restore', 'POST'] as const
}

export function getPostApiBlockImageTrashImageIdSpecRestoreMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api.block.image.trash)[':image_id_spec']['restore']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.image.trash)[':image_id_spec']['restore']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageTrashImageIdSpecRestoreMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.image.trash)[':image_id_spec']['restore']['$post']
      >,
    ) {
      return parseResponse(
        client.api.block.image.trash[':image_id_spec'].restore.$post(args, options),
      )
    },
  })
}

export function usePostApiBlockImageTrashImageIdSpecRestore<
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
                    (typeof client.api.block.image.trash)[':image_id_spec']['restore']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.image.trash)[':image_id_spec']['restore']['$post']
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
  const mutationDefaults = getPostApiBlockImageTrashImageIdSpecRestoreMutationOptions<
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

export function getApiBlockImageImageSpecQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.block.image)[':image_spec']['$get']>>,
) {
  return ['api', '/api/block/image/:image_spec', toValue(args)] as const
}

export function getApiBlockImageImageSpecQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.block.image)[':image_spec']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockImageImageSpecQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.image[':image_spec'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockImageImageSpec<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.block.image)[':image_spec']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiBlockImageImageSpecQueryKey>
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
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockImageImageSpecQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockImageImageSpecQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.image[':image_spec'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiBlockImageImageSpecMutationKey() {
  return ['api', '/api/block/image/:image_spec', 'PUT'] as const
}

export function getPutApiBlockImageImageSpecMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockImageImageSpecMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.block.image)[':image_spec']['$put']>,
    ) {
      return parseResponse(client.api.block.image[':image_spec'].$put(args, options))
    },
  })
}

export function usePutApiBlockImageImageSpec<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.image)[':image_spec']['$put']>,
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
  const mutationDefaults = getPutApiBlockImageImageSpecMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiBlockImageImageSpecMutationKey() {
  return ['api', '/api/block/image/:image_spec', 'DELETE'] as const
}

export function getDeleteApiBlockImageImageSpecMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockImageImageSpecMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.block.image)[':image_spec']['$delete']>,
    ) {
      return parseResponse(client.api.block.image[':image_spec'].$delete(args, options))
    },
  })
}

export function useDeleteApiBlockImageImageSpec<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.block.image)[':image_spec']['$delete']>,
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
  const mutationDefaults = getDeleteApiBlockImageImageSpecMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiBlockImageImageSpecCopyMutationKey() {
  return ['api', '/api/block/image/:image_spec/copy', 'POST'] as const
}

export function getPostApiBlockImageImageSpecCopyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecCopyMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>,
    ) {
      return parseResponse(client.api.block.image[':image_spec'].copy.$post(args, options))
    },
  })
}

export function usePostApiBlockImageImageSpecCopy<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>,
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
  const mutationDefaults = getPostApiBlockImageImageSpecCopyMutationOptions<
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

export function getPostApiBlockImageImageSpecFlattenMutationKey() {
  return ['api', '/api/block/image/:image_spec/flatten', 'POST'] as const
}

export function getPostApiBlockImageImageSpecFlattenMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecFlattenMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>,
    ) {
      return parseResponse(client.api.block.image[':image_spec'].flatten.$post(args, options))
    },
  })
}

export function usePostApiBlockImageImageSpecFlatten<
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
                  ReturnType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>,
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
  const mutationDefaults = getPostApiBlockImageImageSpecFlattenMutationOptions<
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

export function getPostApiBlockImageImageSpecMoveTrashMutationKey() {
  return ['api', '/api/block/image/:image_spec/move_trash', 'POST'] as const
}

export function getPostApiBlockImageImageSpecMoveTrashMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['move_trash']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['move_trash']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecMoveTrashMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.block.image)[':image_spec']['move_trash']['$post']>,
    ) {
      return parseResponse(client.api.block.image[':image_spec'].move_trash.$post(args, options))
    },
  })
}

export function usePostApiBlockImageImageSpecMoveTrash<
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
                  ReturnType<(typeof client.api.block.image)[':image_spec']['move_trash']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.image)[':image_spec']['move_trash']['$post']>,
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
  const mutationDefaults = getPostApiBlockImageImageSpecMoveTrashMutationOptions<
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

export function getPostApiBlockImageImageSpecSnapMutationKey() {
  return ['api', '/api/block/image/:image_spec/snap', 'POST'] as const
}

export function getPostApiBlockImageImageSpecSnapMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecSnapMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>,
    ) {
      return parseResponse(client.api.block.image[':image_spec'].snap.$post(args, options))
    },
  })
}

export function usePostApiBlockImageImageSpecSnap<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>,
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
  const mutationDefaults = getPostApiBlockImageImageSpecSnapMutationOptions<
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

export function getPutApiBlockImageImageSpecSnapSnapshotNameMutationKey() {
  return ['api', '/api/block/image/:image_spec/snap/:snapshot_name', 'PUT'] as const
}

export function getPutApiBlockImageImageSpecSnapSnapshotNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockImageImageSpecSnapSnapshotNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$put']
      >,
    ) {
      return parseResponse(
        client.api.block.image[':image_spec'].snap[':snapshot_name'].$put(args, options),
      )
    },
  })
}

export function usePutApiBlockImageImageSpecSnapSnapshotName<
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
                    (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$put']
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
  const mutationDefaults = getPutApiBlockImageImageSpecSnapSnapshotNameMutationOptions<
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

export function getDeleteApiBlockImageImageSpecSnapSnapshotNameMutationKey() {
  return ['api', '/api/block/image/:image_spec/snap/:snapshot_name', 'DELETE'] as const
}

export function getDeleteApiBlockImageImageSpecSnapSnapshotNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockImageImageSpecSnapSnapshotNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.block.image[':image_spec'].snap[':snapshot_name'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiBlockImageImageSpecSnapSnapshotName<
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
                      (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$delete']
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
  const mutationDefaults = getDeleteApiBlockImageImageSpecSnapSnapshotNameMutationOptions<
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

export function getPostApiBlockImageImageSpecSnapSnapshotNameCloneMutationKey() {
  return ['api', '/api/block/image/:image_spec/snap/:snapshot_name/clone', 'POST'] as const
}

export function getPostApiBlockImageImageSpecSnapSnapshotNameCloneMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['clone']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['clone']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecSnapSnapshotNameCloneMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['clone']['$post']
      >,
    ) {
      return parseResponse(
        client.api.block.image[':image_spec'].snap[':snapshot_name'].clone.$post(args, options),
      )
    },
  })
}

export function usePostApiBlockImageImageSpecSnapSnapshotNameClone<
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
                    (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['clone']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['clone']['$post']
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
  const mutationDefaults = getPostApiBlockImageImageSpecSnapSnapshotNameCloneMutationOptions<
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

export function getPostApiBlockImageImageSpecSnapSnapshotNameRollbackMutationKey() {
  return ['api', '/api/block/image/:image_spec/snap/:snapshot_name/rollback', 'POST'] as const
}

export function getPostApiBlockImageImageSpecSnapSnapshotNameRollbackMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['rollback']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['rollback']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockImageImageSpecSnapSnapshotNameRollbackMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['rollback']['$post']
      >,
    ) {
      return parseResponse(
        client.api.block.image[':image_spec'].snap[':snapshot_name'].rollback.$post(args, options),
      )
    },
  })
}

export function usePostApiBlockImageImageSpecSnapSnapshotNameRollback<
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
                    (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['rollback']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['rollback']['$post']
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
  const mutationDefaults = getPostApiBlockImageImageSpecSnapSnapshotNameRollbackMutationOptions<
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

export function getApiBlockMirroringPoolPoolNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>
  >,
) {
  return ['api', '/api/block/mirroring/pool/:pool_name', toValue(args)] as const
}

export function getApiBlockMirroringPoolPoolNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockMirroringPoolPoolNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.mirroring.pool[':pool_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockMirroringPoolPoolName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiBlockMirroringPoolPoolNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringPoolPoolNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockMirroringPoolPoolNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.mirroring.pool[':pool_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiBlockMirroringPoolPoolNameMutationKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name', 'PUT'] as const
}

export function getPutApiBlockMirroringPoolPoolNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockMirroringPoolPoolNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>,
    ) {
      return parseResponse(client.api.block.mirroring.pool[':pool_name'].$put(args, options))
    },
  })
}

export function usePutApiBlockMirroringPoolPoolName<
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
                Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>,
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
  const mutationDefaults = getPutApiBlockMirroringPoolPoolNameMutationOptions<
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

export function getPostApiBlockMirroringPoolPoolNameBootstrapPeerMutationKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name/bootstrap/peer', 'POST'] as const
}

export function getPostApiBlockMirroringPoolPoolNameBootstrapPeerMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['peer']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['peer']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockMirroringPoolPoolNameBootstrapPeerMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['peer']['$post']
      >,
    ) {
      return parseResponse(
        client.api.block.mirroring.pool[':pool_name'].bootstrap.peer.$post(args, options),
      )
    },
  })
}

export function usePostApiBlockMirroringPoolPoolNameBootstrapPeer<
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
                    (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['peer']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['peer']['$post']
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
  const mutationDefaults = getPostApiBlockMirroringPoolPoolNameBootstrapPeerMutationOptions<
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

export function getPostApiBlockMirroringPoolPoolNameBootstrapTokenMutationKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name/bootstrap/token', 'POST'] as const
}

export function getPostApiBlockMirroringPoolPoolNameBootstrapTokenMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['token']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['token']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockMirroringPoolPoolNameBootstrapTokenMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['token']['$post']
      >,
    ) {
      return parseResponse(
        client.api.block.mirroring.pool[':pool_name'].bootstrap.token.$post(args, options),
      )
    },
  })
}

export function usePostApiBlockMirroringPoolPoolNameBootstrapToken<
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
                    (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['token']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['token']['$post']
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
  const mutationDefaults = getPostApiBlockMirroringPoolPoolNameBootstrapTokenMutationOptions<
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

export function getApiBlockMirroringPoolPoolNamePeerQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>
  >,
) {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer', toValue(args)] as const
}

export function getApiBlockMirroringPoolPoolNamePeerQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockMirroringPoolPoolNamePeerQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.mirroring.pool[':pool_name'].peer.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockMirroringPoolPoolNamePeer<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>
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
                  ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiBlockMirroringPoolPoolNamePeerQueryKey>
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
            ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringPoolPoolNamePeerQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockMirroringPoolPoolNamePeerQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.mirroring.pool[':pool_name'].peer.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiBlockMirroringPoolPoolNamePeerMutationKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer', 'POST'] as const
}

export function getPostApiBlockMirroringPoolPoolNamePeerMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockMirroringPoolPoolNamePeerMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$post']
      >,
    ) {
      return parseResponse(client.api.block.mirroring.pool[':pool_name'].peer.$post(args, options))
    },
  })
}

export function usePostApiBlockMirroringPoolPoolNamePeer<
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
                    (typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$post']>,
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
  const mutationDefaults = getPostApiBlockMirroringPoolPoolNamePeerMutationOptions<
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

export function getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
    >
  >,
) {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid', toValue(args)] as const
}

export function getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockMirroringPoolPoolNamePeerPeerUuid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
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
                    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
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
                    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey>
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
              (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiBlockMirroringPoolPoolNamePeerPeerUuidMutationKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid', 'PUT'] as const
}

export function getPutApiBlockMirroringPoolPoolNamePeerPeerUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockMirroringPoolPoolNamePeerPeerUuidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$put']
      >,
    ) {
      return parseResponse(
        client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$put(args, options),
      )
    },
  })
}

export function usePutApiBlockMirroringPoolPoolNamePeerPeerUuid<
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
                    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$put']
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
  const mutationDefaults = getPutApiBlockMirroringPoolPoolNamePeerPeerUuidMutationOptions<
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

export function getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidMutationKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid', 'DELETE'] as const
}

export function getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiBlockMirroringPoolPoolNamePeerPeerUuid<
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
                      (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$delete']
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
  const mutationDefaults = getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidMutationOptions<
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

export function getApiBlockMirroringSiteNameQueryKey() {
  return ['api', '/api/block/mirroring/site_name'] as const
}

export function getApiBlockMirroringSiteNameQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiBlockMirroringSiteNameQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.mirroring.site_name.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockMirroringSiteName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>>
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
                Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>
              >
            >
          >,
          ReturnType<typeof getApiBlockMirroringSiteNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringSiteNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiBlockMirroringSiteNameQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.mirroring.site_name.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiBlockMirroringSiteNameMutationKey() {
  return ['api', '/api/block/mirroring/site_name', 'PUT'] as const
}

export function getPutApiBlockMirroringSiteNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.block.mirroring.site_name.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockMirroringSiteNameMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.block.mirroring.site_name.$put>) {
      return parseResponse(client.api.block.mirroring.site_name.$put(args, options))
    },
  })
}

export function usePutApiBlockMirroringSiteName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.block.mirroring.site_name.$put>,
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
  const mutationDefaults = getPutApiBlockMirroringSiteNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiBlockMirroringSummaryQueryKey() {
  return ['api', '/api/block/mirroring/summary'] as const
}

export function getApiBlockMirroringSummaryQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiBlockMirroringSummaryQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.mirroring.summary.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockMirroringSummary<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>>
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
                Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>
              >
            >
          >,
          ReturnType<typeof getApiBlockMirroringSummaryQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringSummaryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiBlockMirroringSummaryQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.mirroring.summary.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiBlockMirroringPoolNameImageNameSummaryQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
    >
  >,
) {
  return ['api', '/api/block/mirroring/:pool_name/:image_name/summary', toValue(args)] as const
}

export function getApiBlockMirroringPoolNameImageNameSummaryQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockMirroringPoolNameImageNameSummaryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.mirroring[':pool_name'][':image_name'].summary.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockMirroringPoolNameImageNameSummary<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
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
                    (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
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
                    (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiBlockMirroringPoolNameImageNameSummaryQueryKey>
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
              (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringPoolNameImageNameSummaryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockMirroringPoolNameImageNameSummaryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.mirroring[':pool_name'][':image_name'].summary.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiBlockPoolPoolNameGroupQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>
  >,
) {
  return ['api', '/api/block/pool/:pool_name/group', toValue(args)] as const
}

export function getApiBlockPoolPoolNameGroupQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockPoolPoolNameGroupQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockPoolPoolNameGroup<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiBlockPoolPoolNameGroupQueryKey>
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
          Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockPoolPoolNameGroupQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockPoolPoolNameGroupQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.pool[':pool_name'].group.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiBlockPoolPoolNameGroupMutationKey() {
  return ['api', '/api/block/pool/:pool_name/group', 'POST'] as const
}

export function getPostApiBlockPoolPoolNameGroupMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockPoolPoolNameGroupMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>,
    ) {
      return parseResponse(client.api.block.pool[':pool_name'].group.$post(args, options))
    },
  })
}

export function usePostApiBlockPoolPoolNameGroup<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>,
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
  const mutationDefaults = getPostApiBlockPoolPoolNameGroupMutationOptions<TError, TOnMutateResult>(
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

export function getApiBlockPoolPoolNameGroupGroupNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']>
  >,
) {
  return ['api', '/api/block/pool/:pool_name/group/:group_name', toValue(args)] as const
}

export function getApiBlockPoolPoolNameGroupGroupNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockPoolPoolNameGroupGroupNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockPoolPoolNameGroupGroupName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']>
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameQueryKey>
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
            ReturnType<(typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockPoolPoolNameGroupGroupNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiBlockPoolPoolNameGroupGroupNameMutationKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name', 'PUT'] as const
}

export function getPutApiBlockPoolPoolNameGroupGroupNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockPoolPoolNameGroupGroupNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$put']
      >,
    ) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].$put(args, options),
      )
    },
  })
}

export function usePutApiBlockPoolPoolNameGroupGroupName<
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$put']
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
  const mutationDefaults = getPutApiBlockPoolPoolNameGroupGroupNameMutationOptions<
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

export function getDeleteApiBlockPoolPoolNameGroupGroupNameMutationKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name', 'DELETE'] as const
}

export function getDeleteApiBlockPoolPoolNameGroupGroupNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockPoolPoolNameGroupGroupNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiBlockPoolPoolNameGroupGroupName<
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
                      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$delete']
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
  const mutationDefaults = getDeleteApiBlockPoolPoolNameGroupGroupNameMutationOptions<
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

export function getPostApiBlockPoolPoolNameGroupGroupNameImageMutationKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/image', 'POST'] as const
}

export function getPostApiBlockPoolPoolNameGroupGroupNameImageMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockPoolPoolNameGroupGroupNameImageMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$post']
      >,
    ) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].image.$post(args, options),
      )
    },
  })
}

export function usePostApiBlockPoolPoolNameGroupGroupNameImage<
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$post']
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
  const mutationDefaults = getPostApiBlockPoolPoolNameGroupGroupNameImageMutationOptions<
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

export function getDeleteApiBlockPoolPoolNameGroupGroupNameImageMutationKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/image', 'DELETE'] as const
}

export function getDeleteApiBlockPoolPoolNameGroupGroupNameImageMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockPoolPoolNameGroupGroupNameImageMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].image.$delete(args, options),
      )
    },
  })
}

export function useDeleteApiBlockPoolPoolNameGroupGroupNameImage<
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
                      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$delete']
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
  const mutationDefaults = getDeleteApiBlockPoolPoolNameGroupGroupNameImageMutationOptions<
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

export function getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
    >
  >,
) {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/snap', toValue(args)] as const
}

export function getApiBlockPoolPoolNameGroupGroupNameSnapQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].snap.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockPoolPoolNameGroupGroupNameSnap<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey>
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
              (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].snap.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiBlockPoolPoolNameGroupGroupNameSnapMutationKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/snap', 'POST'] as const
}

export function getPostApiBlockPoolPoolNameGroupGroupNameSnapMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockPoolPoolNameGroupGroupNameSnapMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$post']
      >,
    ) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].snap.$post(args, options),
      )
    },
  })
}

export function usePostApiBlockPoolPoolNameGroupGroupNameSnap<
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$post']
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
  const mutationDefaults = getPostApiBlockPoolPoolNameGroupGroupNameSnapMutationOptions<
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

export function getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
    >
  >,
) {
  return [
    'api',
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    toValue(args),
  ] as const
}

export function getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey>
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
              (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name', 'PUT'] as const
}

export function getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$put']
      >,
    ) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$put(
          args,
          options,
        ),
      )
    },
  })
}

export function usePutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$put']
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
  const mutationDefaults = getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationOptions<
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

export function getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationKey() {
  return [
    'api',
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    'DELETE',
  ] as const
}

export function getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$delete(
          args,
          options,
        ),
      )
    },
  })
}

export function useDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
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
                      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$delete']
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
    getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationOptions<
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

export function getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackMutationKey() {
  return [
    'api',
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    'POST',
  ] as const
}

export function getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['rollback']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['rollback']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['rollback']['$post']
      >,
    ) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].snap[
          ':snapshot_name'
        ].rollback.$post(args, options),
      )
    },
  })
}

export function usePostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback<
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['rollback']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['rollback']['$post']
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
    getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackMutationOptions<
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

export function getApiBlockPoolPoolNameNamespaceQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>
  >,
) {
  return ['api', '/api/block/pool/:pool_name/namespace', toValue(args)] as const
}

export function getApiBlockPoolPoolNameNamespaceQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiBlockPoolPoolNameNamespaceQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.block.pool[':pool_name'].namespace.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiBlockPoolPoolNameNamespace<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>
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
                  ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiBlockPoolPoolNameNamespaceQueryKey>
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
          Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockPoolPoolNameNamespaceQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBlockPoolPoolNameNamespaceQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.block.pool[':pool_name'].namespace.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiBlockPoolPoolNameNamespaceMutationKey() {
  return ['api', '/api/block/pool/:pool_name/namespace', 'POST'] as const
}

export function getPostApiBlockPoolPoolNameNamespaceMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiBlockPoolPoolNameNamespaceMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>,
    ) {
      return parseResponse(client.api.block.pool[':pool_name'].namespace.$post(args, options))
    },
  })
}

export function usePostApiBlockPoolPoolNameNamespace<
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
                  ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>,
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
  const mutationDefaults = getPostApiBlockPoolPoolNameNamespaceMutationOptions<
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

export function getDeleteApiBlockPoolPoolNameNamespaceNamespaceMutationKey() {
  return ['api', '/api/block/pool/:pool_name/namespace/:namespace', 'DELETE'] as const
}

export function getDeleteApiBlockPoolPoolNameNamespaceNamespaceMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.block.pool)[':pool_name']['namespace'][':namespace']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['namespace'][':namespace']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiBlockPoolPoolNameNamespaceNamespaceMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.block.pool)[':pool_name']['namespace'][':namespace']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.block.pool[':pool_name'].namespace[':namespace'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiBlockPoolPoolNameNamespaceNamespace<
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
                      (typeof client.api.block.pool)[':pool_name']['namespace'][':namespace']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.block.pool)[':pool_name']['namespace'][':namespace']['$delete']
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
  const mutationDefaults = getDeleteApiBlockPoolPoolNameNamespaceNamespaceMutationOptions<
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

export function getApiCephfsQueryKey() {
  return ['api', '/api/cephfs'] as const
}

export function getApiCephfsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiCephfsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiCephfs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>
          >,
          ReturnType<typeof getApiCephfsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiCephfsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiCephfsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiCephfsMutationKey() {
  return ['api', '/api/cephfs', 'POST'] as const
}

export function getPostApiCephfsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.cephfs.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.$post>) {
      return parseResponse(client.api.cephfs.$post(args, options))
    },
  })
}

export function usePostApiCephfs<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.$post>,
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
  const mutationDefaults = getPostApiCephfsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiCephfsAuthMutationKey() {
  return ['api', '/api/cephfs/auth', 'PUT'] as const
}

export function getPutApiCephfsAuthMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.auth.$put>>>>
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.auth.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsAuthMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.auth.$put>) {
      return parseResponse(client.api.cephfs.auth.$put(args, options))
    },
  })
}

export function usePutApiCephfsAuth<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.auth.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.auth.$put>,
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
  const mutationDefaults = getPutApiCephfsAuthMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiCephfsMirrorMutationKey() {
  return ['api', '/api/cephfs/mirror', 'POST'] as const
}

export function getPostApiCephfsMirrorMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.mirror.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.mirror.$post>) {
      return parseResponse(client.api.cephfs.mirror.$post(args, options))
    },
  })
}

export function usePostApiCephfsMirror<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.mirror.$post>,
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
  const mutationDefaults = getPostApiCephfsMirrorMutationOptions<TError, TOnMutateResult>(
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

export function getApiCephfsMirrorDaemonStatusQueryKey() {
  return ['api', '/api/cephfs/mirror/daemon/status'] as const
}

export function getApiCephfsMirrorDaemonStatusQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiCephfsMirrorDaemonStatusQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.mirror.daemon.status.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsMirrorDaemonStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>>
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
                Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsMirrorDaemonStatusQueryKey>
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
          Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsMirrorDaemonStatusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiCephfsMirrorDaemonStatusQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.mirror.daemon.status.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiCephfsMirrorDirectoryMutationKey() {
  return ['api', '/api/cephfs/mirror/directory', 'POST'] as const
}

export function getPostApiCephfsMirrorDirectoryMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.mirror.directory.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorDirectoryMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.mirror.directory.$post>) {
      return parseResponse(client.api.cephfs.mirror.directory.$post(args, options))
    },
  })
}

export function usePostApiCephfsMirrorDirectory<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.mirror.directory.$post>,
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
  const mutationDefaults = getPostApiCephfsMirrorDirectoryMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiCephfsMirrorDirectoryMutationKey() {
  return ['api', '/api/cephfs/mirror/directory', 'DELETE'] as const
}

export function getDeleteApiCephfsMirrorDirectoryMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.$delete>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<typeof client.api.cephfs.mirror.directory.$delete>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsMirrorDirectoryMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.mirror.directory.$delete>) {
      return parseResponse(client.api.cephfs.mirror.directory.$delete(args, options))
    },
  })
}

export function useDeleteApiCephfsMirrorDirectory<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.$delete>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<typeof client.api.cephfs.mirror.directory.$delete>,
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
  const mutationDefaults = getDeleteApiCephfsMirrorDirectoryMutationOptions<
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

export function getApiCephfsMirrorDirectoryFsNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>
  >,
) {
  return ['api', '/api/cephfs/mirror/directory/:fs_name', toValue(args)] as const
}

export function getApiCephfsMirrorDirectoryFsNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsMirrorDirectoryFsNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.mirror.directory[':fs_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsMirrorDirectoryFsName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsMirrorDirectoryFsNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsMirrorDirectoryFsNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsMirrorDirectoryFsNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.mirror.directory[':fs_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiCephfsMirrorDisableMutationKey() {
  return ['api', '/api/cephfs/mirror/disable', 'POST'] as const
}

export function getPostApiCephfsMirrorDisableMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.disable.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.mirror.disable.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorDisableMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.mirror.disable.$post>) {
      return parseResponse(client.api.cephfs.mirror.disable.$post(args, options))
    },
  })
}

export function usePostApiCephfsMirrorDisable<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cephfs.mirror.disable.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.mirror.disable.$post>,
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
  const mutationDefaults = getPostApiCephfsMirrorDisableMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiCephfsMirrorEnableMutationKey() {
  return ['api', '/api/cephfs/mirror/enable', 'POST'] as const
}

export function getPostApiCephfsMirrorEnableMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.enable.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.mirror.enable.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorEnableMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.mirror.enable.$post>) {
      return parseResponse(client.api.cephfs.mirror.enable.$post(args, options))
    },
  })
}

export function usePostApiCephfsMirrorEnable<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cephfs.mirror.enable.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.mirror.enable.$post>,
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
  const mutationDefaults = getPostApiCephfsMirrorEnableMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiCephfsMirrorTokenMutationKey() {
  return ['api', '/api/cephfs/mirror/token', 'POST'] as const
}

export function getPostApiCephfsMirrorTokenMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.token.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.mirror.token.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorTokenMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.mirror.token.$post>) {
      return parseResponse(client.api.cephfs.mirror.token.$post(args, options))
    },
  })
}

export function usePostApiCephfsMirrorToken<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.token.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.mirror.token.$post>,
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
  const mutationDefaults = getPostApiCephfsMirrorTokenMutationOptions<TError, TOnMutateResult>(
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

export function getApiCephfsMirrorFsNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>,
) {
  return ['api', '/api/cephfs/mirror/:fs_name', toValue(args)] as const
}

export function getApiCephfsMirrorFsNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsMirrorFsNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.mirror[':fs_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsMirrorFsName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsMirrorFsNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsMirrorFsNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsMirrorFsNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.mirror[':fs_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiCephfsMirrorFsNameCheckpointQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>
  >,
) {
  return ['api', '/api/cephfs/mirror/:fs_name/checkpoint', toValue(args)] as const
}

export function getApiCephfsMirrorFsNameCheckpointQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsMirrorFsNameCheckpointQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.mirror[':fs_name'].checkpoint.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsMirrorFsNameCheckpoint<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>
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
                  ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiCephfsMirrorFsNameCheckpointQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsMirrorFsNameCheckpointQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsMirrorFsNameCheckpointQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.mirror[':fs_name'].checkpoint.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiCephfsMirrorFsNameCheckpointMutationKey() {
  return ['api', '/api/cephfs/mirror/:fs_name/checkpoint', 'POST'] as const
}

export function getPostApiCephfsMirrorFsNameCheckpointMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorFsNameCheckpointMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']>,
    ) {
      return parseResponse(client.api.cephfs.mirror[':fs_name'].checkpoint.$post(args, options))
    },
  })
}

export function usePostApiCephfsMirrorFsNameCheckpoint<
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
                  ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']>,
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
  const mutationDefaults = getPostApiCephfsMirrorFsNameCheckpointMutationOptions<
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

export function getDeleteApiCephfsMirrorFsNameCheckpointMutationKey() {
  return ['api', '/api/cephfs/mirror/:fs_name/checkpoint', 'DELETE'] as const
}

export function getDeleteApiCephfsMirrorFsNameCheckpointMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsMirrorFsNameCheckpointMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$delete']
      >,
    ) {
      return parseResponse(client.api.cephfs.mirror[':fs_name'].checkpoint.$delete(args, options))
    },
  })
}

export function useDeleteApiCephfsMirrorFsNameCheckpoint<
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
                      (typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$delete']>,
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
  const mutationDefaults = getDeleteApiCephfsMirrorFsNameCheckpointMutationOptions<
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

export function getPostApiCephfsMirrorFsNameCheckpointNowMutationKey() {
  return ['api', '/api/cephfs/mirror/:fs_name/checkpoint/now', 'POST'] as const
}

export function getPostApiCephfsMirrorFsNameCheckpointNowMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['now']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['now']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsMirrorFsNameCheckpointNowMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['now']['$post']
      >,
    ) {
      return parseResponse(client.api.cephfs.mirror[':fs_name'].checkpoint.now.$post(args, options))
    },
  })
}

export function usePostApiCephfsMirrorFsNameCheckpointNow<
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
                    (typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['now']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['now']['$post']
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
  const mutationDefaults = getPostApiCephfsMirrorFsNameCheckpointNowMutationOptions<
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

export function getApiCephfsMirrorFsNameStatusQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>
  >,
) {
  return ['api', '/api/cephfs/mirror/:fs_name/status', toValue(args)] as const
}

export function getApiCephfsMirrorFsNameStatusQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsMirrorFsNameStatusQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.mirror[':fs_name'].status.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsMirrorFsNameStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsMirrorFsNameStatusQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsMirrorFsNameStatusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsMirrorFsNameStatusQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.mirror[':fs_name'].status.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiCephfsMirrorFsNamePeerUuidMutationKey() {
  return ['api', '/api/cephfs/mirror/:fs_name/:peer_uuid', 'DELETE'] as const
}

export function getDeleteApiCephfsMirrorFsNamePeerUuidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.cephfs.mirror)[':fs_name'][':peer_uuid']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name'][':peer_uuid']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsMirrorFsNamePeerUuidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.cephfs.mirror)[':fs_name'][':peer_uuid']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.cephfs.mirror[':fs_name'][':peer_uuid'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiCephfsMirrorFsNamePeerUuid<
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
                      (typeof client.api.cephfs.mirror)[':fs_name'][':peer_uuid']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name'][':peer_uuid']['$delete']>,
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
  const mutationDefaults = getDeleteApiCephfsMirrorFsNamePeerUuidMutationOptions<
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

export function getDeleteApiCephfsRemoveNameMutationKey() {
  return ['api', '/api/cephfs/remove/:name', 'DELETE'] as const
}

export function getDeleteApiCephfsRemoveNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.remove)[':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cephfs.remove)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsRemoveNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs.remove)[':name']['$delete']>,
    ) {
      return parseResponse(client.api.cephfs.remove[':name'].$delete(args, options))
    },
  })
}

export function useDeleteApiCephfsRemoveName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.cephfs.remove)[':name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cephfs.remove)[':name']['$delete']>,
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
  const mutationDefaults = getDeleteApiCephfsRemoveNameMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiCephfsRenameMutationKey() {
  return ['api', '/api/cephfs/rename', 'PUT'] as const
}

export function getPutApiCephfsRenameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.rename.$put>>>>
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.rename.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsRenameMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.rename.$put>) {
      return parseResponse(client.api.cephfs.rename.$put(args, options))
    },
  })
}

export function usePutApiCephfsRename<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.rename.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.rename.$put>,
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
  const mutationDefaults = getPutApiCephfsRenameMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiCephfsSnapshotScheduleMutationKey() {
  return ['api', '/api/cephfs/snapshot/schedule', 'POST'] as const
}

export function getPostApiCephfsSnapshotScheduleMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.snapshot.schedule.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.snapshot.schedule.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSnapshotScheduleMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.snapshot.schedule.$post>) {
      return parseResponse(client.api.cephfs.snapshot.schedule.$post(args, options))
    },
  })
}

export function usePostApiCephfsSnapshotSchedule<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cephfs.snapshot.schedule.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.snapshot.schedule.$post>,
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
  const mutationDefaults = getPostApiCephfsSnapshotScheduleMutationOptions<TError, TOnMutateResult>(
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

export function getApiCephfsSnapshotScheduleFsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>
  >,
) {
  return ['api', '/api/cephfs/snapshot/schedule/:fs', toValue(args)] as const
}

export function getApiCephfsSnapshotScheduleFsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsSnapshotScheduleFsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.snapshot.schedule[':fs'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsSnapshotScheduleFs<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsSnapshotScheduleFsQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsSnapshotScheduleFsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsSnapshotScheduleFsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.snapshot.schedule[':fs'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiCephfsSnapshotScheduleFsPathMutationKey() {
  return ['api', '/api/cephfs/snapshot/schedule/:fs/:path', 'PUT'] as const
}

export function getPutApiCephfsSnapshotScheduleFsPathMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsSnapshotScheduleFsPathMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']>,
    ) {
      return parseResponse(client.api.cephfs.snapshot.schedule[':fs'][':path'].$put(args, options))
    },
  })
}

export function usePutApiCephfsSnapshotScheduleFsPath<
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
                  ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']>,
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
  const mutationDefaults = getPutApiCephfsSnapshotScheduleFsPathMutationOptions<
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

export function getPostApiCephfsSnapshotScheduleFsPathActivateMutationKey() {
  return ['api', '/api/cephfs/snapshot/schedule/:fs/:path/activate', 'POST'] as const
}

export function getPostApiCephfsSnapshotScheduleFsPathActivateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['activate']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['activate']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSnapshotScheduleFsPathActivateMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['activate']['$post']
      >,
    ) {
      return parseResponse(
        client.api.cephfs.snapshot.schedule[':fs'][':path'].activate.$post(args, options),
      )
    },
  })
}

export function usePostApiCephfsSnapshotScheduleFsPathActivate<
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
                    (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['activate']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['activate']['$post']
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
  const mutationDefaults = getPostApiCephfsSnapshotScheduleFsPathActivateMutationOptions<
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

export function getPostApiCephfsSnapshotScheduleFsPathDeactivateMutationKey() {
  return ['api', '/api/cephfs/snapshot/schedule/:fs/:path/deactivate', 'POST'] as const
}

export function getPostApiCephfsSnapshotScheduleFsPathDeactivateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['deactivate']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['deactivate']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSnapshotScheduleFsPathDeactivateMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['deactivate']['$post']
      >,
    ) {
      return parseResponse(
        client.api.cephfs.snapshot.schedule[':fs'][':path'].deactivate.$post(args, options),
      )
    },
  })
}

export function usePostApiCephfsSnapshotScheduleFsPathDeactivate<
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
                    (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['deactivate']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['deactivate']['$post']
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
  const mutationDefaults = getPostApiCephfsSnapshotScheduleFsPathDeactivateMutationOptions<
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

export function getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotMutationKey() {
  return ['api', '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot', 'DELETE'] as const
}

export function getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['delete_snapshot']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['delete_snapshot']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['delete_snapshot']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.cephfs.snapshot.schedule[':fs'][':path'].delete_snapshot.$delete(args, options),
      )
    },
  })
}

export function useDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot<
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
                      (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['delete_snapshot']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['delete_snapshot']['$delete']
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
  const mutationDefaults = getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotMutationOptions<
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

export function getPostApiCephfsSubvolumeMutationKey() {
  return ['api', '/api/cephfs/subvolume', 'POST'] as const
}

export function getPostApiCephfsSubvolumeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.subvolume.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.subvolume.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSubvolumeMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.subvolume.$post>) {
      return parseResponse(client.api.cephfs.subvolume.$post(args, options))
    },
  })
}

export function usePostApiCephfsSubvolume<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.subvolume.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.subvolume.$post>,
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
  const mutationDefaults = getPostApiCephfsSubvolumeMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiCephfsSubvolumeGroupMutationKey() {
  return ['api', '/api/cephfs/subvolume/group', 'POST'] as const
}

export function getPostApiCephfsSubvolumeGroupMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.subvolume.group.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.subvolume.group.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSubvolumeGroupMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.subvolume.group.$post>) {
      return parseResponse(client.api.cephfs.subvolume.group.$post(args, options))
    },
  })
}

export function usePostApiCephfsSubvolumeGroup<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cephfs.subvolume.group.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.subvolume.group.$post>,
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
  const mutationDefaults = getPostApiCephfsSubvolumeGroupMutationOptions<TError, TOnMutateResult>(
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

export function getApiCephfsSubvolumeGroupVolNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>
  >,
) {
  return ['api', '/api/cephfs/subvolume/group/:vol_name', toValue(args)] as const
}

export function getApiCephfsSubvolumeGroupVolNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsSubvolumeGroupVolNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.subvolume.group[':vol_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsSubvolumeGroupVolName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsSubvolumeGroupVolNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeGroupVolNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsSubvolumeGroupVolNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.subvolume.group[':vol_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiCephfsSubvolumeGroupVolNameMutationKey() {
  return ['api', '/api/cephfs/subvolume/group/:vol_name', 'PUT'] as const
}

export function getPutApiCephfsSubvolumeGroupVolNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsSubvolumeGroupVolNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>,
    ) {
      return parseResponse(client.api.cephfs.subvolume.group[':vol_name'].$put(args, options))
    },
  })
}

export function usePutApiCephfsSubvolumeGroupVolName<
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
                Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>,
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
  const mutationDefaults = getPutApiCephfsSubvolumeGroupVolNameMutationOptions<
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

export function getDeleteApiCephfsSubvolumeGroupVolNameMutationKey() {
  return ['api', '/api/cephfs/subvolume/group/:vol_name', 'DELETE'] as const
}

export function getDeleteApiCephfsSubvolumeGroupVolNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsSubvolumeGroupVolNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$delete']>,
    ) {
      return parseResponse(client.api.cephfs.subvolume.group[':vol_name'].$delete(args, options))
    },
  })
}

export function useDeleteApiCephfsSubvolumeGroupVolName<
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
                    ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$delete']>,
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
  const mutationDefaults = getDeleteApiCephfsSubvolumeGroupVolNameMutationOptions<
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

export function getApiCephfsSubvolumeGroupVolNameInfoQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>
  >,
) {
  return ['api', '/api/cephfs/subvolume/group/:vol_name/info', toValue(args)] as const
}

export function getApiCephfsSubvolumeGroupVolNameInfoQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsSubvolumeGroupVolNameInfoQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.subvolume.group[':vol_name'].info.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsSubvolumeGroupVolNameInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>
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
                    (typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']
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
                    (typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiCephfsSubvolumeGroupVolNameInfoQueryKey>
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
            ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeGroupVolNameInfoQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsSubvolumeGroupVolNameInfoQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.subvolume.group[':vol_name'].info.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiCephfsSubvolumeSnapshotMutationKey() {
  return ['api', '/api/cephfs/subvolume/snapshot', 'POST'] as const
}

export function getPostApiCephfsSubvolumeSnapshotMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.subvolume.snapshot.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSubvolumeSnapshotMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cephfs.subvolume.snapshot.$post>) {
      return parseResponse(client.api.cephfs.subvolume.snapshot.$post(args, options))
    },
  })
}

export function usePostApiCephfsSubvolumeSnapshot<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.subvolume.snapshot.$post>,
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
  const mutationDefaults = getPostApiCephfsSubvolumeSnapshotMutationOptions<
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

export function getPostApiCephfsSubvolumeSnapshotCloneMutationKey() {
  return ['api', '/api/cephfs/subvolume/snapshot/clone', 'POST'] as const
}

export function getPostApiCephfsSubvolumeSnapshotCloneMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.clone.$post>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.cephfs.subvolume.snapshot.clone.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsSubvolumeSnapshotCloneMutationKey(),
    async mutationFn(
      args: InferRequestType<typeof client.api.cephfs.subvolume.snapshot.clone.$post>,
    ) {
      return parseResponse(client.api.cephfs.subvolume.snapshot.clone.$post(args, options))
    },
  })
}

export function usePostApiCephfsSubvolumeSnapshotClone<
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
                Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.clone.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.subvolume.snapshot.clone.$post>,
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
  const mutationDefaults = getPostApiCephfsSubvolumeSnapshotCloneMutationOptions<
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

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
    >
  >,
) {
  return ['api', '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name', toValue(args)] as const
}

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsSubvolumeSnapshotVolNameSubvolName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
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
                    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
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
                    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey>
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
              (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameMutationKey() {
  return ['api', '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name', 'DELETE'] as const
}

export function getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiCephfsSubvolumeSnapshotVolNameSubvolName<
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
                      (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$delete']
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
  const mutationDefaults = getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameMutationOptions<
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

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
    >
  >,
) {
  return [
    'api',
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info',
    toValue(args),
  ] as const
}

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].info.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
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
                    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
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
                    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey>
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
              (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].info.$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getApiCephfsSubvolumeVolNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>
  >,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name', toValue(args)] as const
}

export function getApiCephfsSubvolumeVolNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsSubvolumeVolNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.subvolume[':vol_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsSubvolumeVolName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsSubvolumeVolNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeVolNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsSubvolumeVolNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.subvolume[':vol_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiCephfsSubvolumeVolNameMutationKey() {
  return ['api', '/api/cephfs/subvolume/:vol_name', 'PUT'] as const
}

export function getPutApiCephfsSubvolumeVolNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsSubvolumeVolNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']>,
    ) {
      return parseResponse(client.api.cephfs.subvolume[':vol_name'].$put(args, options))
    },
  })
}

export function usePutApiCephfsSubvolumeVolName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']>,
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
  const mutationDefaults = getPutApiCephfsSubvolumeVolNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiCephfsSubvolumeVolNameMutationKey() {
  return ['api', '/api/cephfs/subvolume/:vol_name', 'DELETE'] as const
}

export function getDeleteApiCephfsSubvolumeVolNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsSubvolumeVolNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$delete']>,
    ) {
      return parseResponse(client.api.cephfs.subvolume[':vol_name'].$delete(args, options))
    },
  })
}

export function useDeleteApiCephfsSubvolumeVolName<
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
                  Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$delete']>,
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
  const mutationDefaults = getDeleteApiCephfsSubvolumeVolNameMutationOptions<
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

export function getApiCephfsSubvolumeVolNameExistsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>
  >,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name/exists', toValue(args)] as const
}

export function getApiCephfsSubvolumeVolNameExistsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsSubvolumeVolNameExistsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.subvolume[':vol_name'].exists.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsSubvolumeVolNameExists<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>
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
                  ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiCephfsSubvolumeVolNameExistsQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeVolNameExistsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsSubvolumeVolNameExistsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.subvolume[':vol_name'].exists.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiCephfsSubvolumeVolNameInfoQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>
  >,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name/info', toValue(args)] as const
}

export function getApiCephfsSubvolumeVolNameInfoQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsSubvolumeVolNameInfoQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.subvolume[':vol_name'].info.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsSubvolumeVolNameInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>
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
                  ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiCephfsSubvolumeVolNameInfoQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeVolNameInfoQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsSubvolumeVolNameInfoQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.subvolume[':vol_name'].info.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
    >
  >,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name/snapshot-visibility', toValue(args)] as const
}

export function getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs.subvolume[':vol_name']['snapshot-visibility'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsSubvolumeVolNameSnapshotVisibility<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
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
                    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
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
                    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey>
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
              (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs.subvolume[':vol_name']['snapshot-visibility'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiCephfsSubvolumeVolNameSnapshotVisibilityMutationKey() {
  return ['api', '/api/cephfs/subvolume/:vol_name/snapshot-visibility', 'PUT'] as const
}

export function getPutApiCephfsSubvolumeVolNameSnapshotVisibilityMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsSubvolumeVolNameSnapshotVisibilityMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$put']
      >,
    ) {
      return parseResponse(
        client.api.cephfs.subvolume[':vol_name']['snapshot-visibility'].$put(args, options),
      )
    },
  })
}

export function usePutApiCephfsSubvolumeVolNameSnapshotVisibility<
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
                    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$put']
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
  const mutationDefaults = getPutApiCephfsSubvolumeVolNameSnapshotVisibilityMutationOptions<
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

export function getApiCephfsFsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['$get']>>,
) {
  return ['api', '/api/cephfs/:fs_id', toValue(args)] as const
}

export function getApiCephfsFsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsFsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs[':fs_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsFsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsFsIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsFsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs[':fs_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiCephfsFsIdClientClientIdMutationKey() {
  return ['api', '/api/cephfs/:fs_id/client/:client_id', 'DELETE'] as const
}

export function getDeleteApiCephfsFsIdClientClientIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.cephfs)[':fs_id']['client'][':client_id']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['client'][':client_id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsFsIdClientClientIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.cephfs)[':fs_id']['client'][':client_id']['$delete']
      >,
    ) {
      return parseResponse(client.api.cephfs[':fs_id'].client[':client_id'].$delete(args, options))
    },
  })
}

export function useDeleteApiCephfsFsIdClientClientId<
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
                      (typeof client.api.cephfs)[':fs_id']['client'][':client_id']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cephfs)[':fs_id']['client'][':client_id']['$delete']>,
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
  const mutationDefaults = getDeleteApiCephfsFsIdClientClientIdMutationOptions<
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

export function getApiCephfsFsIdClientsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>,
) {
  return ['api', '/api/cephfs/:fs_id/clients', toValue(args)] as const
}

export function getApiCephfsFsIdClientsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsFsIdClientsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs[':fs_id'].clients.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsFsIdClients<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsFsIdClientsQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdClientsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsFsIdClientsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs[':fs_id'].clients.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiCephfsFsIdGetRootDirectoryQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>
  >,
) {
  return ['api', '/api/cephfs/:fs_id/get_root_directory', toValue(args)] as const
}

export function getApiCephfsFsIdGetRootDirectoryQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsFsIdGetRootDirectoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs[':fs_id'].get_root_directory.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsFsIdGetRootDirectory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>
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
                  ReturnType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiCephfsFsIdGetRootDirectoryQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdGetRootDirectoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsFsIdGetRootDirectoryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs[':fs_id'].get_root_directory.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiCephfsFsIdLsDirQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>,
) {
  return ['api', '/api/cephfs/:fs_id/ls_dir', toValue(args)] as const
}

export function getApiCephfsFsIdLsDirQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsFsIdLsDirQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs[':fs_id'].ls_dir.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsFsIdLsDir<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsFsIdLsDirQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdLsDirQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsFsIdLsDirQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs[':fs_id'].ls_dir.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiCephfsFsIdMdsCountersQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>
  >,
) {
  return ['api', '/api/cephfs/:fs_id/mds_counters', toValue(args)] as const
}

export function getApiCephfsFsIdMdsCountersQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsFsIdMdsCountersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs[':fs_id'].mds_counters.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsFsIdMdsCounters<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsFsIdMdsCountersQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdMdsCountersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsFsIdMdsCountersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs[':fs_id'].mds_counters.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiCephfsFsIdQuotaQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>,
) {
  return ['api', '/api/cephfs/:fs_id/quota', toValue(args)] as const
}

export function getApiCephfsFsIdQuotaQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsFsIdQuotaQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs[':fs_id'].quota.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsFsIdQuota<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsFsIdQuotaQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdQuotaQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsFsIdQuotaQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs[':fs_id'].quota.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiCephfsFsIdQuotaMutationKey() {
  return ['api', '/api/cephfs/:fs_id/quota', 'PUT'] as const
}

export function getPutApiCephfsFsIdQuotaMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsFsIdQuotaMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$put']>,
    ) {
      return parseResponse(client.api.cephfs[':fs_id'].quota.$put(args, options))
    },
  })
}

export function usePutApiCephfsFsIdQuota<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$put']>,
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
  const mutationDefaults = getPutApiCephfsFsIdQuotaMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiCephfsFsIdRenamePathMutationKey() {
  return ['api', '/api/cephfs/:fs_id/rename-path', 'PUT'] as const
}

export function getPutApiCephfsFsIdRenamePathMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['rename-path']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['rename-path']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiCephfsFsIdRenamePathMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['rename-path']['$put']>,
    ) {
      return parseResponse(client.api.cephfs[':fs_id']['rename-path'].$put(args, options))
    },
  })
}

export function usePutApiCephfsFsIdRenamePath<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['rename-path']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs)[':fs_id']['rename-path']['$put']>,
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
  const mutationDefaults = getPutApiCephfsFsIdRenamePathMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiCephfsFsIdSnapshotMutationKey() {
  return ['api', '/api/cephfs/:fs_id/snapshot', 'POST'] as const
}

export function getPostApiCephfsFsIdSnapshotMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsFsIdSnapshotMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$post']>,
    ) {
      return parseResponse(client.api.cephfs[':fs_id'].snapshot.$post(args, options))
    },
  })
}

export function usePostApiCephfsFsIdSnapshot<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$post']>,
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
  const mutationDefaults = getPostApiCephfsFsIdSnapshotMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiCephfsFsIdSnapshotMutationKey() {
  return ['api', '/api/cephfs/:fs_id/snapshot', 'DELETE'] as const
}

export function getDeleteApiCephfsFsIdSnapshotMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsFsIdSnapshotMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$delete']>,
    ) {
      return parseResponse(client.api.cephfs[':fs_id'].snapshot.$delete(args, options))
    },
  })
}

export function useDeleteApiCephfsFsIdSnapshot<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$delete']>,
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
  const mutationDefaults = getDeleteApiCephfsFsIdSnapshotMutationOptions<TError, TOnMutateResult>(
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

export function getApiCephfsFsIdStatfsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>,
) {
  return ['api', '/api/cephfs/:fs_id/statfs', toValue(args)] as const
}

export function getApiCephfsFsIdStatfsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCephfsFsIdStatfsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cephfs[':fs_id'].statfs.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCephfsFsIdStatfs<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCephfsFsIdStatfsQueryKey>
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
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdStatfsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCephfsFsIdStatfsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cephfs[':fs_id'].statfs.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiCephfsFsIdTreeMutationKey() {
  return ['api', '/api/cephfs/:fs_id/tree', 'POST'] as const
}

export function getPostApiCephfsFsIdTreeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['tree']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsFsIdTreeMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$post']>,
    ) {
      return parseResponse(client.api.cephfs[':fs_id'].tree.$post(args, options))
    },
  })
}

export function usePostApiCephfsFsIdTree<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['tree']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$post']>,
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
  const mutationDefaults = getPostApiCephfsFsIdTreeMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiCephfsFsIdTreeMutationKey() {
  return ['api', '/api/cephfs/:fs_id/tree', 'DELETE'] as const
}

export function getDeleteApiCephfsFsIdTreeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['tree']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsFsIdTreeMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$delete']>,
    ) {
      return parseResponse(client.api.cephfs[':fs_id'].tree.$delete(args, options))
    },
  })
}

export function useDeleteApiCephfsFsIdTree<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['tree']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$delete']>,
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
  const mutationDefaults = getDeleteApiCephfsFsIdTreeMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiCephfsFsIdUnlinkMutationKey() {
  return ['api', '/api/cephfs/:fs_id/unlink', 'DELETE'] as const
}

export function getDeleteApiCephfsFsIdUnlinkMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['unlink']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['unlink']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCephfsFsIdUnlinkMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['unlink']['$delete']>,
    ) {
      return parseResponse(client.api.cephfs[':fs_id'].unlink.$delete(args, options))
    },
  })
}

export function useDeleteApiCephfsFsIdUnlink<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['unlink']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cephfs)[':fs_id']['unlink']['$delete']>,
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
  const mutationDefaults = getDeleteApiCephfsFsIdUnlinkMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiCephfsFsIdWriteToFileMutationKey() {
  return ['api', '/api/cephfs/:fs_id/write_to_file', 'POST'] as const
}

export function getPostApiCephfsFsIdWriteToFileMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCephfsFsIdWriteToFileMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>,
    ) {
      return parseResponse(client.api.cephfs[':fs_id'].write_to_file.$post(args, options))
    },
  })
}

export function usePostApiCephfsFsIdWriteToFile<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>,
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
  const mutationDefaults = getPostApiCephfsFsIdWriteToFileMutationOptions<TError, TOnMutateResult>(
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

export function getApiClusterQueryKey() {
  return ['api', '/api/cluster'] as const
}

export function getApiClusterQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiClusterQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cluster.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiCluster<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>
          >,
          ReturnType<typeof getApiClusterQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiClusterQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiClusterQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cluster.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiClusterMutationKey() {
  return ['api', '/api/cluster', 'PUT'] as const
}

export function getPutApiClusterMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$put>>>>>,
    TError,
    InferRequestType<typeof client.api.cluster.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cluster.$put>) {
      return parseResponse(client.api.cluster.$put(args, options))
    },
  })
}

export function usePutApiCluster<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.api.cluster.$put>,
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
  const mutationDefaults = getPutApiClusterMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiClusterUpgradeQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.cluster.upgrade.$get>>,
) {
  return ['api', '/api/cluster/upgrade', toValue(args)] as const
}

export function getApiClusterUpgradeQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.cluster.upgrade.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiClusterUpgradeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cluster.upgrade.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiClusterUpgrade<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.cluster.upgrade.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>
            >
          >,
          ReturnType<typeof getApiClusterUpgradeQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterUpgradeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiClusterUpgradeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cluster.upgrade.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiClusterUpgradePauseMutationKey() {
  return ['api', '/api/cluster/upgrade/pause', 'PUT'] as const
}

export function getPutApiClusterUpgradePauseMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.pause.$put>>>
      >
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterUpgradePauseMutationKey(),
    async mutationFn() {
      return parseResponse(client.api.cluster.upgrade.pause.$put(undefined, options))
    },
  })
}

export function usePutApiClusterUpgradePause<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cluster.upgrade.pause.$put>>
              >
            >
          >,
          TError,
          void,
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
  const mutationDefaults = getPutApiClusterUpgradePauseMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiClusterUpgradeResumeMutationKey() {
  return ['api', '/api/cluster/upgrade/resume', 'PUT'] as const
}

export function getPutApiClusterUpgradeResumeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.resume.$put>>>
      >
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterUpgradeResumeMutationKey(),
    async mutationFn() {
      return parseResponse(client.api.cluster.upgrade.resume.$put(undefined, options))
    },
  })
}

export function usePutApiClusterUpgradeResume<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cluster.upgrade.resume.$put>>
              >
            >
          >,
          TError,
          void,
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
  const mutationDefaults = getPutApiClusterUpgradeResumeMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiClusterUpgradeStartMutationKey() {
  return ['api', '/api/cluster/upgrade/start', 'POST'] as const
}

export function getPostApiClusterUpgradeStartMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.start.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.cluster.upgrade.start.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiClusterUpgradeStartMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cluster.upgrade.start.$post>) {
      return parseResponse(client.api.cluster.upgrade.start.$post(args, options))
    },
  })
}

export function usePostApiClusterUpgradeStart<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cluster.upgrade.start.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster.upgrade.start.$post>,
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
  const mutationDefaults = getPostApiClusterUpgradeStartMutationOptions<TError, TOnMutateResult>(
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

export function getApiClusterUpgradeStatusQueryKey() {
  return ['api', '/api/cluster/upgrade/status'] as const
}

export function getApiClusterUpgradeStatusQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiClusterUpgradeStatusQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cluster.upgrade.status.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiClusterUpgradeStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>>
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
                Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>
              >
            >
          >,
          ReturnType<typeof getApiClusterUpgradeStatusQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterUpgradeStatusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiClusterUpgradeStatusQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cluster.upgrade.status.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiClusterUpgradeStopMutationKey() {
  return ['api', '/api/cluster/upgrade/stop', 'PUT'] as const
}

export function getPutApiClusterUpgradeStopMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.stop.$put>>>
      >
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterUpgradeStopMutationKey(),
    async mutationFn() {
      return parseResponse(client.api.cluster.upgrade.stop.$put(undefined, options))
    },
  })
}

export function usePutApiClusterUpgradeStop<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.stop.$put>>>
            >
          >,
          TError,
          void,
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
  const mutationDefaults = getPutApiClusterUpgradeStopMutationOptions<TError, TOnMutateResult>(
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

export function getApiClusterUserQueryKey() {
  return ['api', '/api/cluster/user'] as const
}

export function getApiClusterUserQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiClusterUserQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cluster.user.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiClusterUser<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>
            >
          >,
          ReturnType<typeof getApiClusterUserQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterUserQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiClusterUserQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cluster.user.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiClusterUserMutationKey() {
  return ['api', '/api/cluster/user', 'PUT'] as const
}

export function getPutApiClusterUserMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$put>>>>
    >,
    TError,
    InferRequestType<typeof client.api.cluster.user.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterUserMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cluster.user.$put>) {
      return parseResponse(client.api.cluster.user.$put(args, options))
    },
  })
}

export function usePutApiClusterUser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster.user.$put>,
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
  const mutationDefaults = getPutApiClusterUserMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiClusterUserMutationKey() {
  return ['api', '/api/cluster/user', 'POST'] as const
}

export function getPostApiClusterUserMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.cluster.user.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiClusterUserMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cluster.user.$post>) {
      return parseResponse(client.api.cluster.user.$post(args, options))
    },
  })
}

export function usePostApiClusterUser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster.user.$post>,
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
  const mutationDefaults = getPostApiClusterUserMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiClusterUserExportMutationKey() {
  return ['api', '/api/cluster/user/export', 'POST'] as const
}

export function getPostApiClusterUserExportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.export.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.cluster.user.export.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiClusterUserExportMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cluster.user.export.$post>) {
      return parseResponse(client.api.cluster.user.export.$post(args, options))
    },
  })
}

export function usePostApiClusterUserExport<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.export.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster.user.export.$post>,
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
  const mutationDefaults = getPostApiClusterUserExportMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiClusterUserUserEntitiesMutationKey() {
  return ['api', '/api/cluster/user/:user_entities', 'DELETE'] as const
}

export function getDeleteApiClusterUserUserEntitiesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cluster.user)[':user_entities']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cluster.user)[':user_entities']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiClusterUserUserEntitiesMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.cluster.user)[':user_entities']['$delete']>,
    ) {
      return parseResponse(client.api.cluster.user[':user_entities'].$delete(args, options))
    },
  })
}

export function useDeleteApiClusterUserUserEntities<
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
                  Awaited<ReturnType<(typeof client.api.cluster.user)[':user_entities']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cluster.user)[':user_entities']['$delete']>,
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
  const mutationDefaults = getDeleteApiClusterUserUserEntitiesMutationOptions<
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

export function getApiClusterConfQueryKey() {
  return ['api', '/api/cluster_conf'] as const
}

export function getApiClusterConfQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiClusterConfQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cluster_conf.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiClusterConf<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>
            >
          >,
          ReturnType<typeof getApiClusterConfQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterConfQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiClusterConfQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cluster_conf.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiClusterConfMutationKey() {
  return ['api', '/api/cluster_conf', 'PUT'] as const
}

export function getPutApiClusterConfMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$put>>>>
    >,
    TError,
    InferRequestType<typeof client.api.cluster_conf.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiClusterConfMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cluster_conf.$put>) {
      return parseResponse(client.api.cluster_conf.$put(args, options))
    },
  })
}

export function usePutApiClusterConf<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster_conf.$put>,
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
  const mutationDefaults = getPutApiClusterConfMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiClusterConfMutationKey() {
  return ['api', '/api/cluster_conf', 'POST'] as const
}

export function getPostApiClusterConfMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.cluster_conf.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiClusterConfMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.cluster_conf.$post>) {
      return parseResponse(client.api.cluster_conf.$post(args, options))
    },
  })
}

export function usePostApiClusterConf<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster_conf.$post>,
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
  const mutationDefaults = getPostApiClusterConfMutationOptions<TError, TOnMutateResult>(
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

export function getApiClusterConfFilterQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.cluster_conf.filter.$get>>,
) {
  return ['api', '/api/cluster_conf/filter', toValue(args)] as const
}

export function getApiClusterConfFilterQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.cluster_conf.filter.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiClusterConfFilterQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cluster_conf.filter.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiClusterConfFilter<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.cluster_conf.filter.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
            >
          >,
          ReturnType<typeof getApiClusterConfFilterQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterConfFilterQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiClusterConfFilterQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cluster_conf.filter.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiClusterConfNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cluster_conf)[':name']['$get']>>,
) {
  return ['api', '/api/cluster_conf/:name', toValue(args)] as const
}

export function getApiClusterConfNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cluster_conf)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiClusterConfNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.cluster_conf[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiClusterConfName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.cluster_conf)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiClusterConfNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterConfNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiClusterConfNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.cluster_conf[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiClusterConfNameMutationKey() {
  return ['api', '/api/cluster_conf/:name', 'DELETE'] as const
}

export function getDeleteApiClusterConfNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.cluster_conf)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiClusterConfNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.cluster_conf)[':name']['$delete']>) {
      return parseResponse(client.api.cluster_conf[':name'].$delete(args, options))
    },
  })
}

export function useDeleteApiClusterConfName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.cluster_conf)[':name']['$delete']>,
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
  const mutationDefaults = getDeleteApiClusterConfNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiCrushRuleQueryKey() {
  return ['api', '/api/crush_rule'] as const
}

export function getApiCrushRuleQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiCrushRuleQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.crush_rule.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiCrushRule<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
          >,
          ReturnType<typeof getApiCrushRuleQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiCrushRuleQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiCrushRuleQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.crush_rule.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiCrushRuleMutationKey() {
  return ['api', '/api/crush_rule', 'POST'] as const
}

export function getPostApiCrushRuleMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.crush_rule.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiCrushRuleMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.crush_rule.$post>) {
      return parseResponse(client.api.crush_rule.$post(args, options))
    },
  })
}

export function usePostApiCrushRule<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.crush_rule.$post>,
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
  const mutationDefaults = getPostApiCrushRuleMutationOptions<TError, TOnMutateResult>(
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

export function getApiCrushRuleNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.crush_rule)[':name']['$get']>>,
) {
  return ['api', '/api/crush_rule/:name', toValue(args)] as const
}

export function getApiCrushRuleNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.crush_rule)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiCrushRuleNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.crush_rule[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiCrushRuleName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.crush_rule)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiCrushRuleNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCrushRuleNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCrushRuleNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.crush_rule[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiCrushRuleNameMutationKey() {
  return ['api', '/api/crush_rule/:name', 'DELETE'] as const
}

export function getDeleteApiCrushRuleNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.crush_rule)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCrushRuleNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.crush_rule)[':name']['$delete']>) {
      return parseResponse(client.api.crush_rule[':name'].$delete(args, options))
    },
  })
}

export function useDeleteApiCrushRuleName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.crush_rule)[':name']['$delete']>,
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
  const mutationDefaults = getDeleteApiCrushRuleNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiDaemonQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.daemon.$get>>,
) {
  return ['api', '/api/daemon', toValue(args)] as const
}

export function getApiDaemonQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.daemon.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiDaemonQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.daemon.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiDaemon<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.daemon.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>
          >,
          ReturnType<typeof getApiDaemonQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiDaemonQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDaemonQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.daemon.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiDaemonDaemonNameMutationKey() {
  return ['api', '/api/daemon/:daemon_name', 'PUT'] as const
}

export function getPutApiDaemonDaemonNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.daemon)[':daemon_name']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.daemon)[':daemon_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiDaemonDaemonNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.daemon)[':daemon_name']['$put']>) {
      return parseResponse(client.api.daemon[':daemon_name'].$put(args, options))
    },
  })
}

export function usePutApiDaemonDaemonName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.daemon)[':daemon_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.daemon)[':daemon_name']['$put']>,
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
  const mutationDefaults = getPutApiDaemonDaemonNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiErasureCodeProfileQueryKey() {
  return ['api', '/api/erasure_code_profile'] as const
}

export function getApiErasureCodeProfileQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiErasureCodeProfileQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.erasure_code_profile.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiErasureCodeProfile<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
            >
          >,
          ReturnType<typeof getApiErasureCodeProfileQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiErasureCodeProfileQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiErasureCodeProfileQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.erasure_code_profile.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiErasureCodeProfileMutationKey() {
  return ['api', '/api/erasure_code_profile', 'POST'] as const
}

export function getPostApiErasureCodeProfileMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.erasure_code_profile.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiErasureCodeProfileMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.erasure_code_profile.$post>) {
      return parseResponse(client.api.erasure_code_profile.$post(args, options))
    },
  })
}

export function usePostApiErasureCodeProfile<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.erasure_code_profile.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.erasure_code_profile.$post>,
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
  const mutationDefaults = getPostApiErasureCodeProfileMutationOptions<TError, TOnMutateResult>(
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

export function getApiErasureCodeProfileNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$get']>
  >,
) {
  return ['api', '/api/erasure_code_profile/:name', toValue(args)] as const
}

export function getApiErasureCodeProfileNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiErasureCodeProfileNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.erasure_code_profile[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiErasureCodeProfileName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiErasureCodeProfileNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiErasureCodeProfileNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiErasureCodeProfileNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.erasure_code_profile[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiErasureCodeProfileNameMutationKey() {
  return ['api', '/api/erasure_code_profile/:name', 'DELETE'] as const
}

export function getDeleteApiErasureCodeProfileNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiErasureCodeProfileNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$delete']>,
    ) {
      return parseResponse(client.api.erasure_code_profile[':name'].$delete(args, options))
    },
  })
}

export function useDeleteApiErasureCodeProfileName<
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
                  Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$delete']>,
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
  const mutationDefaults = getDeleteApiErasureCodeProfileNameMutationOptions<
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

export function getApiFeatureTogglesQueryKey() {
  return ['api', '/api/feature_toggles'] as const
}

export function getApiFeatureTogglesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiFeatureTogglesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.feature_toggles.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiFeatureToggles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>
            >
          >,
          ReturnType<typeof getApiFeatureTogglesQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiFeatureTogglesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiFeatureTogglesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.feature_toggles.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiFeedbackQueryKey() {
  return ['api', '/api/feedback'] as const
}

export function getApiFeedbackQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiFeedbackQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.feedback.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiFeedback<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>
          >,
          ReturnType<typeof getApiFeedbackQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiFeedbackQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiFeedbackQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.feedback.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiFeedbackMutationKey() {
  return ['api', '/api/feedback', 'POST'] as const
}

export function getPostApiFeedbackMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.feedback.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiFeedbackMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.feedback.$post>) {
      return parseResponse(client.api.feedback.$post(args, options))
    },
  })
}

export function usePostApiFeedback<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.feedback.$post>,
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
  const mutationDefaults = getPostApiFeedbackMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFeedbackApiKeyQueryKey() {
  return ['api', '/api/feedback/api_key'] as const
}

export function getApiFeedbackApiKeyQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiFeedbackApiKeyQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.feedback.api_key.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiFeedbackApiKey<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>
            >
          >,
          ReturnType<typeof getApiFeedbackApiKeyQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiFeedbackApiKeyQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiFeedbackApiKeyQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.feedback.api_key.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiFeedbackApiKeyMutationKey() {
  return ['api', '/api/feedback/api_key', 'POST'] as const
}

export function getPostApiFeedbackApiKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.feedback.api_key.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiFeedbackApiKeyMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.feedback.api_key.$post>) {
      return parseResponse(client.api.feedback.api_key.$post(args, options))
    },
  })
}

export function usePostApiFeedbackApiKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.feedback.api_key.$post>,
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
  const mutationDefaults = getPostApiFeedbackApiKeyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiFeedbackApiKeyMutationKey() {
  return ['api', '/api/feedback/api_key', 'DELETE'] as const
}

export function getDeleteApiFeedbackApiKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$delete>>>
        >
      >
    | undefined,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiFeedbackApiKeyMutationKey(),
    async mutationFn() {
      return parseResponse(client.api.feedback.api_key.$delete(undefined, options))
    },
  })
}

export function useDeleteApiFeedbackApiKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<typeof client.api.feedback.api_key.$delete>>
                >
              >
            >
          | undefined,
          TError,
          void,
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
  const mutationDefaults = getDeleteApiFeedbackApiKeyMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiGrafanaDashboardsMutationKey() {
  return ['api', '/api/grafana/dashboards', 'POST'] as const
}

export function getPostApiGrafanaDashboardsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.dashboards.$post>>>
      >
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPostApiGrafanaDashboardsMutationKey(),
    async mutationFn() {
      return parseResponse(client.api.grafana.dashboards.$post(undefined, options))
    },
  })
}

export function usePostApiGrafanaDashboards<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.dashboards.$post>>>
            >
          >,
          TError,
          void,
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
  const mutationDefaults = getPostApiGrafanaDashboardsMutationOptions<TError, TOnMutateResult>(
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

export function getApiGrafanaUrlQueryKey() {
  return ['api', '/api/grafana/url'] as const
}

export function getApiGrafanaUrlQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiGrafanaUrlQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.grafana.url.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiGrafanaUrl<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>
            >
          >,
          ReturnType<typeof getApiGrafanaUrlQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiGrafanaUrlQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiGrafanaUrlQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.grafana.url.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiGrafanaValidationParamsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.grafana.validation)[':params']['$get']>
  >,
) {
  return ['api', '/api/grafana/validation/:params', toValue(args)] as const
}

export function getApiGrafanaValidationParamsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.grafana.validation)[':params']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiGrafanaValidationParamsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.grafana.validation[':params'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiGrafanaValidationParams<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.grafana.validation)[':params']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.grafana.validation)[':params']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.grafana.validation)[':params']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.grafana.validation)[':params']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiGrafanaValidationParamsQueryKey>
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
          Awaited<ReturnType<(typeof client.api.grafana.validation)[':params']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiGrafanaValidationParamsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGrafanaValidationParamsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.grafana.validation[':params'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHardwareCompressionQueryKey() {
  return ['api', '/api/hardware/compression'] as const
}

export function getApiHardwareCompressionQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiHardwareCompressionQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.hardware.compression.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHardwareCompression<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
            >
          >,
          ReturnType<typeof getApiHardwareCompressionQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHardwareCompressionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiHardwareCompressionQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.hardware.compression.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHardwareHostsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.hardware.hosts.$get>>,
) {
  return ['api', '/api/hardware/hosts', toValue(args)] as const
}

export function getApiHardwareHostsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.hardware.hosts.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHardwareHostsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.hardware.hosts.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHardwareHosts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.hardware.hosts.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>
            >
          >,
          ReturnType<typeof getApiHardwareHostsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiHardwareHostsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHardwareHostsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.hardware.hosts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHardwareHostsHostnameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>,
) {
  return ['api', '/api/hardware/hosts/:hostname', toValue(args)] as const
}

export function getApiHardwareHostsHostnameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHardwareHostsHostnameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.hardware.hosts[':hostname'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHardwareHostsHostname<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiHardwareHostsHostnameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHardwareHostsHostnameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHardwareHostsHostnameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.hardware.hosts[':hostname'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHardwareSummaryQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.hardware.summary.$get>>,
) {
  return ['api', '/api/hardware/summary', toValue(args)] as const
}

export function getApiHardwareSummaryQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.hardware.summary.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHardwareSummaryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.hardware.summary.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHardwareSummary<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.hardware.summary.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>
            >
          >,
          ReturnType<typeof getApiHardwareSummaryQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiHardwareSummaryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHardwareSummaryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.hardware.summary.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHealthFullQueryKey() {
  return ['api', '/api/health/full'] as const
}

export function getApiHealthFullQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiHealthFullQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.health.full.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiHealthFull<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>
            >
          >,
          ReturnType<typeof getApiHealthFullQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthFullQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiHealthFullQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.health.full.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHealthGetClusterCapacityQueryKey() {
  return ['api', '/api/health/get_cluster_capacity'] as const
}

export function getApiHealthGetClusterCapacityQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiHealthGetClusterCapacityQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.health.get_cluster_capacity.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHealthGetClusterCapacity<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>>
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
                Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>
              >
            >
          >,
          ReturnType<typeof getApiHealthGetClusterCapacityQueryKey>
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
          Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthGetClusterCapacityQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiHealthGetClusterCapacityQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.health.get_cluster_capacity.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHealthGetClusterFsidQueryKey() {
  return ['api', '/api/health/get_cluster_fsid'] as const
}

export function getApiHealthGetClusterFsidQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiHealthGetClusterFsidQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.health.get_cluster_fsid.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHealthGetClusterFsid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>>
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
                Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>
              >
            >
          >,
          ReturnType<typeof getApiHealthGetClusterFsidQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthGetClusterFsidQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiHealthGetClusterFsidQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.health.get_cluster_fsid.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHealthGetTelemetryStatusQueryKey() {
  return ['api', '/api/health/get_telemetry_status'] as const
}

export function getApiHealthGetTelemetryStatusQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiHealthGetTelemetryStatusQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.health.get_telemetry_status.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHealthGetTelemetryStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>>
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
                Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>
              >
            >
          >,
          ReturnType<typeof getApiHealthGetTelemetryStatusQueryKey>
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
          Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthGetTelemetryStatusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiHealthGetTelemetryStatusQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.health.get_telemetry_status.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHealthMinimalQueryKey() {
  return ['api', '/api/health/minimal'] as const
}

export function getApiHealthMinimalQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiHealthMinimalQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.health.minimal.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHealthMinimal<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>
            >
          >,
          ReturnType<typeof getApiHealthMinimalQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthMinimalQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiHealthMinimalQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.health.minimal.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHealthSnapshotQueryKey() {
  return ['api', '/api/health/snapshot'] as const
}

export function getApiHealthSnapshotQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiHealthSnapshotQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.health.snapshot.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHealthSnapshot<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>
            >
          >,
          ReturnType<typeof getApiHealthSnapshotQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthSnapshotQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiHealthSnapshotQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.health.snapshot.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHostQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.host.$get>>,
) {
  return ['api', '/api/host', toValue(args)] as const
}

export function getApiHostQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.host.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHostQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.host.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiHost<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.host.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>
          >,
          ReturnType<typeof getApiHostQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiHostQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHostQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.host.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiHostMutationKey() {
  return ['api', '/api/host', 'POST'] as const
}

export function getPostApiHostMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.host.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiHostMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.host.$post>) {
      return parseResponse(client.api.host.$post(args, options))
    },
  })
}

export function usePostApiHost<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.host.$post>,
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
  const mutationDefaults = getPostApiHostMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiHostHostnameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.host)[':hostname']['$get']>>,
) {
  return ['api', '/api/host/:hostname', toValue(args)] as const
}

export function getApiHostHostnameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.host)[':hostname']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHostHostnameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.host[':hostname'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHostHostname<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.host)[':hostname']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiHostHostnameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHostHostnameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.host[':hostname'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiHostHostnameMutationKey() {
  return ['api', '/api/host/:hostname', 'PUT'] as const
}

export function getPutApiHostHostnameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.host)[':hostname']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiHostHostnameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.host)[':hostname']['$put']>) {
      return parseResponse(client.api.host[':hostname'].$put(args, options))
    },
  })
}

export function usePutApiHostHostname<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.host)[':hostname']['$put']>,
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
  const mutationDefaults = getPutApiHostHostnameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiHostHostnameMutationKey() {
  return ['api', '/api/host/:hostname', 'DELETE'] as const
}

export function getDeleteApiHostHostnameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.host)[':hostname']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiHostHostnameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.host)[':hostname']['$delete']>) {
      return parseResponse(client.api.host[':hostname'].$delete(args, options))
    },
  })
}

export function useDeleteApiHostHostname<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.host)[':hostname']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.host)[':hostname']['$delete']>,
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
  const mutationDefaults = getDeleteApiHostHostnameMutationOptions<TError, TOnMutateResult>(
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

export function getApiHostHostnameDaemonsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.host)[':hostname']['daemons']['$get']>
  >,
) {
  return ['api', '/api/host/:hostname/daemons', toValue(args)] as const
}

export function getApiHostHostnameDaemonsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.host)[':hostname']['daemons']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHostHostnameDaemonsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.host[':hostname'].daemons.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHostHostnameDaemons<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['daemons']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.host)[':hostname']['daemons']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['daemons']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['daemons']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiHostHostnameDaemonsQueryKey>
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
          Awaited<ReturnType<(typeof client.api.host)[':hostname']['daemons']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameDaemonsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHostHostnameDaemonsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.host[':hostname'].daemons.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHostHostnameDevicesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.host)[':hostname']['devices']['$get']>
  >,
) {
  return ['api', '/api/host/:hostname/devices', toValue(args)] as const
}

export function getApiHostHostnameDevicesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.host)[':hostname']['devices']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHostHostnameDevicesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.host[':hostname'].devices.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHostHostnameDevices<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['devices']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.host)[':hostname']['devices']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['devices']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['devices']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiHostHostnameDevicesQueryKey>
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
          Awaited<ReturnType<(typeof client.api.host)[':hostname']['devices']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameDevicesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHostHostnameDevicesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.host[':hostname'].devices.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiHostHostnameIdentifyDeviceMutationKey() {
  return ['api', '/api/host/:hostname/identify_device', 'POST'] as const
}

export function getPostApiHostHostnameIdentifyDeviceMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.host)[':hostname']['identify_device']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.host)[':hostname']['identify_device']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiHostHostnameIdentifyDeviceMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.host)[':hostname']['identify_device']['$post']>,
    ) {
      return parseResponse(client.api.host[':hostname'].identify_device.$post(args, options))
    },
  })
}

export function usePostApiHostHostnameIdentifyDevice<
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
                  ReturnType<(typeof client.api.host)[':hostname']['identify_device']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.host)[':hostname']['identify_device']['$post']>,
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
  const mutationDefaults = getPostApiHostHostnameIdentifyDeviceMutationOptions<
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

export function getApiHostHostnameInventoryQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.host)[':hostname']['inventory']['$get']>
  >,
) {
  return ['api', '/api/host/:hostname/inventory', toValue(args)] as const
}

export function getApiHostHostnameInventoryQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.host)[':hostname']['inventory']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHostHostnameInventoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.host[':hostname'].inventory.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHostHostnameInventory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['inventory']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.host)[':hostname']['inventory']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['inventory']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['inventory']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiHostHostnameInventoryQueryKey>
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
          Awaited<ReturnType<(typeof client.api.host)[':hostname']['inventory']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameInventoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHostHostnameInventoryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.host[':hostname'].inventory.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiHostHostnameSmartQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.host)[':hostname']['smart']['$get']>>,
) {
  return ['api', '/api/host/:hostname/smart', toValue(args)] as const
}

export function getApiHostHostnameSmartQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.host)[':hostname']['smart']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiHostHostnameSmartQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.host[':hostname'].smart.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiHostHostnameSmart<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['smart']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.host)[':hostname']['smart']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['smart']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['smart']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiHostHostnameSmartQueryKey>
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
          Awaited<ReturnType<(typeof client.api.host)[':hostname']['smart']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameSmartQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHostHostnameSmartQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.host[':hostname'].smart.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiIscsiDiscoveryauthQueryKey() {
  return ['api', '/api/iscsi/discoveryauth'] as const
}

export function getApiIscsiDiscoveryauthQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiIscsiDiscoveryauthQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.iscsi.discoveryauth.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiIscsiDiscoveryauth<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
            >
          >,
          ReturnType<typeof getApiIscsiDiscoveryauthQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiIscsiDiscoveryauthQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiIscsiDiscoveryauthQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.iscsi.discoveryauth.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiIscsiDiscoveryauthMutationKey() {
  return ['api', '/api/iscsi/discoveryauth', 'PUT'] as const
}

export function getPutApiIscsiDiscoveryauthMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.iscsi.discoveryauth.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiIscsiDiscoveryauthMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.iscsi.discoveryauth.$put>) {
      return parseResponse(client.api.iscsi.discoveryauth.$put(args, options))
    },
  })
}

export function usePutApiIscsiDiscoveryauth<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.iscsi.discoveryauth.$put>,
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
  const mutationDefaults = getPutApiIscsiDiscoveryauthMutationOptions<TError, TOnMutateResult>(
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

export function getApiIscsiTargetQueryKey() {
  return ['api', '/api/iscsi/target'] as const
}

export function getApiIscsiTargetQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiIscsiTargetQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.iscsi.target.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiIscsiTarget<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>
            >
          >,
          ReturnType<typeof getApiIscsiTargetQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiIscsiTargetQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiIscsiTargetQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.iscsi.target.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiIscsiTargetMutationKey() {
  return ['api', '/api/iscsi/target', 'POST'] as const
}

export function getPostApiIscsiTargetMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.iscsi.target.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiIscsiTargetMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.iscsi.target.$post>) {
      return parseResponse(client.api.iscsi.target.$post(args, options))
    },
  })
}

export function usePostApiIscsiTarget<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.iscsi.target.$post>,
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
  const mutationDefaults = getPostApiIscsiTargetMutationOptions<TError, TOnMutateResult>(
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

export function getApiIscsiTargetTargetIqnQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>,
) {
  return ['api', '/api/iscsi/target/:target_iqn', toValue(args)] as const
}

export function getApiIscsiTargetTargetIqnQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiIscsiTargetTargetIqnQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.iscsi.target[':target_iqn'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiIscsiTargetTargetIqn<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiIscsiTargetTargetIqnQueryKey>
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
          Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiIscsiTargetTargetIqnQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiIscsiTargetTargetIqnQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.iscsi.target[':target_iqn'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiIscsiTargetTargetIqnMutationKey() {
  return ['api', '/api/iscsi/target/:target_iqn', 'PUT'] as const
}

export function getPutApiIscsiTargetTargetIqnMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiIscsiTargetTargetIqnMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$put']>,
    ) {
      return parseResponse(client.api.iscsi.target[':target_iqn'].$put(args, options))
    },
  })
}

export function usePutApiIscsiTargetTargetIqn<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$put']>,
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
  const mutationDefaults = getPutApiIscsiTargetTargetIqnMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiIscsiTargetTargetIqnMutationKey() {
  return ['api', '/api/iscsi/target/:target_iqn', 'DELETE'] as const
}

export function getDeleteApiIscsiTargetTargetIqnMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiIscsiTargetTargetIqnMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$delete']>,
    ) {
      return parseResponse(client.api.iscsi.target[':target_iqn'].$delete(args, options))
    },
  })
}

export function useDeleteApiIscsiTargetTargetIqn<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$delete']>,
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
  const mutationDefaults = getDeleteApiIscsiTargetTargetIqnMutationOptions<TError, TOnMutateResult>(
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

export function getApiLogsAllQueryKey() {
  return ['api', '/api/logs/all'] as const
}

export function getApiLogsAllQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiLogsAllQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.logs.all.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiLogsAll<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>
          >,
          ReturnType<typeof getApiLogsAllQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiLogsAllQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiLogsAllQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.logs.all.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiLokiLabelNameValuesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.loki.label)[':name']['values']['$get']>
  >,
) {
  return ['api', '/api/loki/label/:name/values', toValue(args)] as const
}

export function getApiLokiLabelNameValuesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.loki.label)[':name']['values']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiLokiLabelNameValuesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.loki.label[':name'].values.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiLokiLabelNameValues<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.loki.label)[':name']['values']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.loki.label)[':name']['values']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.loki.label)[':name']['values']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.loki.label)[':name']['values']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiLokiLabelNameValuesQueryKey>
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
          Awaited<ReturnType<(typeof client.api.loki.label)[':name']['values']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiLokiLabelNameValuesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLokiLabelNameValuesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.loki.label[':name'].values.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiLokiLabelsQueryKey() {
  return ['api', '/api/loki/labels'] as const
}

export function getApiLokiLabelsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiLokiLabelsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.loki.labels.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiLokiLabels<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>
            >
          >,
          ReturnType<typeof getApiLokiLabelsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiLokiLabelsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiLokiLabelsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.loki.labels.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiLokiQueryQueryKey() {
  return ['api', '/api/loki/query'] as const
}

export function getApiLokiQueryQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiLokiQueryQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.loki.query.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiLokiQuery<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
          >,
          ReturnType<typeof getApiLokiQueryQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiLokiQueryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiLokiQueryQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.loki.query.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiLokiQueryRangeQueryKey() {
  return ['api', '/api/loki/query_range'] as const
}

export function getApiLokiQueryRangeQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiLokiQueryRangeQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.loki.query_range.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiLokiQueryRange<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>
            >
          >,
          ReturnType<typeof getApiLokiQueryRangeQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiLokiQueryRangeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiLokiQueryRangeQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.loki.query_range.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiMgrModuleQueryKey() {
  return ['api', '/api/mgr/module'] as const
}

export function getApiMgrModuleQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiMgrModuleQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.mgr.module.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiMgrModule<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
          >,
          ReturnType<typeof getApiMgrModuleQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiMgrModuleQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiMgrModuleQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.mgr.module.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiMgrModuleModuleNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.mgr.module)[':module_name']['$get']>>,
) {
  return ['api', '/api/mgr/module/:module_name', toValue(args)] as const
}

export function getApiMgrModuleModuleNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.mgr.module)[':module_name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiMgrModuleModuleNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.mgr.module[':module_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiMgrModuleModuleName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.mgr.module)[':module_name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiMgrModuleModuleNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiMgrModuleModuleNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMgrModuleModuleNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.mgr.module[':module_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiMgrModuleModuleNameMutationKey() {
  return ['api', '/api/mgr/module/:module_name', 'PUT'] as const
}

export function getPutApiMgrModuleModuleNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.mgr.module)[':module_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiMgrModuleModuleNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['$put']>,
    ) {
      return parseResponse(client.api.mgr.module[':module_name'].$put(args, options))
    },
  })
}

export function usePutApiMgrModuleModuleName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.mgr.module)[':module_name']['$put']>,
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
  const mutationDefaults = getPutApiMgrModuleModuleNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiMgrModuleModuleNameDisableMutationKey() {
  return ['api', '/api/mgr/module/:module_name/disable', 'POST'] as const
}

export function getPostApiMgrModuleModuleNameDisableMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiMgrModuleModuleNameDisableMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>,
    ) {
      return parseResponse(client.api.mgr.module[':module_name'].disable.$post(args, options))
    },
  })
}

export function usePostApiMgrModuleModuleNameDisable<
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
                  ReturnType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>,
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
  const mutationDefaults = getPostApiMgrModuleModuleNameDisableMutationOptions<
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

export function getPostApiMgrModuleModuleNameEnableMutationKey() {
  return ['api', '/api/mgr/module/:module_name/enable', 'POST'] as const
}

export function getPostApiMgrModuleModuleNameEnableMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiMgrModuleModuleNameEnableMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>,
    ) {
      return parseResponse(client.api.mgr.module[':module_name'].enable.$post(args, options))
    },
  })
}

export function usePostApiMgrModuleModuleNameEnable<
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
                  ReturnType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>,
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
  const mutationDefaults = getPostApiMgrModuleModuleNameEnableMutationOptions<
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

export function getApiMgrModuleModuleNameOptionsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>
  >,
) {
  return ['api', '/api/mgr/module/:module_name/options', toValue(args)] as const
}

export function getApiMgrModuleModuleNameOptionsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiMgrModuleModuleNameOptionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.mgr.module[':module_name'].options.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiMgrModuleModuleNameOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>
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
                  ReturnType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiMgrModuleModuleNameOptionsQueryKey>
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
          Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiMgrModuleModuleNameOptionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMgrModuleModuleNameOptionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.mgr.module[':module_name'].options.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiMonitorQueryKey() {
  return ['api', '/api/monitor'] as const
}

export function getApiMonitorQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiMonitorQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.monitor.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiMonitor<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>
          >,
          ReturnType<typeof getApiMonitorQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiMonitorQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiMonitorQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.monitor.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiMotdMutationKey() {
  return ['api', '/api/motd', 'POST'] as const
}

export function getPostApiMotdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.motd.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.motd.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiMotdMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.motd.$post>) {
      return parseResponse(client.api.motd.$post(args, options))
    },
  })
}

export function usePostApiMotd<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.motd.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.motd.$post>,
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
  const mutationDefaults = getPostApiMotdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiMotdClearMutationKey() {
  return ['api', '/api/motd/clear', 'DELETE'] as const
}

export function getDeleteApiMotdClearMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.motd.clear.$delete>>>>
      >
    | undefined,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMotdClearMutationKey(),
    async mutationFn() {
      return parseResponse(client.api.motd.clear.$delete(undefined, options))
    },
  })
}

export function useDeleteApiMotdClear<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<Awaited<ReturnType<typeof client.api.motd.clear.$delete>>>
              >
            >
          | undefined,
          TError,
          void,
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
  const mutationDefaults = getDeleteApiMotdClearMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiMultiClusterAuthMutationKey() {
  return ['api', '/api/multi-cluster/auth', 'POST'] as const
}

export function getPostApiMultiClusterAuthMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['auth']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api)['multi-cluster']['auth']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiMultiClusterAuthMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api)['multi-cluster']['auth']['$post']>,
    ) {
      return parseResponse(client.api['multi-cluster'].auth.$post(args, options))
    },
  })
}

export function usePostApiMultiClusterAuth<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['multi-cluster']['auth']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api)['multi-cluster']['auth']['$post']>,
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
  const mutationDefaults = getPostApiMultiClusterAuthMutationOptions<TError, TOnMutateResult>(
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

export function getApiMultiClusterCheckTokenStatusQueryKey() {
  return ['api', '/api/multi-cluster/check_token_status'] as const
}

export function getApiMultiClusterCheckTokenStatusQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiMultiClusterCheckTokenStatusQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api['multi-cluster'].check_token_status.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiMultiClusterCheckTokenStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>>
      >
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
                Awaited<
                  ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>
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
                  ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiMultiClusterCheckTokenStatusQueryKey>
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
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiMultiClusterCheckTokenStatusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiMultiClusterCheckTokenStatusQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api['multi-cluster'].check_token_status.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserMutationKey() {
  return ['api', '/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user', 'DELETE'] as const
}

export function getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api)['multi-cluster']['delete_cluster'][':cluster_name'][':cluster_user']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api)['multi-cluster']['delete_cluster'][':cluster_name'][':cluster_user']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api)['multi-cluster']['delete_cluster'][':cluster_name'][':cluster_user']['$delete']
      >,
    ) {
      return parseResponse(
        client.api['multi-cluster'].delete_cluster[':cluster_name'][':cluster_user'].$delete(
          args,
          options,
        ),
      )
    },
  })
}

export function useDeleteApiMultiClusterDeleteClusterClusterNameClusterUser<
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
                      (typeof client.api)['multi-cluster']['delete_cluster'][':cluster_name'][':cluster_user']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api)['multi-cluster']['delete_cluster'][':cluster_name'][':cluster_user']['$delete']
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
    getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserMutationOptions<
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

export function getPutApiMultiClusterEditClusterMutationKey() {
  return ['api', '/api/multi-cluster/edit_cluster', 'PUT'] as const
}

export function getPutApiMultiClusterEditClusterMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiMultiClusterEditClusterMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']>,
    ) {
      return parseResponse(client.api['multi-cluster'].edit_cluster.$put(args, options))
    },
  })
}

export function usePutApiMultiClusterEditCluster<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']>,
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
  const mutationDefaults = getPutApiMultiClusterEditClusterMutationOptions<TError, TOnMutateResult>(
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

export function getApiMultiClusterGetConfigQueryKey() {
  return ['api', '/api/multi-cluster/get_config'] as const
}

export function getApiMultiClusterGetConfigQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiMultiClusterGetConfigQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api['multi-cluster'].get_config.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiMultiClusterGetConfig<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
      >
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
                Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiMultiClusterGetConfigQueryKey>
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
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiMultiClusterGetConfigQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiMultiClusterGetConfigQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api['multi-cluster'].get_config.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiMultiClusterGetPrometheusApiUrlQueryKey() {
  return ['api', '/api/multi-cluster/get_prometheus_api_url'] as const
}

export function getApiMultiClusterGetPrometheusApiUrlQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiMultiClusterGetPrometheusApiUrlQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api['multi-cluster'].get_prometheus_api_url.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiMultiClusterGetPrometheusApiUrl<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>>
      >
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
                Awaited<
                  ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>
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
                  ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiMultiClusterGetPrometheusApiUrlQueryKey>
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
            ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiMultiClusterGetPrometheusApiUrlQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiMultiClusterGetPrometheusApiUrlQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api['multi-cluster'].get_prometheus_api_url.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiMultiClusterReconnectClusterMutationKey() {
  return ['api', '/api/multi-cluster/reconnect_cluster', 'PUT'] as const
}

export function getPutApiMultiClusterReconnectClusterMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiMultiClusterReconnectClusterMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>,
    ) {
      return parseResponse(client.api['multi-cluster'].reconnect_cluster.$put(args, options))
    },
  })
}

export function usePutApiMultiClusterReconnectCluster<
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
                  ReturnType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>,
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
  const mutationDefaults = getPutApiMultiClusterReconnectClusterMutationOptions<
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

export function getApiMultiClusterSecurityConfigQueryKey() {
  return ['api', '/api/multi-cluster/security_config'] as const
}

export function getApiMultiClusterSecurityConfigQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiMultiClusterSecurityConfigQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api['multi-cluster'].security_config.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiMultiClusterSecurityConfig<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
      >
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
                Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiMultiClusterSecurityConfigQueryKey>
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
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiMultiClusterSecurityConfigQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiMultiClusterSecurityConfigQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api['multi-cluster'].security_config.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiMultiClusterSetConfigMutationKey() {
  return ['api', '/api/multi-cluster/set_config', 'PUT'] as const
}

export function getPutApiMultiClusterSetConfigMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['set_config']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api)['multi-cluster']['set_config']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiMultiClusterSetConfigMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api)['multi-cluster']['set_config']['$put']>,
    ) {
      return parseResponse(client.api['multi-cluster'].set_config.$put(args, options))
    },
  })
}

export function usePutApiMultiClusterSetConfig<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['multi-cluster']['set_config']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api)['multi-cluster']['set_config']['$put']>,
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
  const mutationDefaults = getPutApiMultiClusterSetConfigMutationOptions<TError, TOnMutateResult>(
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

export function getApiNfsGaneshaClusterQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>,
) {
  return ['api', '/api/nfs-ganesha/cluster', toValue(args)] as const
}

export function getApiNfsGaneshaClusterQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNfsGaneshaClusterQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api['nfs-ganesha'].cluster.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNfsGaneshaCluster<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiNfsGaneshaClusterQueryKey>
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
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNfsGaneshaClusterQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNfsGaneshaClusterQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api['nfs-ganesha'].cluster.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiNfsGaneshaClusterMutationKey() {
  return ['api', '/api/nfs-ganesha/cluster', 'POST'] as const
}

export function getPostApiNfsGaneshaClusterMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiNfsGaneshaClusterMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$post']>,
    ) {
      return parseResponse(client.api['nfs-ganesha'].cluster.$post(args, options))
    },
  })
}

export function usePostApiNfsGaneshaCluster<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$post']>,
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
  const mutationDefaults = getPostApiNfsGaneshaClusterMutationOptions<TError, TOnMutateResult>(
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

export function getApiNfsGaneshaClusterClusterIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>
  >,
) {
  return ['api', '/api/nfs-ganesha/cluster/:cluster_id', toValue(args)] as const
}

export function getApiNfsGaneshaClusterClusterIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNfsGaneshaClusterClusterIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api['nfs-ganesha'].cluster[':cluster_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNfsGaneshaClusterClusterId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>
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
                  ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiNfsGaneshaClusterClusterIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNfsGaneshaClusterClusterIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNfsGaneshaClusterClusterIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api['nfs-ganesha'].cluster[':cluster_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiNfsGaneshaClusterClusterIdMutationKey() {
  return ['api', '/api/nfs-ganesha/cluster/:cluster_id', 'DELETE'] as const
}

export function getDeleteApiNfsGaneshaClusterClusterIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNfsGaneshaClusterClusterIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$delete']
      >,
    ) {
      return parseResponse(client.api['nfs-ganesha'].cluster[':cluster_id'].$delete(args, options))
    },
  })
}

export function useDeleteApiNfsGaneshaClusterClusterId<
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
                      (typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$delete']>,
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
  const mutationDefaults = getDeleteApiNfsGaneshaClusterClusterIdMutationOptions<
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

export function getApiNfsGaneshaExportQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$get']>>,
) {
  return ['api', '/api/nfs-ganesha/export', toValue(args)] as const
}

export function getApiNfsGaneshaExportQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNfsGaneshaExportQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api['nfs-ganesha'].export.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNfsGaneshaExport<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiNfsGaneshaExportQueryKey>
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
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNfsGaneshaExportQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNfsGaneshaExportQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api['nfs-ganesha'].export.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiNfsGaneshaExportMutationKey() {
  return ['api', '/api/nfs-ganesha/export', 'POST'] as const
}

export function getPostApiNfsGaneshaExportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiNfsGaneshaExportMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$post']>,
    ) {
      return parseResponse(client.api['nfs-ganesha'].export.$post(args, options))
    },
  })
}

export function usePostApiNfsGaneshaExport<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$post']>,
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
  const mutationDefaults = getPostApiNfsGaneshaExportMutationOptions<TError, TOnMutateResult>(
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

export function getApiNfsGaneshaExportClusterIdExportIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
    >
  >,
) {
  return ['api', '/api/nfs-ganesha/export/:cluster_id/:export_id', toValue(args)] as const
}

export function getApiNfsGaneshaExportClusterIdExportIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNfsGaneshaExportClusterIdExportIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNfsGaneshaExportClusterIdExportId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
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
                    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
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
                    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiNfsGaneshaExportClusterIdExportIdQueryKey>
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
              (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNfsGaneshaExportClusterIdExportIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNfsGaneshaExportClusterIdExportIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiNfsGaneshaExportClusterIdExportIdMutationKey() {
  return ['api', '/api/nfs-ganesha/export/:cluster_id/:export_id', 'PUT'] as const
}

export function getPutApiNfsGaneshaExportClusterIdExportIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNfsGaneshaExportClusterIdExportIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$put']
      >,
    ) {
      return parseResponse(
        client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$put(args, options),
      )
    },
  })
}

export function usePutApiNfsGaneshaExportClusterIdExportId<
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
                    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$put']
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
  const mutationDefaults = getPutApiNfsGaneshaExportClusterIdExportIdMutationOptions<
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

export function getDeleteApiNfsGaneshaExportClusterIdExportIdMutationKey() {
  return ['api', '/api/nfs-ganesha/export/:cluster_id/:export_id', 'DELETE'] as const
}

export function getDeleteApiNfsGaneshaExportClusterIdExportIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNfsGaneshaExportClusterIdExportIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$delete']
      >,
    ) {
      return parseResponse(
        client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiNfsGaneshaExportClusterIdExportId<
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
                      (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$delete']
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
  const mutationDefaults = getDeleteApiNfsGaneshaExportClusterIdExportIdMutationOptions<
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

export function getApiNvmeofGatewayQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.$get>>,
) {
  return ['api', '/api/nvmeof/gateway', toValue(args)] as const
}

export function getApiNvmeofGatewayQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofGatewayQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.gateway.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofGateway<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>
            >
          >,
          ReturnType<typeof getApiNvmeofGatewayQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofGatewayQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.gateway.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiNvmeofGatewayGroupQueryKey() {
  return ['api', '/api/nvmeof/gateway/group'] as const
}

export function getApiNvmeofGatewayGroupQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiNvmeofGatewayGroupQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.gateway.group.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofGatewayGroup<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
            >
          >,
          ReturnType<typeof getApiNvmeofGatewayGroupQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayGroupQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiNvmeofGatewayGroupQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.gateway.group.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiNvmeofGatewayIoStatsMutationKey() {
  return ['api', '/api/nvmeof/gateway/io_stats', 'PUT'] as const
}

export function getPutApiNvmeofGatewayIoStatsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.io_stats.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.nvmeof.gateway.io_stats.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofGatewayIoStatsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.nvmeof.gateway.io_stats.$put>) {
      return parseResponse(client.api.nvmeof.gateway.io_stats.$put(args, options))
    },
  })
}

export function usePutApiNvmeofGatewayIoStats<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.io_stats.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.nvmeof.gateway.io_stats.$put>,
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
  const mutationDefaults = getPutApiNvmeofGatewayIoStatsMutationOptions<TError, TOnMutateResult>(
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

export function getApiNvmeofGatewayListenerInfoNqnQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>
  >,
) {
  return ['api', '/api/nvmeof/gateway/listener_info/:nqn', toValue(args)] as const
}

export function getApiNvmeofGatewayListenerInfoNqnQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofGatewayListenerInfoNqnQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.gateway.listener_info[':nqn'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofGatewayListenerInfoNqn<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>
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
                  ReturnType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiNvmeofGatewayListenerInfoNqnQueryKey>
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
          Awaited<ReturnType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayListenerInfoNqnQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofGatewayListenerInfoNqnQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.gateway.listener_info[':nqn'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiNvmeofGatewayLogLevelQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.log_level.$get>>,
) {
  return ['api', '/api/nvmeof/gateway/log_level', toValue(args)] as const
}

export function getApiNvmeofGatewayLogLevelQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.log_level.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofGatewayLogLevelQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.gateway.log_level.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofGatewayLogLevel<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.log_level.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>
              >
            >
          >,
          ReturnType<typeof getApiNvmeofGatewayLogLevelQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayLogLevelQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofGatewayLogLevelQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.gateway.log_level.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiNvmeofGatewayLogLevelMutationKey() {
  return ['api', '/api/nvmeof/gateway/log_level', 'PUT'] as const
}

export function getPutApiNvmeofGatewayLogLevelMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.nvmeof.gateway.log_level.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofGatewayLogLevelMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.nvmeof.gateway.log_level.$put>) {
      return parseResponse(client.api.nvmeof.gateway.log_level.$put(args, options))
    },
  })
}

export function usePutApiNvmeofGatewayLogLevel<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.nvmeof.gateway.log_level.$put>,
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
  const mutationDefaults = getPutApiNvmeofGatewayLogLevelMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiNvmeofGatewayRefreshNetworkMutationKey() {
  return ['api', '/api/nvmeof/gateway/refresh_network', 'PUT'] as const
}

export function getPutApiNvmeofGatewayRefreshNetworkMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.refresh_network.$put>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.nvmeof.gateway.refresh_network.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofGatewayRefreshNetworkMutationKey(),
    async mutationFn(
      args: InferRequestType<typeof client.api.nvmeof.gateway.refresh_network.$put>,
    ) {
      return parseResponse(client.api.nvmeof.gateway.refresh_network.$put(args, options))
    },
  })
}

export function usePutApiNvmeofGatewayRefreshNetwork<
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
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.refresh_network.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.nvmeof.gateway.refresh_network.$put>,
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
  const mutationDefaults = getPutApiNvmeofGatewayRefreshNetworkMutationOptions<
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

export function getApiNvmeofGatewayStatsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.stats.$get>>,
) {
  return ['api', '/api/nvmeof/gateway/stats', toValue(args)] as const
}

export function getApiNvmeofGatewayStatsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.stats.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofGatewayStatsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.gateway.stats.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofGatewayStats<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.stats.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
            >
          >,
          ReturnType<typeof getApiNvmeofGatewayStatsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayStatsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofGatewayStatsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.gateway.stats.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiNvmeofGatewayThreadStatsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.thread_stats.$get>>,
) {
  return ['api', '/api/nvmeof/gateway/thread_stats', toValue(args)] as const
}

export function getApiNvmeofGatewayThreadStatsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.thread_stats.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofGatewayThreadStatsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.gateway.thread_stats.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofGatewayThreadStats<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.thread_stats.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.$get>>
              >
            >
          >,
          ReturnType<typeof getApiNvmeofGatewayThreadStatsQueryKey>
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
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayThreadStatsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofGatewayThreadStatsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.gateway.thread_stats.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiNvmeofGatewayVersionQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.version.$get>>,
) {
  return ['api', '/api/nvmeof/gateway/version', toValue(args)] as const
}

export function getApiNvmeofGatewayVersionQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.version.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofGatewayVersionQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.gateway.version.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofGatewayVersion<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.gateway.version.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>
              >
            >
          >,
          ReturnType<typeof getApiNvmeofGatewayVersionQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayVersionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofGatewayVersionQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.gateway.version.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiNvmeofSpdkLogLevelQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.spdk.log_level.$get>>,
) {
  return ['api', '/api/nvmeof/spdk/log_level', toValue(args)] as const
}

export function getApiNvmeofSpdkLogLevelQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.spdk.log_level.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSpdkLogLevelQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.spdk.log_level.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSpdkLogLevel<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.spdk.log_level.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>
              >
            >
          >,
          ReturnType<typeof getApiNvmeofSpdkLogLevelQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSpdkLogLevelQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSpdkLogLevelQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.spdk.log_level.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiNvmeofSpdkLogLevelMutationKey() {
  return ['api', '/api/nvmeof/spdk/log_level', 'PUT'] as const
}

export function getPutApiNvmeofSpdkLogLevelMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.nvmeof.spdk.log_level.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSpdkLogLevelMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.nvmeof.spdk.log_level.$put>) {
      return parseResponse(client.api.nvmeof.spdk.log_level.$put(args, options))
    },
  })
}

export function usePutApiNvmeofSpdkLogLevel<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.nvmeof.spdk.log_level.$put>,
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
  const mutationDefaults = getPutApiNvmeofSpdkLogLevelMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiNvmeofSpdkLogLevelDisableMutationKey() {
  return ['api', '/api/nvmeof/spdk/log_level/disable', 'PUT'] as const
}

export function getPutApiNvmeofSpdkLogLevelDisableMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.disable.$put>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.nvmeof.spdk.log_level.disable.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSpdkLogLevelDisableMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.nvmeof.spdk.log_level.disable.$put>) {
      return parseResponse(client.api.nvmeof.spdk.log_level.disable.$put(args, options))
    },
  })
}

export function usePutApiNvmeofSpdkLogLevelDisable<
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
                Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.disable.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.nvmeof.spdk.log_level.disable.$put>,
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
  const mutationDefaults = getPutApiNvmeofSpdkLogLevelDisableMutationOptions<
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

export function getApiNvmeofSubsystemQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.subsystem.$get>>,
) {
  return ['api', '/api/nvmeof/subsystem', toValue(args)] as const
}

export function getApiNvmeofSubsystemQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.subsystem.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSubsystemQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.subsystem.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSubsystem<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.nvmeof.subsystem.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>
            >
          >,
          ReturnType<typeof getApiNvmeofSubsystemQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSubsystemQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.subsystem.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiNvmeofSubsystemMutationKey() {
  return ['api', '/api/nvmeof/subsystem', 'POST'] as const
}

export function getPostApiNvmeofSubsystemMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.nvmeof.subsystem.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiNvmeofSubsystemMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.nvmeof.subsystem.$post>) {
      return parseResponse(client.api.nvmeof.subsystem.$post(args, options))
    },
  })
}

export function usePostApiNvmeofSubsystem<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.nvmeof.subsystem.$post>,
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
  const mutationDefaults = getPostApiNvmeofSubsystemMutationOptions<TError, TOnMutateResult>(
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

export function getApiNvmeofSubsystemNqnQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn', toValue(args)] as const
}

export function getApiNvmeofSubsystemNqnQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSubsystemNqnQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSubsystemNqn<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiNvmeofSubsystemNqnQueryKey>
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
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSubsystemNqnQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.subsystem[':nqn'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiNvmeofSubsystemNqnMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn', 'DELETE'] as const
}

export function getDeleteApiNvmeofSubsystemNqnMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNvmeofSubsystemNqnMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$delete']>,
    ) {
      return parseResponse(client.api.nvmeof.subsystem[':nqn'].$delete(args, options))
    },
  })
}

export function useDeleteApiNvmeofSubsystemNqn<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$delete']>,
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
  const mutationDefaults = getDeleteApiNvmeofSubsystemNqnMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiNvmeofSubsystemNqnChangeKeyMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/change_key', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnChangeKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnChangeKeyMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>,
    ) {
      return parseResponse(client.api.nvmeof.subsystem[':nqn'].change_key.$put(args, options))
    },
  })
}

export function usePutApiNvmeofSubsystemNqnChangeKey<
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
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>,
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnChangeKeyMutationOptions<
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

export function getApiNvmeofSubsystemNqnConnectionQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/connection', toValue(args)] as const
}

export function getApiNvmeofSubsystemNqnConnectionQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSubsystemNqnConnectionQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].connection.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSubsystemNqnConnection<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>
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
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiNvmeofSubsystemNqnConnectionQueryKey>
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
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnConnectionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSubsystemNqnConnectionQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.subsystem[':nqn'].connection.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiNvmeofSubsystemNqnHostQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/host', toValue(args)] as const
}

export function getApiNvmeofSubsystemNqnHostQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSubsystemNqnHostQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].host.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSubsystemNqnHost<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiNvmeofSubsystemNqnHostQueryKey>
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
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnHostQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSubsystemNqnHostQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.subsystem[':nqn'].host.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiNvmeofSubsystemNqnHostMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host', 'POST'] as const
}

export function getPostApiNvmeofSubsystemNqnHostMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiNvmeofSubsystemNqnHostMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']>,
    ) {
      return parseResponse(client.api.nvmeof.subsystem[':nqn'].host.$post(args, options))
    },
  })
}

export function usePostApiNvmeofSubsystemNqnHost<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']>,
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
  const mutationDefaults = getPostApiNvmeofSubsystemNqnHostMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiNvmeofSubsystemNqnHostHostNqnMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host/:host_nqn', 'DELETE'] as const
}

export function getDeleteApiNvmeofSubsystemNqnHostHostNqnMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNvmeofSubsystemNqnHostHostNqnMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiNvmeofSubsystemNqnHostHostNqn<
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
                      (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['$delete']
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
  const mutationDefaults = getDeleteApiNvmeofSubsystemNqnHostHostNqnMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_controller_key']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_controller_key']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_controller_key']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].change_controller_key.$put(
          args,
          options,
        ),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_controller_key']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_controller_key']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_key']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_key']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_key']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].change_key.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnHostHostNqnChangeKey<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_key']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_key']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_controller_key']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_controller_key']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_controller_key']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].del_controller_key.$put(
          args,
          options,
        ),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnHostHostNqnDelControllerKey<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_controller_key']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_controller_key']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_key']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_key']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_key']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].del_key.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnHostHostNqnDelKey<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_key']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_key']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyMutationOptions<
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

export function getApiNvmeofSubsystemNqnListenerQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/listener', toValue(args)] as const
}

export function getApiNvmeofSubsystemNqnListenerQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSubsystemNqnListenerQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].listener.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSubsystemNqnListener<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>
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
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiNvmeofSubsystemNqnListenerQueryKey>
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
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnListenerQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSubsystemNqnListenerQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.subsystem[':nqn'].listener.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiNvmeofSubsystemNqnListenerMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/listener', 'POST'] as const
}

export function getPostApiNvmeofSubsystemNqnListenerMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiNvmeofSubsystemNqnListenerMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>,
    ) {
      return parseResponse(client.api.nvmeof.subsystem[':nqn'].listener.$post(args, options))
    },
  })
}

export function usePostApiNvmeofSubsystemNqnListener<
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
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>,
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
  const mutationDefaults = getPostApiNvmeofSubsystemNqnListenerMutationOptions<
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

export function getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidMutationKey() {
  return [
    'api',
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid',
    'DELETE',
  ] as const
}

export function getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.nvmeof.subsystem)[':nqn']['listener'][':host_name'][':traddr'][':trsvcid']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['listener'][':host_name'][':traddr'][':trsvcid']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['listener'][':host_name'][':traddr'][':trsvcid']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].listener[':host_name'][':traddr'][':trsvcid'].$delete(
          args,
          options,
        ),
      )
    },
  })
}

export function useDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid<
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
                      (typeof client.api.nvmeof.subsystem)[':nqn']['listener'][':host_name'][':traddr'][':trsvcid']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['listener'][':host_name'][':traddr'][':trsvcid']['$delete']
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
    getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidMutationOptions<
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

export function getApiNvmeofSubsystemNqnNamespaceQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace', toValue(args)] as const
}

export function getApiNvmeofSubsystemNqnNamespaceQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSubsystemNqnNamespaceQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSubsystemNqnNamespace<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>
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
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceQueryKey>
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
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSubsystemNqnNamespaceQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiNvmeofSubsystemNqnNamespaceMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace', 'POST'] as const
}

export function getPostApiNvmeofSubsystemNqnNamespaceMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiNvmeofSubsystemNqnNamespaceMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>,
    ) {
      return parseResponse(client.api.nvmeof.subsystem[':nqn'].namespace.$post(args, options))
    },
  })
}

export function usePostApiNvmeofSubsystemNqnNamespace<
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
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>,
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
  const mutationDefaults = getPostApiNvmeofSubsystemNqnNamespaceMutationOptions<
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

export function getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
    >
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/list_hosts', toValue(args)] as const
}

export function getApiNvmeofSubsystemNqnNamespaceListHostsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace.list_hosts.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSubsystemNqnNamespaceListHosts<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey>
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
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace.list_hosts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
    >
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/list_locations', toValue(args)] as const
}

export function getApiNvmeofSubsystemNqnNamespaceListLocationsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace.list_locations.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSubsystemNqnNamespaceListLocations<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey>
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
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace.list_locations.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiNvmeofSubsystemNqnNamespaceNsidQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']>
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid', toValue(args)] as const
}

export function getApiNvmeofSubsystemNqnNamespaceNsidQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSubsystemNqnNamespaceNsidQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSubsystemNqnNamespaceNsid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']>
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceNsidQueryKey>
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
            ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceNsidQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSubsystemNqnNamespaceNsidQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiNvmeofSubsystemNqnNamespaceNsidMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid', 'DELETE'] as const
}

export function getDeleteApiNvmeofSubsystemNqnNamespaceNsidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNvmeofSubsystemNqnNamespaceNsidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiNvmeofSubsystemNqnNamespaceNsid<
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
                      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$delete']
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
  const mutationDefaults = getDeleteApiNvmeofSubsystemNqnNamespaceNsidMutationOptions<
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

export function getPatchApiNvmeofSubsystemNqnNamespaceNsidMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid', 'PATCH'] as const
}

export function getPatchApiNvmeofSubsystemNqnNamespaceNsidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$patch']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$patch']>,
    TOnMutateResult
  >({
    mutationKey: getPatchApiNvmeofSubsystemNqnNamespaceNsidMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$patch']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$patch(args, options),
      )
    },
  })
}

export function usePatchApiNvmeofSubsystemNqnNamespaceNsid<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$patch']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$patch']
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
  const mutationDefaults = getPatchApiNvmeofSubsystemNqnNamespaceNsidMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['add_host']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['add_host']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['add_host']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].add_host.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidAddHost<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['add_host']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['add_host']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupMutationKey() {
  return [
    'api',
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group',
    'PUT',
  ] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_load_balancing_group']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_load_balancing_group']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_load_balancing_group']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].change_load_balancing_group.$put(
          args,
          options,
        ),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_load_balancing_group']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_load_balancing_group']['$put']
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
    getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_location']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_location']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_location']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].change_location.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidChangeLocation<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_location']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_location']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_visibility']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_visibility']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_visibility']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].change_visibility.$put(
          args,
          options,
        ),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_visibility']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_visibility']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['del_host']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['del_host']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['del_host']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].del_host.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidDelHost<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['del_host']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['del_host']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostMutationOptions<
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

export function getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
    >
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats', toValue(args)] as const
}

export function getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].io_stats.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiNvmeofSubsystemNqnNamespaceNsidIoStats<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey>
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
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].io_stats.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['refresh_size']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['refresh_size']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['refresh_size']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].refresh_size.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidRefreshSize<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['refresh_size']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['refresh_size']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidResizeMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidResizeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['resize']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['resize']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidResizeMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['resize']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].resize.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidResize<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['resize']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['resize']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidResizeMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_auto_resize']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_auto_resize']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_auto_resize']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].set_auto_resize.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_auto_resize']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_auto_resize']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_qos']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_qos']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_qos']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].set_qos.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidSetQos<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_qos']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_qos']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_rbd_trash_image']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_rbd_trash_image']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_rbd_trash_image']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].set_rbd_trash_image.$put(
          args,
          options,
        ),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_rbd_trash_image']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_rbd_trash_image']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['unpin']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['unpin']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['unpin']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].unpin.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidUnpin<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['unpin']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['unpin']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinMutationOptions<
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

export function getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksMutationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/use_group_config_network_masks', 'PUT'] as const
}

export function getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.nvmeof.subsystem)[':nqn']['use_group_config_network_masks']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['use_group_config_network_masks']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.nvmeof.subsystem)[':nqn']['use_group_config_network_masks']['$put']
      >,
    ) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].use_group_config_network_masks.$put(args, options),
      )
    },
  })
}

export function usePutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks<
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['use_group_config_network_masks']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.nvmeof.subsystem)[':nqn']['use_group_config_network_masks']['$put']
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
  const mutationDefaults = getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksMutationOptions<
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

export function getApiOsdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.osd.$get>>,
) {
  return ['api', '/api/osd', toValue(args)] as const
}

export function getApiOsdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.osd.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOsdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.osd.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiOsd<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.osd.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>
          >,
          ReturnType<typeof getApiOsdQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiOsdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOsdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.osd.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiOsdMutationKey() {
  return ['api', '/api/osd', 'POST'] as const
}

export function getPostApiOsdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.osd.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiOsdMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.osd.$post>) {
      return parseResponse(client.api.osd.$post(args, options))
    },
  })
}

export function usePostApiOsd<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.osd.$post>,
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
  const mutationDefaults = getPostApiOsdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOsdFlagsQueryKey() {
  return ['api', '/api/osd/flags'] as const
}

export function getApiOsdFlagsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiOsdFlagsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.osd.flags.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiOsdFlags<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
          >,
          ReturnType<typeof getApiOsdFlagsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdFlagsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiOsdFlagsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.osd.flags.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiOsdFlagsMutationKey() {
  return ['api', '/api/osd/flags', 'PUT'] as const
}

export function getPutApiOsdFlagsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$put>>>>
    >,
    TError,
    InferRequestType<typeof client.api.osd.flags.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiOsdFlagsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.osd.flags.$put>) {
      return parseResponse(client.api.osd.flags.$put(args, options))
    },
  })
}

export function usePutApiOsdFlags<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.api.osd.flags.$put>,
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
  const mutationDefaults = getPutApiOsdFlagsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOsdFlagsIndividualQueryKey() {
  return ['api', '/api/osd/flags/individual'] as const
}

export function getApiOsdFlagsIndividualQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiOsdFlagsIndividualQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.osd.flags.individual.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOsdFlagsIndividual<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
            >
          >,
          ReturnType<typeof getApiOsdFlagsIndividualQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdFlagsIndividualQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiOsdFlagsIndividualQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.osd.flags.individual.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiOsdFlagsIndividualMutationKey() {
  return ['api', '/api/osd/flags/individual', 'PUT'] as const
}

export function getPutApiOsdFlagsIndividualMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.osd.flags.individual.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiOsdFlagsIndividualMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.osd.flags.individual.$put>) {
      return parseResponse(client.api.osd.flags.individual.$put(args, options))
    },
  })
}

export function usePutApiOsdFlagsIndividual<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.osd.flags.individual.$put>,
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
  const mutationDefaults = getPutApiOsdFlagsIndividualMutationOptions<TError, TOnMutateResult>(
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

export function getApiOsdSafeToDeleteQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.osd.safe_to_delete.$get>>,
) {
  return ['api', '/api/osd/safe_to_delete', toValue(args)] as const
}

export function getApiOsdSafeToDeleteQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.osd.safe_to_delete.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOsdSafeToDeleteQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.osd.safe_to_delete.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOsdSafeToDelete<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.osd.safe_to_delete.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>
            >
          >,
          ReturnType<typeof getApiOsdSafeToDeleteQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSafeToDeleteQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOsdSafeToDeleteQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.osd.safe_to_delete.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOsdSafeToDestroyQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.osd.safe_to_destroy.$get>>,
) {
  return ['api', '/api/osd/safe_to_destroy', toValue(args)] as const
}

export function getApiOsdSafeToDestroyQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.osd.safe_to_destroy.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOsdSafeToDestroyQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.osd.safe_to_destroy.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOsdSafeToDestroy<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.osd.safe_to_destroy.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
            >
          >,
          ReturnType<typeof getApiOsdSafeToDestroyQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSafeToDestroyQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOsdSafeToDestroyQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.osd.safe_to_destroy.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOsdSettingsQueryKey() {
  return ['api', '/api/osd/settings'] as const
}

export function getApiOsdSettingsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiOsdSettingsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.osd.settings.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiOsdSettings<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>
            >
          >,
          ReturnType<typeof getApiOsdSettingsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSettingsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiOsdSettingsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.osd.settings.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOsdSvcIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['$get']>>,
) {
  return ['api', '/api/osd/:svc_id', toValue(args)] as const
}

export function getApiOsdSvcIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOsdSvcIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.osd[':svc_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOsdSvcId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
            >
          >,
          ReturnType<typeof getApiOsdSvcIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSvcIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOsdSvcIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.osd[':svc_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiOsdSvcIdMutationKey() {
  return ['api', '/api/osd/:svc_id', 'PUT'] as const
}

export function getPutApiOsdSvcIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.osd)[':svc_id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiOsdSvcIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.osd)[':svc_id']['$put']>) {
      return parseResponse(client.api.osd[':svc_id'].$put(args, options))
    },
  })
}

export function usePutApiOsdSvcId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.api.osd)[':svc_id']['$put']>,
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
  const mutationDefaults = getPutApiOsdSvcIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiOsdSvcIdMutationKey() {
  return ['api', '/api/osd/:svc_id', 'DELETE'] as const
}

export function getDeleteApiOsdSvcIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.osd)[':svc_id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiOsdSvcIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.osd)[':svc_id']['$delete']>) {
      return parseResponse(client.api.osd[':svc_id'].$delete(args, options))
    },
  })
}

export function useDeleteApiOsdSvcId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.osd)[':svc_id']['$delete']>,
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
  const mutationDefaults = getDeleteApiOsdSvcIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiOsdSvcIdDestroyMutationKey() {
  return ['api', '/api/osd/:svc_id/destroy', 'POST'] as const
}

export function getPostApiOsdSvcIdDestroyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['destroy']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.osd)[':svc_id']['destroy']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiOsdSvcIdDestroyMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.osd)[':svc_id']['destroy']['$post']>,
    ) {
      return parseResponse(client.api.osd[':svc_id'].destroy.$post(args, options))
    },
  })
}

export function usePostApiOsdSvcIdDestroy<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['destroy']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.osd)[':svc_id']['destroy']['$post']>,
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
  const mutationDefaults = getPostApiOsdSvcIdDestroyMutationOptions<TError, TOnMutateResult>(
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

export function getApiOsdSvcIdDevicesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>,
) {
  return ['api', '/api/osd/:svc_id/devices', toValue(args)] as const
}

export function getApiOsdSvcIdDevicesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOsdSvcIdDevicesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.osd[':svc_id'].devices.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOsdSvcIdDevices<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiOsdSvcIdDevicesQueryKey>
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
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSvcIdDevicesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOsdSvcIdDevicesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.osd[':svc_id'].devices.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiOsdSvcIdHistogramQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>,
) {
  return ['api', '/api/osd/:svc_id/histogram', toValue(args)] as const
}

export function getApiOsdSvcIdHistogramQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOsdSvcIdHistogramQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.osd[':svc_id'].histogram.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOsdSvcIdHistogram<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiOsdSvcIdHistogramQueryKey>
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
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSvcIdHistogramQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOsdSvcIdHistogramQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.osd[':svc_id'].histogram.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiOsdSvcIdMarkMutationKey() {
  return ['api', '/api/osd/:svc_id/mark', 'PUT'] as const
}

export function getPutApiOsdSvcIdMarkMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['mark']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.osd)[':svc_id']['mark']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiOsdSvcIdMarkMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.osd)[':svc_id']['mark']['$put']>) {
      return parseResponse(client.api.osd[':svc_id'].mark.$put(args, options))
    },
  })
}

export function usePutApiOsdSvcIdMark<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['mark']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.osd)[':svc_id']['mark']['$put']>,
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
  const mutationDefaults = getPutApiOsdSvcIdMarkMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiOsdSvcIdPurgeMutationKey() {
  return ['api', '/api/osd/:svc_id/purge', 'POST'] as const
}

export function getPostApiOsdSvcIdPurgeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['purge']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.osd)[':svc_id']['purge']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiOsdSvcIdPurgeMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.osd)[':svc_id']['purge']['$post']>) {
      return parseResponse(client.api.osd[':svc_id'].purge.$post(args, options))
    },
  })
}

export function usePostApiOsdSvcIdPurge<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['purge']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.osd)[':svc_id']['purge']['$post']>,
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
  const mutationDefaults = getPostApiOsdSvcIdPurgeMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiOsdSvcIdReweightMutationKey() {
  return ['api', '/api/osd/:svc_id/reweight', 'POST'] as const
}

export function getPostApiOsdSvcIdReweightMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['reweight']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.osd)[':svc_id']['reweight']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiOsdSvcIdReweightMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.osd)[':svc_id']['reweight']['$post']>,
    ) {
      return parseResponse(client.api.osd[':svc_id'].reweight.$post(args, options))
    },
  })
}

export function usePostApiOsdSvcIdReweight<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['reweight']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.osd)[':svc_id']['reweight']['$post']>,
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
  const mutationDefaults = getPostApiOsdSvcIdReweightMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiOsdSvcIdScrubMutationKey() {
  return ['api', '/api/osd/:svc_id/scrub', 'POST'] as const
}

export function getPostApiOsdSvcIdScrubMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['scrub']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.osd)[':svc_id']['scrub']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiOsdSvcIdScrubMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.osd)[':svc_id']['scrub']['$post']>) {
      return parseResponse(client.api.osd[':svc_id'].scrub.$post(args, options))
    },
  })
}

export function usePostApiOsdSvcIdScrub<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['scrub']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.osd)[':svc_id']['scrub']['$post']>,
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
  const mutationDefaults = getPostApiOsdSvcIdScrubMutationOptions<TError, TOnMutateResult>(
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

export function getApiOsdSvcIdSmartQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>,
) {
  return ['api', '/api/osd/:svc_id/smart', toValue(args)] as const
}

export function getApiOsdSvcIdSmartQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiOsdSvcIdSmartQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.osd[':svc_id'].smart.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiOsdSvcIdSmart<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiOsdSvcIdSmartQueryKey>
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
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSvcIdSmartQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOsdSvcIdSmartQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.osd[':svc_id'].smart.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPerfCountersQueryKey() {
  return ['api', '/api/perf_counters'] as const
}

export function getApiPerfCountersQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiPerfCountersQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.perf_counters.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPerfCounters<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>
            >
          >,
          ReturnType<typeof getApiPerfCountersQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiPerfCountersQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.perf_counters.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPerfCountersMdsServiceIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>
  >,
) {
  return ['api', '/api/perf_counters/mds/:service_id', toValue(args)] as const
}

export function getApiPerfCountersMdsServiceIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPerfCountersMdsServiceIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.perf_counters.mds[':service_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPerfCountersMdsServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiPerfCountersMdsServiceIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersMdsServiceIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPerfCountersMdsServiceIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.perf_counters.mds[':service_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPerfCountersMgrServiceIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>
  >,
) {
  return ['api', '/api/perf_counters/mgr/:service_id', toValue(args)] as const
}

export function getApiPerfCountersMgrServiceIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPerfCountersMgrServiceIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.perf_counters.mgr[':service_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPerfCountersMgrServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiPerfCountersMgrServiceIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersMgrServiceIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPerfCountersMgrServiceIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.perf_counters.mgr[':service_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPerfCountersMonServiceIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>
  >,
) {
  return ['api', '/api/perf_counters/mon/:service_id', toValue(args)] as const
}

export function getApiPerfCountersMonServiceIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPerfCountersMonServiceIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.perf_counters.mon[':service_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPerfCountersMonServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiPerfCountersMonServiceIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersMonServiceIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPerfCountersMonServiceIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.perf_counters.mon[':service_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPerfCountersOsdServiceIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>
  >,
) {
  return ['api', '/api/perf_counters/osd/:service_id', toValue(args)] as const
}

export function getApiPerfCountersOsdServiceIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPerfCountersOsdServiceIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.perf_counters.osd[':service_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPerfCountersOsdServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiPerfCountersOsdServiceIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersOsdServiceIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPerfCountersOsdServiceIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.perf_counters.osd[':service_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPerfCountersRbdMirrorServiceIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>
  >,
) {
  return ['api', '/api/perf_counters/rbd-mirror/:service_id', toValue(args)] as const
}

export function getApiPerfCountersRbdMirrorServiceIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPerfCountersRbdMirrorServiceIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.perf_counters['rbd-mirror'][':service_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPerfCountersRbdMirrorServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>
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
                  ReturnType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiPerfCountersRbdMirrorServiceIdQueryKey>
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
            ReturnType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersRbdMirrorServiceIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPerfCountersRbdMirrorServiceIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.perf_counters['rbd-mirror'][':service_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPerfCountersRgwServiceIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>
  >,
) {
  return ['api', '/api/perf_counters/rgw/:service_id', toValue(args)] as const
}

export function getApiPerfCountersRgwServiceIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPerfCountersRgwServiceIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.perf_counters.rgw[':service_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPerfCountersRgwServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiPerfCountersRgwServiceIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersRgwServiceIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPerfCountersRgwServiceIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.perf_counters.rgw[':service_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPerfCountersTcmuRunnerServiceIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>
  >,
) {
  return ['api', '/api/perf_counters/tcmu-runner/:service_id', toValue(args)] as const
}

export function getApiPerfCountersTcmuRunnerServiceIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPerfCountersTcmuRunnerServiceIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.perf_counters['tcmu-runner'][':service_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPerfCountersTcmuRunnerServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>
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
                    (typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']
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
                    (typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiPerfCountersTcmuRunnerServiceIdQueryKey>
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
            ReturnType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersTcmuRunnerServiceIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPerfCountersTcmuRunnerServiceIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.perf_counters['tcmu-runner'][':service_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPoolQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.pool.$get>>,
) {
  return ['api', '/api/pool', toValue(args)] as const
}

export function getApiPoolQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.pool.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPoolQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.pool.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiPool<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.pool.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>
          >,
          ReturnType<typeof getApiPoolQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiPoolQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPoolQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.pool.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiPoolMutationKey() {
  return ['api', '/api/pool', 'POST'] as const
}

export function getPostApiPoolMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.pool.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiPoolMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.pool.$post>) {
      return parseResponse(client.api.pool.$post(args, options))
    },
  })
}

export function usePostApiPool<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.pool.$post>,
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
  const mutationDefaults = getPostApiPoolMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPoolPoolNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.pool)[':pool_name']['$get']>>,
) {
  return ['api', '/api/pool/:pool_name', toValue(args)] as const
}

export function getApiPoolPoolNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.pool)[':pool_name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPoolPoolNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.pool[':pool_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPoolPoolName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.pool)[':pool_name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiPoolPoolNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPoolPoolNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPoolPoolNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.pool[':pool_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiPoolPoolNameMutationKey() {
  return ['api', '/api/pool/:pool_name', 'PUT'] as const
}

export function getPutApiPoolPoolNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.pool)[':pool_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiPoolPoolNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.pool)[':pool_name']['$put']>) {
      return parseResponse(client.api.pool[':pool_name'].$put(args, options))
    },
  })
}

export function usePutApiPoolPoolName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.pool)[':pool_name']['$put']>,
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
  const mutationDefaults = getPutApiPoolPoolNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiPoolPoolNameMutationKey() {
  return ['api', '/api/pool/:pool_name', 'DELETE'] as const
}

export function getDeleteApiPoolPoolNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.pool)[':pool_name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPoolPoolNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.pool)[':pool_name']['$delete']>) {
      return parseResponse(client.api.pool[':pool_name'].$delete(args, options))
    },
  })
}

export function useDeleteApiPoolPoolName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.pool)[':pool_name']['$delete']>,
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
  const mutationDefaults = getDeleteApiPoolPoolNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiPoolPoolNameConfigurationQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>
  >,
) {
  return ['api', '/api/pool/:pool_name/configuration', toValue(args)] as const
}

export function getApiPoolPoolNameConfigurationQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPoolPoolNameConfigurationQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.pool[':pool_name'].configuration.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPoolPoolNameConfiguration<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiPoolPoolNameConfigurationQueryKey>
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
          Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPoolPoolNameConfigurationQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPoolPoolNameConfigurationQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.pool[':pool_name'].configuration.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiPoolPoolNameMigrateMutationKey() {
  return ['api', '/api/pool/:pool_name/migrate', 'POST'] as const
}

export function getPostApiPoolPoolNameMigrateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['migrate']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.pool)[':pool_name']['migrate']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiPoolPoolNameMigrateMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.pool)[':pool_name']['migrate']['$post']>,
    ) {
      return parseResponse(client.api.pool[':pool_name'].migrate.$post(args, options))
    },
  })
}

export function usePostApiPoolPoolNameMigrate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['migrate']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.pool)[':pool_name']['migrate']['$post']>,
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
  const mutationDefaults = getPostApiPoolPoolNameMigrateMutationOptions<TError, TOnMutateResult>(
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

export function getApiPrometheusQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.prometheus.$get>>,
) {
  return ['api', '/api/prometheus', toValue(args)] as const
}

export function getApiPrometheusQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.prometheus.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPrometheusQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.prometheus.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPrometheus<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.prometheus.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
          >,
          ReturnType<typeof getApiPrometheusQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPrometheusQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.prometheus.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPrometheusAlertgroupQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.prometheus.alertgroup.$get>>,
) {
  return ['api', '/api/prometheus/alertgroup', toValue(args)] as const
}

export function getApiPrometheusAlertgroupQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.prometheus.alertgroup.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiPrometheusAlertgroupQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.prometheus.alertgroup.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPrometheusAlertgroup<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.prometheus.alertgroup.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>
              >
            >
          >,
          ReturnType<typeof getApiPrometheusAlertgroupQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusAlertgroupQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPrometheusAlertgroupQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.prometheus.alertgroup.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPrometheusDataQueryKey() {
  return ['api', '/api/prometheus/data'] as const
}

export function getApiPrometheusDataQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiPrometheusDataQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.prometheus.data.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPrometheusData<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>
            >
          >,
          ReturnType<typeof getApiPrometheusDataQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusDataQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiPrometheusDataQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.prometheus.data.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPrometheusNotificationsQueryKey() {
  return ['api', '/api/prometheus/notifications'] as const
}

export function getApiPrometheusNotificationsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiPrometheusNotificationsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.prometheus.notifications.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPrometheusNotifications<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>>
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
                Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>
              >
            >
          >,
          ReturnType<typeof getApiPrometheusNotificationsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusNotificationsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiPrometheusNotificationsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.prometheus.notifications.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiPrometheusPrometheusQueryDataQueryKey() {
  return ['api', '/api/prometheus/prometheus_query_data'] as const
}

export function getApiPrometheusPrometheusQueryDataQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiPrometheusPrometheusQueryDataQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.prometheus.prometheus_query_data.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPrometheusPrometheusQueryData<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
      >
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
                Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
              >
            >
          >,
          ReturnType<typeof getApiPrometheusPrometheusQueryDataQueryKey>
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
          Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusPrometheusQueryDataQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiPrometheusPrometheusQueryDataQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.prometheus.prometheus_query_data.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiPrometheusRemoveRemoteWriteMutationKey() {
  return ['api', '/api/prometheus/remove_remote_write', 'PUT'] as const
}

export function getPutApiPrometheusRemoveRemoteWriteMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.prometheus.remove_remote_write.$put>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.prometheus.remove_remote_write.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiPrometheusRemoveRemoteWriteMutationKey(),
    async mutationFn(
      args: InferRequestType<typeof client.api.prometheus.remove_remote_write.$put>,
    ) {
      return parseResponse(client.api.prometheus.remove_remote_write.$put(args, options))
    },
  })
}

export function usePutApiPrometheusRemoveRemoteWrite<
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
                Awaited<ReturnType<typeof client.api.prometheus.remove_remote_write.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.prometheus.remove_remote_write.$put>,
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
  const mutationDefaults = getPutApiPrometheusRemoveRemoteWriteMutationOptions<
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

export function getApiPrometheusRulesQueryKey() {
  return ['api', '/api/prometheus/rules'] as const
}

export function getApiPrometheusRulesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiPrometheusRulesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.prometheus.rules.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPrometheusRules<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>
            >
          >,
          ReturnType<typeof getApiPrometheusRulesQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusRulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiPrometheusRulesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.prometheus.rules.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiPrometheusSetRemoteWriteMutationKey() {
  return ['api', '/api/prometheus/set_remote_write', 'PUT'] as const
}

export function getPutApiPrometheusSetRemoteWriteMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.prometheus.set_remote_write.$put>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.prometheus.set_remote_write.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiPrometheusSetRemoteWriteMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.prometheus.set_remote_write.$put>) {
      return parseResponse(client.api.prometheus.set_remote_write.$put(args, options))
    },
  })
}

export function usePutApiPrometheusSetRemoteWrite<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.prometheus.set_remote_write.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.prometheus.set_remote_write.$put>,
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
  const mutationDefaults = getPutApiPrometheusSetRemoteWriteMutationOptions<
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

export function getPostApiPrometheusSilenceMutationKey() {
  return ['api', '/api/prometheus/silence', 'POST'] as const
}

export function getPostApiPrometheusSilenceMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silence.$post>>>
      >
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPostApiPrometheusSilenceMutationKey(),
    async mutationFn() {
      return parseResponse(client.api.prometheus.silence.$post(undefined, options))
    },
  })
}

export function usePostApiPrometheusSilence<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silence.$post>>>
            >
          >,
          TError,
          void,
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
  const mutationDefaults = getPostApiPrometheusSilenceMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiPrometheusSilenceSIdMutationKey() {
  return ['api', '/api/prometheus/silence/:s_id', 'DELETE'] as const
}

export function getDeleteApiPrometheusSilenceSIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.prometheus.silence)[':s_id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.prometheus.silence)[':s_id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPrometheusSilenceSIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.prometheus.silence)[':s_id']['$delete']>,
    ) {
      return parseResponse(client.api.prometheus.silence[':s_id'].$delete(args, options))
    },
  })
}

export function useDeleteApiPrometheusSilenceSId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.prometheus.silence)[':s_id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.prometheus.silence)[':s_id']['$delete']>,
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
  const mutationDefaults = getDeleteApiPrometheusSilenceSIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPrometheusSilencesQueryKey() {
  return ['api', '/api/prometheus/silences'] as const
}

export function getApiPrometheusSilencesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiPrometheusSilencesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.prometheus.silences.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiPrometheusSilences<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
            >
          >,
          ReturnType<typeof getApiPrometheusSilencesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusSilencesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiPrometheusSilencesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.prometheus.silences.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwAccountsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.accounts.$get>>,
) {
  return ['api', '/api/rgw/accounts', toValue(args)] as const
}

export function getApiRgwAccountsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.accounts.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwAccountsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.accounts.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwAccounts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.accounts.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>
            >
          >,
          ReturnType<typeof getApiRgwAccountsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwAccountsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.accounts.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRgwAccountsMutationKey() {
  return ['api', '/api/rgw/accounts', 'POST'] as const
}

export function getPostApiRgwAccountsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.rgw.accounts.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwAccountsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.accounts.$post>) {
      return parseResponse(client.api.rgw.accounts.$post(args, options))
    },
  })
}

export function usePostApiRgwAccounts<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.accounts.$post>,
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
  const mutationDefaults = getPostApiRgwAccountsMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwAccountsExistsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.accounts.exists.$get>>,
) {
  return ['api', '/api/rgw/accounts/exists', toValue(args)] as const
}

export function getApiRgwAccountsExistsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.accounts.exists.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwAccountsExistsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.accounts.exists.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwAccountsExists<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.accounts.exists.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
            >
          >,
          ReturnType<typeof getApiRgwAccountsExistsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsExistsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwAccountsExistsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.accounts.exists.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwAccountsAccountIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>,
) {
  return ['api', '/api/rgw/accounts/:account_id', toValue(args)] as const
}

export function getApiRgwAccountsAccountIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwAccountsAccountIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwAccountsAccountId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwAccountsAccountIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsAccountIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwAccountsAccountIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.accounts[':account_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwAccountsAccountIdMutationKey() {
  return ['api', '/api/rgw/accounts/:account_id', 'PUT'] as const
}

export function getPutApiRgwAccountsAccountIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwAccountsAccountIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$put']>,
    ) {
      return parseResponse(client.api.rgw.accounts[':account_id'].$put(args, options))
    },
  })
}

export function usePutApiRgwAccountsAccountId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$put']>,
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
  const mutationDefaults = getPutApiRgwAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwAccountsAccountIdMutationKey() {
  return ['api', '/api/rgw/accounts/:account_id', 'DELETE'] as const
}

export function getDeleteApiRgwAccountsAccountIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwAccountsAccountIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$delete']>,
    ) {
      return parseResponse(client.api.rgw.accounts[':account_id'].$delete(args, options))
    },
  })
}

export function useDeleteApiRgwAccountsAccountId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$delete']>,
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
  const mutationDefaults = getDeleteApiRgwAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiRgwAccountsAccountIdQuotaMutationKey() {
  return ['api', '/api/rgw/accounts/:account_id/quota', 'PUT'] as const
}

export function getPutApiRgwAccountsAccountIdQuotaMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwAccountsAccountIdQuotaMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>,
    ) {
      return parseResponse(client.api.rgw.accounts[':account_id'].quota.$put(args, options))
    },
  })
}

export function usePutApiRgwAccountsAccountIdQuota<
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
                  ReturnType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>,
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
  const mutationDefaults = getPutApiRgwAccountsAccountIdQuotaMutationOptions<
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

export function getPutApiRgwAccountsAccountIdQuotaStatusMutationKey() {
  return ['api', '/api/rgw/accounts/:account_id/quota/status', 'PUT'] as const
}

export function getPutApiRgwAccountsAccountIdQuotaStatusMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api.rgw.accounts)[':account_id']['quota']['status']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['quota']['status']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwAccountsAccountIdQuotaStatusMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.rgw.accounts)[':account_id']['quota']['status']['$put']
      >,
    ) {
      return parseResponse(client.api.rgw.accounts[':account_id'].quota.status.$put(args, options))
    },
  })
}

export function usePutApiRgwAccountsAccountIdQuotaStatus<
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
                    (typeof client.api.rgw.accounts)[':account_id']['quota']['status']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.rgw.accounts)[':account_id']['quota']['status']['$put']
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
  const mutationDefaults = getPutApiRgwAccountsAccountIdQuotaStatusMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>
  >,
) {
  return ['api', '/api/rgw/accounts/:account_id/roles', toValue(args)] as const
}

export function getApiRgwAccountsAccountIdRolesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwAccountsAccountIdRolesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwAccountsAccountIdRoles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>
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
                  ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiRgwAccountsAccountIdRolesQueryKey>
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
          Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsAccountIdRolesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwAccountsAccountIdRolesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.accounts[':account_id'].roles.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwAccountsAccountIdRolesMutationKey() {
  return ['api', '/api/rgw/accounts/:account_id/roles', 'PUT'] as const
}

export function getPutApiRgwAccountsAccountIdRolesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwAccountsAccountIdRolesMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>,
    ) {
      return parseResponse(client.api.rgw.accounts[':account_id'].roles.$put(args, options))
    },
  })
}

export function usePutApiRgwAccountsAccountIdRoles<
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
                  ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>,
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
  const mutationDefaults = getPutApiRgwAccountsAccountIdRolesMutationOptions<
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

export function getPostApiRgwAccountsAccountIdRolesMutationKey() {
  return ['api', '/api/rgw/accounts/:account_id/roles', 'POST'] as const
}

export function getPostApiRgwAccountsAccountIdRolesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwAccountsAccountIdRolesMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>,
    ) {
      return parseResponse(client.api.rgw.accounts[':account_id'].roles.$post(args, options))
    },
  })
}

export function usePostApiRgwAccountsAccountIdRoles<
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
                  ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>,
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
  const mutationDefaults = getPostApiRgwAccountsAccountIdRolesMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesRoleNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']>
  >,
) {
  return ['api', '/api/rgw/accounts/:account_id/roles/:role_name', toValue(args)] as const
}

export function getApiRgwAccountsAccountIdRolesRoleNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwAccountsAccountIdRolesRoleNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles[':role_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwAccountsAccountIdRolesRoleName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']>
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
                    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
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
                    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNameQueryKey>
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
              (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwAccountsAccountIdRolesRoleNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.accounts[':account_id'].roles[':role_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiRgwAccountsAccountIdRolesRoleNameMutationKey() {
  return ['api', '/api/rgw/accounts/:account_id/roles/:role_name', 'DELETE'] as const
}

export function getDeleteApiRgwAccountsAccountIdRolesRoleNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwAccountsAccountIdRolesRoleNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles[':role_name'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiRgwAccountsAccountIdRolesRoleName<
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
                      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$delete']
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
  const mutationDefaults = getDeleteApiRgwAccountsAccountIdRolesRoleNameMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
    >
  >,
) {
  return ['api', '/api/rgw/accounts/:account_id/roles/:role_name/policy', toValue(args)] as const
}

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles[':role_name'].policy.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwAccountsAccountIdRolesRoleNamePolicy<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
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
                    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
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
                    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey>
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
              (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.accounts[':account_id'].roles[':role_name'].policy.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRgwAccountsAccountIdRolesRoleNamePolicyMutationKey() {
  return ['api', '/api/rgw/accounts/:account_id/roles/:role_name/policy', 'POST'] as const
}

export function getPostApiRgwAccountsAccountIdRolesRoleNamePolicyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwAccountsAccountIdRolesRoleNamePolicyMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$post']
      >,
    ) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles[':role_name'].policy.$post(args, options),
      )
    },
  })
}

export function usePostApiRgwAccountsAccountIdRolesRoleNamePolicy<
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
                    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$post']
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
  const mutationDefaults = getPostApiRgwAccountsAccountIdRolesRoleNamePolicyMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
    >
  >,
) {
  return [
    'api',
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    toValue(args),
  ] as const
}

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles[':role_name'].policy[':policy_name'].$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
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
                    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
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
                    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey>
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
              (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.accounts[':account_id'].roles[':role_name'].policy[':policy_name'].$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameMutationKey() {
  return [
    'api',
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    'DELETE',
  ] as const
}

export function getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles[':role_name'].policy[':policy_name'].$delete(
          args,
          options,
        ),
      )
    },
  })
}

export function useDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName<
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
                      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$delete']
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
    getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameMutationOptions<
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

export function getApiRgwBucketQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.$get>>,
) {
  return ['api', '/api/rgw/bucket', toValue(args)] as const
}

export function getApiRgwBucketQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwBucketQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.bucket.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwBucket<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
          >,
          ReturnType<typeof getApiRgwBucketQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwBucketQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.bucket.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRgwBucketMutationKey() {
  return ['api', '/api/rgw/bucket', 'POST'] as const
}

export function getPostApiRgwBucketMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.rgw.bucket.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwBucketMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.bucket.$post>) {
      return parseResponse(client.api.rgw.bucket.$post(args, options))
    },
  })
}

export function usePostApiRgwBucket<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.bucket.$post>,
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
  const mutationDefaults = getPostApiRgwBucketMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwBucketDeleteEncryptionMutationKey() {
  return ['api', '/api/rgw/bucket/deleteEncryption', 'DELETE'] as const
}

export function getDeleteApiRgwBucketDeleteEncryptionMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.bucket.deleteEncryption.$delete>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<typeof client.api.rgw.bucket.deleteEncryption.$delete>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwBucketDeleteEncryptionMutationKey(),
    async mutationFn(
      args: InferRequestType<typeof client.api.rgw.bucket.deleteEncryption.$delete>,
    ) {
      return parseResponse(client.api.rgw.bucket.deleteEncryption.$delete(args, options))
    },
  })
}

export function useDeleteApiRgwBucketDeleteEncryption<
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
                  Awaited<ReturnType<typeof client.api.rgw.bucket.deleteEncryption.$delete>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<typeof client.api.rgw.bucket.deleteEncryption.$delete>,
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
  const mutationDefaults = getDeleteApiRgwBucketDeleteEncryptionMutationOptions<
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

export function getApiRgwBucketGetEncryptionQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.getEncryption.$get>>,
) {
  return ['api', '/api/rgw/bucket/getEncryption', toValue(args)] as const
}

export function getApiRgwBucketGetEncryptionQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.getEncryption.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwBucketGetEncryptionQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.bucket.getEncryption.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwBucketGetEncryption<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.getEncryption.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRgwBucketGetEncryptionQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketGetEncryptionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwBucketGetEncryptionQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.bucket.getEncryption.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwBucketGetEncryptionConfigQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>,
) {
  return ['api', '/api/rgw/bucket/getEncryptionConfig', toValue(args)] as const
}

export function getApiRgwBucketGetEncryptionConfigQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwBucketGetEncryptionConfigQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.bucket.getEncryptionConfig.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwBucketGetEncryptionConfig<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRgwBucketGetEncryptionConfigQueryKey>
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
          Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketGetEncryptionConfigQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwBucketGetEncryptionConfigQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.bucket.getEncryptionConfig.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwBucketLifecycleQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.lifecycle.$get>>,
) {
  return ['api', '/api/rgw/bucket/lifecycle', toValue(args)] as const
}

export function getApiRgwBucketLifecycleQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.lifecycle.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwBucketLifecycleQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.bucket.lifecycle.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwBucketLifecycle<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.lifecycle.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
            >
          >,
          ReturnType<typeof getApiRgwBucketLifecycleQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketLifecycleQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwBucketLifecycleQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.bucket.lifecycle.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwBucketLifecycleMutationKey() {
  return ['api', '/api/rgw/bucket/lifecycle', 'PUT'] as const
}

export function getPutApiRgwBucketLifecycleMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.rgw.bucket.lifecycle.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwBucketLifecycleMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.bucket.lifecycle.$put>) {
      return parseResponse(client.api.rgw.bucket.lifecycle.$put(args, options))
    },
  })
}

export function usePutApiRgwBucketLifecycle<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.bucket.lifecycle.$put>,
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
  const mutationDefaults = getPutApiRgwBucketLifecycleMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwBucketNotificationQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.notification.$get>>,
) {
  return ['api', '/api/rgw/bucket/notification', toValue(args)] as const
}

export function getApiRgwBucketNotificationQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.notification.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwBucketNotificationQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.bucket.notification.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwBucketNotification<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.notification.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRgwBucketNotificationQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketNotificationQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwBucketNotificationQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.bucket.notification.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwBucketNotificationMutationKey() {
  return ['api', '/api/rgw/bucket/notification', 'PUT'] as const
}

export function getPutApiRgwBucketNotificationMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$put>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.rgw.bucket.notification.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwBucketNotificationMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.bucket.notification.$put>) {
      return parseResponse(client.api.rgw.bucket.notification.$put(args, options))
    },
  })
}

export function usePutApiRgwBucketNotification<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.bucket.notification.$put>,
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
  const mutationDefaults = getPutApiRgwBucketNotificationMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwBucketNotificationMutationKey() {
  return ['api', '/api/rgw/bucket/notification', 'DELETE'] as const
}

export function getDeleteApiRgwBucketNotificationMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$delete>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<typeof client.api.rgw.bucket.notification.$delete>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwBucketNotificationMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.bucket.notification.$delete>) {
      return parseResponse(client.api.rgw.bucket.notification.$delete(args, options))
    },
  })
}

export function useDeleteApiRgwBucketNotification<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$delete>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<typeof client.api.rgw.bucket.notification.$delete>,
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
  const mutationDefaults = getDeleteApiRgwBucketNotificationMutationOptions<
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

export function getApiRgwBucketRatelimitQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.ratelimit.$get>>,
) {
  return ['api', '/api/rgw/bucket/ratelimit', toValue(args)] as const
}

export function getApiRgwBucketRatelimitQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.ratelimit.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwBucketRatelimitQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.bucket.ratelimit.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwBucketRatelimit<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.bucket.ratelimit.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
            >
          >,
          ReturnType<typeof getApiRgwBucketRatelimitQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketRatelimitQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwBucketRatelimitQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.bucket.ratelimit.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwBucketSetEncryptionConfigMutationKey() {
  return ['api', '/api/rgw/bucket/setEncryptionConfig', 'PUT'] as const
}

export function getPutApiRgwBucketSetEncryptionConfigMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.bucket.setEncryptionConfig.$put>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.rgw.bucket.setEncryptionConfig.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwBucketSetEncryptionConfigMutationKey(),
    async mutationFn(
      args: InferRequestType<typeof client.api.rgw.bucket.setEncryptionConfig.$put>,
    ) {
      return parseResponse(client.api.rgw.bucket.setEncryptionConfig.$put(args, options))
    },
  })
}

export function usePutApiRgwBucketSetEncryptionConfig<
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
                Awaited<ReturnType<typeof client.api.rgw.bucket.setEncryptionConfig.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.bucket.setEncryptionConfig.$put>,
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
  const mutationDefaults = getPutApiRgwBucketSetEncryptionConfigMutationOptions<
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

export function getApiRgwBucketBucketQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>,
) {
  return ['api', '/api/rgw/bucket/:bucket', toValue(args)] as const
}

export function getApiRgwBucketBucketQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwBucketBucketQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.bucket[':bucket'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwBucketBucket<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwBucketBucketQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketBucketQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwBucketBucketQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.bucket[':bucket'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwBucketBucketMutationKey() {
  return ['api', '/api/rgw/bucket/:bucket', 'PUT'] as const
}

export function getPutApiRgwBucketBucketMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwBucketBucketMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$put']>) {
      return parseResponse(client.api.rgw.bucket[':bucket'].$put(args, options))
    },
  })
}

export function usePutApiRgwBucketBucket<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$put']>,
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
  const mutationDefaults = getPutApiRgwBucketBucketMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwBucketBucketMutationKey() {
  return ['api', '/api/rgw/bucket/:bucket', 'DELETE'] as const
}

export function getDeleteApiRgwBucketBucketMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwBucketBucketMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$delete']>) {
      return parseResponse(client.api.rgw.bucket[':bucket'].$delete(args, options))
    },
  })
}

export function useDeleteApiRgwBucketBucket<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$delete']>,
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
  const mutationDefaults = getDeleteApiRgwBucketBucketMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwBucketUidRatelimitQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>
  >,
) {
  return ['api', '/api/rgw/bucket/:uid/ratelimit', toValue(args)] as const
}

export function getApiRgwBucketUidRatelimitQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwBucketUidRatelimitQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.bucket[':uid'].ratelimit.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwBucketUidRatelimit<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwBucketUidRatelimitQueryKey>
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
          Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketUidRatelimitQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwBucketUidRatelimitQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.bucket[':uid'].ratelimit.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwBucketUidRatelimitMutationKey() {
  return ['api', '/api/rgw/bucket/:uid/ratelimit', 'PUT'] as const
}

export function getPutApiRgwBucketUidRatelimitMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwBucketUidRatelimitMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$put']>,
    ) {
      return parseResponse(client.api.rgw.bucket[':uid'].ratelimit.$put(args, options))
    },
  })
}

export function usePutApiRgwBucketUidRatelimit<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$put']>,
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
  const mutationDefaults = getPutApiRgwBucketUidRatelimitMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwDaemonQueryKey() {
  return ['api', '/api/rgw/daemon'] as const
}

export function getApiRgwDaemonQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiRgwDaemonQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.daemon.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiRgwDaemon<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
          >,
          ReturnType<typeof getApiRgwDaemonQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwDaemonQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiRgwDaemonQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.daemon.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwDaemonSetMultisiteConfigMutationKey() {
  return ['api', '/api/rgw/daemon/set_multisite_config', 'PUT'] as const
}

export function getPutApiRgwDaemonSetMultisiteConfigMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.daemon.set_multisite_config.$put>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.rgw.daemon.set_multisite_config.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwDaemonSetMultisiteConfigMutationKey(),
    async mutationFn(
      args: InferRequestType<typeof client.api.rgw.daemon.set_multisite_config.$put>,
    ) {
      return parseResponse(client.api.rgw.daemon.set_multisite_config.$put(args, options))
    },
  })
}

export function usePutApiRgwDaemonSetMultisiteConfig<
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
                Awaited<ReturnType<typeof client.api.rgw.daemon.set_multisite_config.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.daemon.set_multisite_config.$put>,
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
  const mutationDefaults = getPutApiRgwDaemonSetMultisiteConfigMutationOptions<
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

export function getApiRgwDaemonSvcIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>,
) {
  return ['api', '/api/rgw/daemon/:svc_id', toValue(args)] as const
}

export function getApiRgwDaemonSvcIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwDaemonSvcIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.daemon[':svc_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwDaemonSvcId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwDaemonSvcIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwDaemonSvcIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwDaemonSvcIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.daemon[':svc_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwMultisiteSyncFlowMutationKey() {
  return ['api', '/api/rgw/multisite/sync-flow', 'PUT'] as const
}

export function getPutApiRgwMultisiteSyncFlowMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.multisite)['sync-flow']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwMultisiteSyncFlowMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.multisite)['sync-flow']['$put']>,
    ) {
      return parseResponse(client.api.rgw.multisite['sync-flow'].$put(args, options))
    },
  })
}

export function usePutApiRgwMultisiteSyncFlow<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.multisite)['sync-flow']['$put']>,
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
  const mutationDefaults = getPutApiRgwMultisiteSyncFlowMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdMutationKey() {
  return ['api', '/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id', 'DELETE'] as const
}

export function getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.rgw.multisite)['sync-flow'][':flow_id'][':flow_type'][':group_id']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.rgw.multisite)['sync-flow'][':flow_id'][':flow_type'][':group_id']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.rgw.multisite)['sync-flow'][':flow_id'][':flow_type'][':group_id']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.rgw.multisite['sync-flow'][':flow_id'][':flow_type'][':group_id'].$delete(
          args,
          options,
        ),
      )
    },
  })
}

export function useDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId<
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
                      (typeof client.api.rgw.multisite)['sync-flow'][':flow_id'][':flow_type'][':group_id']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.rgw.multisite)['sync-flow'][':flow_id'][':flow_type'][':group_id']['$delete']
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
  const mutationDefaults = getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdMutationOptions<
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

export function getPutApiRgwMultisiteSyncPipeMutationKey() {
  return ['api', '/api/rgw/multisite/sync-pipe', 'PUT'] as const
}

export function getPutApiRgwMultisiteSyncPipeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.multisite)['sync-pipe']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwMultisiteSyncPipeMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.multisite)['sync-pipe']['$put']>,
    ) {
      return parseResponse(client.api.rgw.multisite['sync-pipe'].$put(args, options))
    },
  })
}

export function usePutApiRgwMultisiteSyncPipe<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.multisite)['sync-pipe']['$put']>,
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
  const mutationDefaults = getPutApiRgwMultisiteSyncPipeMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdMutationKey() {
  return ['api', '/api/rgw/multisite/sync-pipe/:group_id/:pipe_id', 'DELETE'] as const
}

export function getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.rgw.multisite)['sync-pipe'][':group_id'][':pipe_id']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.rgw.multisite)['sync-pipe'][':group_id'][':pipe_id']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.rgw.multisite)['sync-pipe'][':group_id'][':pipe_id']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.rgw.multisite['sync-pipe'][':group_id'][':pipe_id'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiRgwMultisiteSyncPipeGroupIdPipeId<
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
                      (typeof client.api.rgw.multisite)['sync-pipe'][':group_id'][':pipe_id']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.rgw.multisite)['sync-pipe'][':group_id'][':pipe_id']['$delete']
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
  const mutationDefaults = getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdMutationOptions<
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

export function getApiRgwMultisiteSyncPolicyQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>
  >,
) {
  return ['api', '/api/rgw/multisite/sync-policy', toValue(args)] as const
}

export function getApiRgwMultisiteSyncPolicyQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwMultisiteSyncPolicyQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.multisite['sync-policy'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwMultisiteSyncPolicy<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwMultisiteSyncPolicyQueryKey>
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
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwMultisiteSyncPolicyQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwMultisiteSyncPolicyQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.multisite['sync-policy'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwMultisiteSyncPolicyGroupMutationKey() {
  return ['api', '/api/rgw/multisite/sync-policy-group', 'PUT'] as const
}

export function getPutApiRgwMultisiteSyncPolicyGroupMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwMultisiteSyncPolicyGroupMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>,
    ) {
      return parseResponse(client.api.rgw.multisite['sync-policy-group'].$put(args, options))
    },
  })
}

export function usePutApiRgwMultisiteSyncPolicyGroup<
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
                Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>,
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
  const mutationDefaults = getPutApiRgwMultisiteSyncPolicyGroupMutationOptions<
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

export function getPostApiRgwMultisiteSyncPolicyGroupMutationKey() {
  return ['api', '/api/rgw/multisite/sync-policy-group', 'POST'] as const
}

export function getPostApiRgwMultisiteSyncPolicyGroupMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwMultisiteSyncPolicyGroupMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>,
    ) {
      return parseResponse(client.api.rgw.multisite['sync-policy-group'].$post(args, options))
    },
  })
}

export function usePostApiRgwMultisiteSyncPolicyGroup<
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
                Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>,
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
  const mutationDefaults = getPostApiRgwMultisiteSyncPolicyGroupMutationOptions<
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

export function getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']>
  >,
) {
  return ['api', '/api/rgw/multisite/sync-policy-group/:group_id', toValue(args)] as const
}

export function getApiRgwMultisiteSyncPolicyGroupGroupIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.multisite['sync-policy-group'][':group_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwMultisiteSyncPolicyGroupGroupId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']>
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
                    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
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
                    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey>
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
            ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.multisite['sync-policy-group'][':group_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdMutationKey() {
  return ['api', '/api/rgw/multisite/sync-policy-group/:group_id', 'DELETE'] as const
}

export function getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.rgw.multisite['sync-policy-group'][':group_id'].$delete(args, options),
      )
    },
  })
}

export function useDeleteApiRgwMultisiteSyncPolicyGroupGroupId<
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
                      (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$delete']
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
  const mutationDefaults = getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdMutationOptions<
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

export function getApiRgwMultisiteSyncStatusQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.multisite.sync_status.$get>>,
) {
  return ['api', '/api/rgw/multisite/sync_status', toValue(args)] as const
}

export function getApiRgwMultisiteSyncStatusQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.multisite.sync_status.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwMultisiteSyncStatusQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.multisite.sync_status.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwMultisiteSyncStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.multisite.sync_status.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRgwMultisiteSyncStatusQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwMultisiteSyncStatusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwMultisiteSyncStatusQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.multisite.sync_status.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwRealmQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.realm.$get>>,
) {
  return ['api', '/api/rgw/realm', toValue(args)] as const
}

export function getApiRgwRealmQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.realm.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwRealmQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.realm.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwRealm<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.realm.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
          >,
          ReturnType<typeof getApiRgwRealmQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwRealmQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwRealmQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.realm.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRgwRealmMutationKey() {
  return ['api', '/api/rgw/realm', 'POST'] as const
}

export function getPostApiRgwRealmMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.rgw.realm.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwRealmMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.realm.$post>) {
      return parseResponse(client.api.rgw.realm.$post(args, options))
    },
  })
}

export function usePostApiRgwRealm<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.rgw.realm.$post>,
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
  const mutationDefaults = getPostApiRgwRealmMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRgwRealmGetAllRealmsInfoQueryKey() {
  return ['api', '/api/rgw/realm/get_all_realms_info'] as const
}

export function getApiRgwRealmGetAllRealmsInfoQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiRgwRealmGetAllRealmsInfoQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.realm.get_all_realms_info.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwRealmGetAllRealmsInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
      >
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
                Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRgwRealmGetAllRealmsInfoQueryKey>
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
          Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwRealmGetAllRealmsInfoQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiRgwRealmGetAllRealmsInfoQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.realm.get_all_realms_info.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwRealmGetRealmTokensQueryKey() {
  return ['api', '/api/rgw/realm/get_realm_tokens'] as const
}

export function getApiRgwRealmGetRealmTokensQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiRgwRealmGetRealmTokensQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.realm.get_realm_tokens.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwRealmGetRealmTokens<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>>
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
                Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRgwRealmGetRealmTokensQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwRealmGetRealmTokensQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiRgwRealmGetRealmTokensQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.realm.get_realm_tokens.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRgwRealmImportRealmTokenMutationKey() {
  return ['api', '/api/rgw/realm/import_realm_token', 'POST'] as const
}

export function getPostApiRgwRealmImportRealmTokenMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.realm.import_realm_token.$post>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.rgw.realm.import_realm_token.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwRealmImportRealmTokenMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.realm.import_realm_token.$post>) {
      return parseResponse(client.api.rgw.realm.import_realm_token.$post(args, options))
    },
  })
}

export function usePostApiRgwRealmImportRealmToken<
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
                Awaited<ReturnType<typeof client.api.rgw.realm.import_realm_token.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.realm.import_realm_token.$post>,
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
  const mutationDefaults = getPostApiRgwRealmImportRealmTokenMutationOptions<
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

export function getApiRgwRealmRealmNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>,
) {
  return ['api', '/api/rgw/realm/:realm_name', toValue(args)] as const
}

export function getApiRgwRealmRealmNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwRealmRealmNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.realm[':realm_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwRealmRealmName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwRealmRealmNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwRealmRealmNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwRealmRealmNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.realm[':realm_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwRealmRealmNameMutationKey() {
  return ['api', '/api/rgw/realm/:realm_name', 'PUT'] as const
}

export function getPutApiRgwRealmRealmNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwRealmRealmNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$put']>) {
      return parseResponse(client.api.rgw.realm[':realm_name'].$put(args, options))
    },
  })
}

export function usePutApiRgwRealmRealmName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$put']>,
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
  const mutationDefaults = getPutApiRgwRealmRealmNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwRealmRealmNameMutationKey() {
  return ['api', '/api/rgw/realm/:realm_name', 'DELETE'] as const
}

export function getDeleteApiRgwRealmRealmNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwRealmRealmNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$delete']>,
    ) {
      return parseResponse(client.api.rgw.realm[':realm_name'].$delete(args, options))
    },
  })
}

export function useDeleteApiRgwRealmRealmName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$delete']>,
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
  const mutationDefaults = getDeleteApiRgwRealmRealmNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwSiteQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.site.$get>>,
) {
  return ['api', '/api/rgw/site', toValue(args)] as const
}

export function getApiRgwSiteQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.site.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwSiteQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.site.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiRgwSite<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.site.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>
          >,
          ReturnType<typeof getApiRgwSiteQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiRgwSiteQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwSiteQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.site.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwTopicQueryKey() {
  return ['api', '/api/rgw/topic'] as const
}

export function getApiRgwTopicQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiRgwTopicQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.topic.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiRgwTopic<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
          >,
          ReturnType<typeof getApiRgwTopicQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwTopicQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiRgwTopicQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.topic.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRgwTopicMutationKey() {
  return ['api', '/api/rgw/topic', 'POST'] as const
}

export function getPostApiRgwTopicMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.rgw.topic.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwTopicMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.topic.$post>) {
      return parseResponse(client.api.rgw.topic.$post(args, options))
    },
  })
}

export function usePostApiRgwTopic<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.rgw.topic.$post>,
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
  const mutationDefaults = getPostApiRgwTopicMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRgwTopicKeyQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.topic)[':key']['$get']>>,
) {
  return ['api', '/api/rgw/topic/:key', toValue(args)] as const
}

export function getApiRgwTopicKeyQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.topic)[':key']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwTopicKeyQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.topic[':key'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwTopicKey<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.topic)[':key']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwTopicKeyQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwTopicKeyQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwTopicKeyQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.topic[':key'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiRgwTopicKeyMutationKey() {
  return ['api', '/api/rgw/topic/:key', 'DELETE'] as const
}

export function getDeleteApiRgwTopicKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.rgw.topic)[':key']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwTopicKeyMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.rgw.topic)[':key']['$delete']>) {
      return parseResponse(client.api.rgw.topic[':key'].$delete(args, options))
    },
  })
}

export function useDeleteApiRgwTopicKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.rgw.topic)[':key']['$delete']>,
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
  const mutationDefaults = getDeleteApiRgwTopicKeyMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwUserQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.user.$get>>,
) {
  return ['api', '/api/rgw/user', toValue(args)] as const
}

export function getApiRgwUserQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.user.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwUserQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.user.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiRgwUser<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.user.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>
          >,
          ReturnType<typeof getApiRgwUserQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiRgwUserQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwUserQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.user.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRgwUserMutationKey() {
  return ['api', '/api/rgw/user', 'POST'] as const
}

export function getPostApiRgwUserMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.rgw.user.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwUserMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.user.$post>) {
      return parseResponse(client.api.rgw.user.$post(args, options))
    },
  })
}

export function usePostApiRgwUser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.rgw.user.$post>,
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
  const mutationDefaults = getPostApiRgwUserMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRgwUserGetEmailsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.user.get_emails.$get>>,
) {
  return ['api', '/api/rgw/user/get_emails', toValue(args)] as const
}

export function getApiRgwUserGetEmailsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.user.get_emails.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwUserGetEmailsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.user.get_emails.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwUserGetEmails<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.user.get_emails.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
            >
          >,
          ReturnType<typeof getApiRgwUserGetEmailsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwUserGetEmailsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwUserGetEmailsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.user.get_emails.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwUserRatelimitQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.user.ratelimit.$get>>,
) {
  return ['api', '/api/rgw/user/ratelimit', toValue(args)] as const
}

export function getApiRgwUserRatelimitQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.user.ratelimit.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwUserRatelimitQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.user.ratelimit.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwUserRatelimit<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.user.ratelimit.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>
            >
          >,
          ReturnType<typeof getApiRgwUserRatelimitQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwUserRatelimitQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwUserRatelimitQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.user.ratelimit.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwUserUidQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.user)[':uid']['$get']>>,
) {
  return ['api', '/api/rgw/user/:uid', toValue(args)] as const
}

export function getApiRgwUserUidQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.user)[':uid']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwUserUidQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.user[':uid'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwUserUid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.user)[':uid']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwUserUidQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwUserUidQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwUserUidQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.user[':uid'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwUserUidMutationKey() {
  return ['api', '/api/rgw/user/:uid', 'PUT'] as const
}

export function getPutApiRgwUserUidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwUserUidMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.rgw.user)[':uid']['$put']>) {
      return parseResponse(client.api.rgw.user[':uid'].$put(args, options))
    },
  })
}

export function usePutApiRgwUserUid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.user)[':uid']['$put']>,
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
  const mutationDefaults = getPutApiRgwUserUidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwUserUidMutationKey() {
  return ['api', '/api/rgw/user/:uid', 'DELETE'] as const
}

export function getDeleteApiRgwUserUidMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwUserUidMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.rgw.user)[':uid']['$delete']>) {
      return parseResponse(client.api.rgw.user[':uid'].$delete(args, options))
    },
  })
}

export function useDeleteApiRgwUserUid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.rgw.user)[':uid']['$delete']>,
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
  const mutationDefaults = getDeleteApiRgwUserUidMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiRgwUserUidCapabilityMutationKey() {
  return ['api', '/api/rgw/user/:uid/capability', 'POST'] as const
}

export function getPostApiRgwUserUidCapabilityMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['capability']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwUserUidCapabilityMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$post']>,
    ) {
      return parseResponse(client.api.rgw.user[':uid'].capability.$post(args, options))
    },
  })
}

export function usePostApiRgwUserUidCapability<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['capability']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$post']>,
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
  const mutationDefaults = getPostApiRgwUserUidCapabilityMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwUserUidCapabilityMutationKey() {
  return ['api', '/api/rgw/user/:uid/capability', 'DELETE'] as const
}

export function getDeleteApiRgwUserUidCapabilityMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['capability']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwUserUidCapabilityMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$delete']>,
    ) {
      return parseResponse(client.api.rgw.user[':uid'].capability.$delete(args, options))
    },
  })
}

export function useDeleteApiRgwUserUidCapability<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['capability']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$delete']>,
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
  const mutationDefaults = getDeleteApiRgwUserUidCapabilityMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiRgwUserUidKeyMutationKey() {
  return ['api', '/api/rgw/user/:uid/key', 'POST'] as const
}

export function getPostApiRgwUserUidKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['key']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwUserUidKeyMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$post']>) {
      return parseResponse(client.api.rgw.user[':uid'].key.$post(args, options))
    },
  })
}

export function usePostApiRgwUserUidKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['key']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$post']>,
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
  const mutationDefaults = getPostApiRgwUserUidKeyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwUserUidKeyMutationKey() {
  return ['api', '/api/rgw/user/:uid/key', 'DELETE'] as const
}

export function getDeleteApiRgwUserUidKeyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['key']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwUserUidKeyMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$delete']>,
    ) {
      return parseResponse(client.api.rgw.user[':uid'].key.$delete(args, options))
    },
  })
}

export function useDeleteApiRgwUserUidKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['key']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$delete']>,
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
  const mutationDefaults = getDeleteApiRgwUserUidKeyMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwUserUidQuotaQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>,
) {
  return ['api', '/api/rgw/user/:uid/quota', toValue(args)] as const
}

export function getApiRgwUserUidQuotaQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwUserUidQuotaQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.user[':uid'].quota.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwUserUidQuota<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwUserUidQuotaQueryKey>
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
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwUserUidQuotaQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwUserUidQuotaQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.user[':uid'].quota.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwUserUidQuotaMutationKey() {
  return ['api', '/api/rgw/user/:uid/quota', 'PUT'] as const
}

export function getPutApiRgwUserUidQuotaMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwUserUidQuotaMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$put']>,
    ) {
      return parseResponse(client.api.rgw.user[':uid'].quota.$put(args, options))
    },
  })
}

export function usePutApiRgwUserUidQuota<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$put']>,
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
  const mutationDefaults = getPutApiRgwUserUidQuotaMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwUserUidRatelimitQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>
  >,
) {
  return ['api', '/api/rgw/user/:uid/ratelimit', toValue(args)] as const
}

export function getApiRgwUserUidRatelimitQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwUserUidRatelimitQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.user[':uid'].ratelimit.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwUserUidRatelimit<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwUserUidRatelimitQueryKey>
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
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwUserUidRatelimitQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwUserUidRatelimitQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.user[':uid'].ratelimit.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwUserUidRatelimitMutationKey() {
  return ['api', '/api/rgw/user/:uid/ratelimit', 'PUT'] as const
}

export function getPutApiRgwUserUidRatelimitMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwUserUidRatelimitMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$put']>,
    ) {
      return parseResponse(client.api.rgw.user[':uid'].ratelimit.$put(args, options))
    },
  })
}

export function usePutApiRgwUserUidRatelimit<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$put']>,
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
  const mutationDefaults = getPutApiRgwUserUidRatelimitMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiRgwUserUidSubuserMutationKey() {
  return ['api', '/api/rgw/user/:uid/subuser', 'POST'] as const
}

export function getPostApiRgwUserUidSubuserMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['subuser']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['subuser']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwUserUidSubuserMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.user)[':uid']['subuser']['$post']>,
    ) {
      return parseResponse(client.api.rgw.user[':uid'].subuser.$post(args, options))
    },
  })
}

export function usePostApiRgwUserUidSubuser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['subuser']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.user)[':uid']['subuser']['$post']>,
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
  const mutationDefaults = getPostApiRgwUserUidSubuserMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwUserUidSubuserSubuserMutationKey() {
  return ['api', '/api/rgw/user/:uid/subuser/:subuser', 'DELETE'] as const
}

export function getDeleteApiRgwUserUidSubuserSubuserMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.rgw.user)[':uid']['subuser'][':subuser']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['subuser'][':subuser']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwUserUidSubuserSubuserMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.rgw.user)[':uid']['subuser'][':subuser']['$delete']
      >,
    ) {
      return parseResponse(client.api.rgw.user[':uid'].subuser[':subuser'].$delete(args, options))
    },
  })
}

export function useDeleteApiRgwUserUidSubuserSubuser<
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
                      (typeof client.api.rgw.user)[':uid']['subuser'][':subuser']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.rgw.user)[':uid']['subuser'][':subuser']['$delete']>,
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
  const mutationDefaults = getDeleteApiRgwUserUidSubuserSubuserMutationOptions<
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

export function getApiRgwZoneQueryKey() {
  return ['api', '/api/rgw/zone'] as const
}

export function getApiRgwZoneQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiRgwZoneQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.zone.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiRgwZone<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>
          >,
          ReturnType<typeof getApiRgwZoneQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiRgwZoneQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.zone.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRgwZoneMutationKey() {
  return ['api', '/api/rgw/zone', 'POST'] as const
}

export function getPostApiRgwZoneMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.rgw.zone.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwZoneMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.zone.$post>) {
      return parseResponse(client.api.rgw.zone.$post(args, options))
    },
  })
}

export function usePostApiRgwZone<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.rgw.zone.$post>,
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
  const mutationDefaults = getPostApiRgwZoneMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiRgwZoneCreateSystemUserMutationKey() {
  return ['api', '/api/rgw/zone/create_system_user', 'PUT'] as const
}

export function getPutApiRgwZoneCreateSystemUserMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.zone.create_system_user.$put>>
        >
      >
    >,
    TError,
    InferRequestType<typeof client.api.rgw.zone.create_system_user.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwZoneCreateSystemUserMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.zone.create_system_user.$put>) {
      return parseResponse(client.api.rgw.zone.create_system_user.$put(args, options))
    },
  })
}

export function usePutApiRgwZoneCreateSystemUser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.zone.create_system_user.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.zone.create_system_user.$put>,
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
  const mutationDefaults = getPutApiRgwZoneCreateSystemUserMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwZoneGetAllZonesInfoQueryKey() {
  return ['api', '/api/rgw/zone/get_all_zones_info'] as const
}

export function getApiRgwZoneGetAllZonesInfoQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiRgwZoneGetAllZonesInfoQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.zone.get_all_zones_info.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwZoneGetAllZonesInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>>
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
                Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRgwZoneGetAllZonesInfoQueryKey>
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
          Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneGetAllZonesInfoQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiRgwZoneGetAllZonesInfoQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.zone.get_all_zones_info.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwZoneGetPoolNamesQueryKey() {
  return ['api', '/api/rgw/zone/get_pool_names'] as const
}

export function getApiRgwZoneGetPoolNamesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiRgwZoneGetPoolNamesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.zone.get_pool_names.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwZoneGetPoolNames<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>>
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
                Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRgwZoneGetPoolNamesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneGetPoolNamesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiRgwZoneGetPoolNamesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.zone.get_pool_names.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwZoneGetUserListQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.zone.get_user_list.$get>>,
) {
  return ['api', '/api/rgw/zone/get_user_list', toValue(args)] as const
}

export function getApiRgwZoneGetUserListQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.zone.get_user_list.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwZoneGetUserListQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.zone.get_user_list.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwZoneGetUserList<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.rgw.zone.get_user_list.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRgwZoneGetUserListQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneGetUserListQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwZoneGetUserListQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.zone.get_user_list.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwZoneStorageClassMutationKey() {
  return ['api', '/api/rgw/zone/storage-class', 'PUT'] as const
}

export function getPutApiRgwZoneStorageClassMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwZoneStorageClassMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$put']>,
    ) {
      return parseResponse(client.api.rgw.zone['storage-class'].$put(args, options))
    },
  })
}

export function usePutApiRgwZoneStorageClass<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$put']>,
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
  const mutationDefaults = getPutApiRgwZoneStorageClassMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiRgwZoneStorageClassMutationKey() {
  return ['api', '/api/rgw/zone/storage-class', 'POST'] as const
}

export function getPostApiRgwZoneStorageClassMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwZoneStorageClassMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$post']>,
    ) {
      return parseResponse(client.api.rgw.zone['storage-class'].$post(args, options))
    },
  })
}

export function usePostApiRgwZoneStorageClass<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$post']>,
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
  const mutationDefaults = getPostApiRgwZoneStorageClassMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwZoneZoneNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>,
) {
  return ['api', '/api/rgw/zone/:zone_name', toValue(args)] as const
}

export function getApiRgwZoneZoneNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwZoneZoneNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.zone[':zone_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwZoneZoneName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwZoneZoneNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneZoneNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwZoneZoneNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.zone[':zone_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwZoneZoneNameMutationKey() {
  return ['api', '/api/rgw/zone/:zone_name', 'PUT'] as const
}

export function getPutApiRgwZoneZoneNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwZoneZoneNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$put']>) {
      return parseResponse(client.api.rgw.zone[':zone_name'].$put(args, options))
    },
  })
}

export function usePutApiRgwZoneZoneName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$put']>,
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
  const mutationDefaults = getPutApiRgwZoneZoneNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiRgwZoneZoneNameMutationKey() {
  return ['api', '/api/rgw/zone/:zone_name', 'DELETE'] as const
}

export function getDeleteApiRgwZoneZoneNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwZoneZoneNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$delete']>,
    ) {
      return parseResponse(client.api.rgw.zone[':zone_name'].$delete(args, options))
    },
  })
}

export function useDeleteApiRgwZoneZoneName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$delete']>,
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
  const mutationDefaults = getDeleteApiRgwZoneZoneNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwZonegroupQueryKey() {
  return ['api', '/api/rgw/zonegroup'] as const
}

export function getApiRgwZonegroupQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiRgwZonegroupQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.zonegroup.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwZonegroup<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>
            >
          >,
          ReturnType<typeof getApiRgwZonegroupQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZonegroupQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiRgwZonegroupQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.zonegroup.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRgwZonegroupMutationKey() {
  return ['api', '/api/rgw/zonegroup', 'POST'] as const
}

export function getPostApiRgwZonegroupMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.rgw.zonegroup.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwZonegroupMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.rgw.zonegroup.$post>) {
      return parseResponse(client.api.rgw.zonegroup.$post(args, options))
    },
  })
}

export function usePostApiRgwZonegroup<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.zonegroup.$post>,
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
  const mutationDefaults = getPostApiRgwZonegroupMutationOptions<TError, TOnMutateResult>(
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

export function getApiRgwZonegroupGetAllZonegroupsInfoQueryKey() {
  return ['api', '/api/rgw/zonegroup/get_all_zonegroups_info'] as const
}

export function getApiRgwZonegroupGetAllZonegroupsInfoQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiRgwZonegroupGetAllZonegroupsInfoQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.zonegroup.get_all_zonegroups_info.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwZonegroupGetAllZonegroupsInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
      >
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
                Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
              >
            >
          >,
          ReturnType<typeof getApiRgwZonegroupGetAllZonegroupsInfoQueryKey>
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
          Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZonegroupGetAllZonegroupsInfoQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiRgwZonegroupGetAllZonegroupsInfoQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.zonegroup.get_all_zonegroups_info.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
    >
  >,
) {
  return [
    'api',
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id',
    toValue(args),
  ] as const
}

export function getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() =>
      getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey(args),
    ),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.zonegroup.get_placement_target_by_placement_id[':placement_id'].$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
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
                    (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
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
                    (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey>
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
              (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.zonegroup.get_placement_target_by_placement_id[':placement_id'].$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwZonegroupStorageClassMutationKey() {
  return ['api', '/api/rgw/zonegroup/storage-class', 'PUT'] as const
}

export function getPutApiRgwZonegroupStorageClassMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwZonegroupStorageClassMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']>,
    ) {
      return parseResponse(client.api.rgw.zonegroup['storage-class'].$put(args, options))
    },
  })
}

export function usePutApiRgwZonegroupStorageClass<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']>,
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
  const mutationDefaults = getPutApiRgwZonegroupStorageClassMutationOptions<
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

export function getPostApiRgwZonegroupStorageClassMutationKey() {
  return ['api', '/api/rgw/zonegroup/storage-class', 'POST'] as const
}

export function getPostApiRgwZonegroupStorageClassMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRgwZonegroupStorageClassMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']>,
    ) {
      return parseResponse(client.api.rgw.zonegroup['storage-class'].$post(args, options))
    },
  })
}

export function usePostApiRgwZonegroupStorageClass<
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
                Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']>,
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
  const mutationDefaults = getPostApiRgwZonegroupStorageClassMutationOptions<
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

export function getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassMutationKey() {
  return ['api', '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class', 'DELETE'] as const
}

export function getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.api.rgw.zonegroup)['storage-class'][':placement_id'][':storage_class']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.api.rgw.zonegroup)['storage-class'][':placement_id'][':storage_class']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.api.rgw.zonegroup)['storage-class'][':placement_id'][':storage_class']['$delete']
      >,
    ) {
      return parseResponse(
        client.api.rgw.zonegroup['storage-class'][':placement_id'][':storage_class'].$delete(
          args,
          options,
        ),
      )
    },
  })
}

export function useDeleteApiRgwZonegroupStorageClassPlacementIdStorageClass<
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
                      (typeof client.api.rgw.zonegroup)['storage-class'][':placement_id'][':storage_class']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.api.rgw.zonegroup)['storage-class'][':placement_id'][':storage_class']['$delete']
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
    getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassMutationOptions<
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

export function getApiRgwZonegroupZonegroupNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>
  >,
) {
  return ['api', '/api/rgw/zonegroup/:zonegroup_name', toValue(args)] as const
}

export function getApiRgwZonegroupZonegroupNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRgwZonegroupZonegroupNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.rgw.zonegroup[':zonegroup_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRgwZonegroupZonegroupName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiRgwZonegroupZonegroupNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZonegroupZonegroupNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRgwZonegroupZonegroupNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.rgw.zonegroup[':zonegroup_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRgwZonegroupZonegroupNameMutationKey() {
  return ['api', '/api/rgw/zonegroup/:zonegroup_name', 'PUT'] as const
}

export function getPutApiRgwZonegroupZonegroupNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRgwZonegroupZonegroupNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']>,
    ) {
      return parseResponse(client.api.rgw.zonegroup[':zonegroup_name'].$put(args, options))
    },
  })
}

export function usePutApiRgwZonegroupZonegroupName<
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
                Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']>,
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
  const mutationDefaults = getPutApiRgwZonegroupZonegroupNameMutationOptions<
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

export function getDeleteApiRgwZonegroupZonegroupNameMutationKey() {
  return ['api', '/api/rgw/zonegroup/:zonegroup_name', 'DELETE'] as const
}

export function getDeleteApiRgwZonegroupZonegroupNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRgwZonegroupZonegroupNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$delete']>,
    ) {
      return parseResponse(client.api.rgw.zonegroup[':zonegroup_name'].$delete(args, options))
    },
  })
}

export function useDeleteApiRgwZonegroupZonegroupName<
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
                    ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$delete']>,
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
  const mutationDefaults = getDeleteApiRgwZonegroupZonegroupNameMutationOptions<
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

export function getApiRoleQueryKey() {
  return ['api', '/api/role'] as const
}

export function getApiRoleQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiRoleQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.role.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiRole<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>
          >,
          ReturnType<typeof getApiRoleQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiRoleQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiRoleQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.role.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiRoleMutationKey() {
  return ['api', '/api/role', 'POST'] as const
}

export function getPostApiRoleMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.role.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRoleMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.role.$post>) {
      return parseResponse(client.api.role.$post(args, options))
    },
  })
}

export function usePostApiRole<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.role.$post>,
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
  const mutationDefaults = getPostApiRoleMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRoleNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.role)[':name']['$get']>>,
) {
  return ['api', '/api/role/:name', toValue(args)] as const
}

export function getApiRoleNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.role)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiRoleNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.role[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiRoleName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.role)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>
            >
          >,
          ReturnType<typeof getApiRoleNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRoleNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRoleNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.role[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiRoleNameMutationKey() {
  return ['api', '/api/role/:name', 'PUT'] as const
}

export function getPutApiRoleNameMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.role)[':name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiRoleNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.role)[':name']['$put']>) {
      return parseResponse(client.api.role[':name'].$put(args, options))
    },
  })
}

export function usePutApiRoleName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.api.role)[':name']['$put']>,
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
  const mutationDefaults = getPutApiRoleNameMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiRoleNameMutationKey() {
  return ['api', '/api/role/:name', 'DELETE'] as const
}

export function getDeleteApiRoleNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$delete']>>>
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.role)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRoleNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.role)[':name']['$delete']>) {
      return parseResponse(client.api.role[':name'].$delete(args, options))
    },
  })
}

export function useDeleteApiRoleName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.role)[':name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.role)[':name']['$delete']>,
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
  const mutationDefaults = getDeleteApiRoleNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiRoleNameCloneMutationKey() {
  return ['api', '/api/role/:name/clone', 'POST'] as const
}

export function getPostApiRoleNameCloneMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.role)[':name']['clone']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.role)[':name']['clone']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiRoleNameCloneMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.role)[':name']['clone']['$post']>) {
      return parseResponse(client.api.role[':name'].clone.$post(args, options))
    },
  })
}

export function usePostApiRoleNameClone<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.role)[':name']['clone']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.role)[':name']['clone']['$post']>,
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
  const mutationDefaults = getPostApiRoleNameCloneMutationOptions<TError, TOnMutateResult>(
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

export function getApiServiceQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.service.$get>>,
) {
  return ['api', '/api/service', toValue(args)] as const
}

export function getApiServiceQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.service.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiServiceQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.service.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiService<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.service.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>
          >,
          ReturnType<typeof getApiServiceQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiServiceQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServiceQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.service.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiServiceMutationKey() {
  return ['api', '/api/service', 'POST'] as const
}

export function getPostApiServiceMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.service.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiServiceMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.service.$post>) {
      return parseResponse(client.api.service.$post(args, options))
    },
  })
}

export function usePostApiService<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.service.$post>,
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
  const mutationDefaults = getPostApiServiceMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiServiceCertificateQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.service.certificate.$get>>,
) {
  return ['api', '/api/service/certificate', toValue(args)] as const
}

export function getApiServiceCertificateQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.service.certificate.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiServiceCertificateQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.service.certificate.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiServiceCertificate<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.service.certificate.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
            >
          >,
          ReturnType<typeof getApiServiceCertificateQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiServiceCertificateQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServiceCertificateQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.service.certificate.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiServiceCertificateRootCaQueryKey() {
  return ['api', '/api/service/certificate/root-ca'] as const
}

export function getApiServiceCertificateRootCaQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiServiceCertificateRootCaQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.service.certificate['root-ca'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiServiceCertificateRootCa<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
      >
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
                Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiServiceCertificateRootCaQueryKey>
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
          Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiServiceCertificateRootCaQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiServiceCertificateRootCaQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.service.certificate['root-ca'].$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiServiceCertificateServiceNameQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.service.certificate)[':service_name']['$get']>
  >,
) {
  return ['api', '/api/service/certificate/:service_name', toValue(args)] as const
}

export function getApiServiceCertificateServiceNameQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.service.certificate)[':service_name']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiServiceCertificateServiceNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.service.certificate[':service_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiServiceCertificateServiceName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service.certificate)[':service_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.service.certificate)[':service_name']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.service.certificate)[':service_name']['$get']>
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
                  ReturnType<(typeof client.api.service.certificate)[':service_name']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiServiceCertificateServiceNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.service.certificate)[':service_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiServiceCertificateServiceNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServiceCertificateServiceNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.service.certificate[':service_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiServiceKnownTypesQueryKey() {
  return ['api', '/api/service/known_types'] as const
}

export function getApiServiceKnownTypesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiServiceKnownTypesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.service.known_types.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiServiceKnownTypes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
            >
          >,
          ReturnType<typeof getApiServiceKnownTypesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiServiceKnownTypesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiServiceKnownTypesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.service.known_types.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiServiceServiceNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.service)[':service_name']['$get']>>,
) {
  return ['api', '/api/service/:service_name', toValue(args)] as const
}

export function getApiServiceServiceNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.service)[':service_name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiServiceServiceNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.service[':service_name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiServiceServiceName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service)[':service_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.service)[':service_name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.service)[':service_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.service)[':service_name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiServiceServiceNameQueryKey>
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
          Awaited<ReturnType<(typeof client.api.service)[':service_name']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiServiceServiceNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServiceServiceNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.service[':service_name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiServiceServiceNameMutationKey() {
  return ['api', '/api/service/:service_name', 'PUT'] as const
}

export function getPutApiServiceServiceNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.service)[':service_name']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.service)[':service_name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiServiceServiceNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.service)[':service_name']['$put']>) {
      return parseResponse(client.api.service[':service_name'].$put(args, options))
    },
  })
}

export function usePutApiServiceServiceName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.service)[':service_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.service)[':service_name']['$put']>,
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
  const mutationDefaults = getPutApiServiceServiceNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiServiceServiceNameMutationKey() {
  return ['api', '/api/service/:service_name', 'DELETE'] as const
}

export function getDeleteApiServiceServiceNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service)[':service_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.service)[':service_name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiServiceServiceNameMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.service)[':service_name']['$delete']>,
    ) {
      return parseResponse(client.api.service[':service_name'].$delete(args, options))
    },
  })
}

export function useDeleteApiServiceServiceName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.service)[':service_name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.service)[':service_name']['$delete']>,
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
  const mutationDefaults = getDeleteApiServiceServiceNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiServiceServiceNameDaemonsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.service)[':service_name']['daemons']['$get']>
  >,
) {
  return ['api', '/api/service/:service_name/daemons', toValue(args)] as const
}

export function getApiServiceServiceNameDaemonsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.service)[':service_name']['daemons']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiServiceServiceNameDaemonsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.service[':service_name'].daemons.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiServiceServiceNameDaemons<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service)[':service_name']['daemons']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.service)[':service_name']['daemons']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.service)[':service_name']['daemons']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.service)[':service_name']['daemons']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiServiceServiceNameDaemonsQueryKey>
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
          Awaited<ReturnType<(typeof client.api.service)[':service_name']['daemons']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiServiceServiceNameDaemonsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiServiceServiceNameDaemonsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.service[':service_name'].daemons.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiSettingsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.settings.$get>>,
) {
  return ['api', '/api/settings', toValue(args)] as const
}

export function getApiSettingsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.settings.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSettingsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.settings.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiSettings<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.settings.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>
          >,
          ReturnType<typeof getApiSettingsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiSettingsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSettingsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.settings.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiSettingsMutationKey() {
  return ['api', '/api/settings', 'PUT'] as const
}

export function getPutApiSettingsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$put>>>>>,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPutApiSettingsMutationKey(),
    async mutationFn() {
      return parseResponse(client.api.settings.$put(undefined, options))
    },
  })
}

export function usePutApiSettings<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$put>>>>
          >,
          TError,
          void,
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
  const mutationDefaults = getPutApiSettingsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSettingsNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.settings)[':name']['$get']>>,
) {
  return ['api', '/api/settings/:name', toValue(args)] as const
}

export function getApiSettingsNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.settings)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSettingsNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.settings[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSettingsName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.settings)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiSettingsNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSettingsNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSettingsNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.settings[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiSettingsNameMutationKey() {
  return ['api', '/api/settings/:name', 'PUT'] as const
}

export function getPutApiSettingsNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.settings)[':name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiSettingsNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.settings)[':name']['$put']>) {
      return parseResponse(client.api.settings[':name'].$put(args, options))
    },
  })
}

export function usePutApiSettingsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.settings)[':name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.settings)[':name']['$put']>,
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
  const mutationDefaults = getPutApiSettingsNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiSettingsNameMutationKey() {
  return ['api', '/api/settings/:name', 'DELETE'] as const
}

export function getDeleteApiSettingsNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.settings)[':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.settings)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSettingsNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.settings)[':name']['$delete']>) {
      return parseResponse(client.api.settings[':name'].$delete(args, options))
    },
  })
}

export function useDeleteApiSettingsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.settings)[':name']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.settings)[':name']['$delete']>,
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
  const mutationDefaults = getDeleteApiSettingsNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiSmbClusterQueryKey() {
  return ['api', '/api/smb/cluster'] as const
}

export function getApiSmbClusterQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiSmbClusterQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.smb.cluster.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiSmbCluster<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>
            >
          >,
          ReturnType<typeof getApiSmbClusterQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbClusterQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiSmbClusterQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.smb.cluster.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiSmbClusterMutationKey() {
  return ['api', '/api/smb/cluster', 'POST'] as const
}

export function getPostApiSmbClusterMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.smb.cluster.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiSmbClusterMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.smb.cluster.$post>) {
      return parseResponse(client.api.smb.cluster.$post(args, options))
    },
  })
}

export function usePostApiSmbCluster<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.smb.cluster.$post>,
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
  const mutationDefaults = getPostApiSmbClusterMutationOptions<TError, TOnMutateResult>(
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

export function getApiSmbClusterClusterIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>,
) {
  return ['api', '/api/smb/cluster/:cluster_id', toValue(args)] as const
}

export function getApiSmbClusterClusterIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSmbClusterClusterIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.smb.cluster[':cluster_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSmbClusterClusterId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiSmbClusterClusterIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbClusterClusterIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSmbClusterClusterIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.smb.cluster[':cluster_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiSmbClusterClusterIdMutationKey() {
  return ['api', '/api/smb/cluster/:cluster_id', 'DELETE'] as const
}

export function getDeleteApiSmbClusterClusterIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSmbClusterClusterIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$delete']>,
    ) {
      return parseResponse(client.api.smb.cluster[':cluster_id'].$delete(args, options))
    },
  })
}

export function useDeleteApiSmbClusterClusterId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$delete']>,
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
  const mutationDefaults = getDeleteApiSmbClusterClusterIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiSmbJoinauthQueryKey() {
  return ['api', '/api/smb/joinauth'] as const
}

export function getApiSmbJoinauthQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiSmbJoinauthQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.smb.joinauth.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiSmbJoinauth<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>
            >
          >,
          ReturnType<typeof getApiSmbJoinauthQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbJoinauthQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiSmbJoinauthQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.smb.joinauth.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiSmbJoinauthMutationKey() {
  return ['api', '/api/smb/joinauth', 'POST'] as const
}

export function getPostApiSmbJoinauthMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.smb.joinauth.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiSmbJoinauthMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.smb.joinauth.$post>) {
      return parseResponse(client.api.smb.joinauth.$post(args, options))
    },
  })
}

export function usePostApiSmbJoinauth<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.smb.joinauth.$post>,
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
  const mutationDefaults = getPostApiSmbJoinauthMutationOptions<TError, TOnMutateResult>(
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

export function getApiSmbJoinauthAuthIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>,
) {
  return ['api', '/api/smb/joinauth/:auth_id', toValue(args)] as const
}

export function getApiSmbJoinauthAuthIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSmbJoinauthAuthIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.smb.joinauth[':auth_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSmbJoinauthAuthId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiSmbJoinauthAuthIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbJoinauthAuthIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSmbJoinauthAuthIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.smb.joinauth[':auth_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiSmbJoinauthAuthIdMutationKey() {
  return ['api', '/api/smb/joinauth/:auth_id', 'DELETE'] as const
}

export function getDeleteApiSmbJoinauthAuthIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSmbJoinauthAuthIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$delete']>,
    ) {
      return parseResponse(client.api.smb.joinauth[':auth_id'].$delete(args, options))
    },
  })
}

export function useDeleteApiSmbJoinauthAuthId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$delete']>,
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
  const mutationDefaults = getDeleteApiSmbJoinauthAuthIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiSmbShareQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.smb.share.$get>>,
) {
  return ['api', '/api/smb/share', toValue(args)] as const
}

export function getApiSmbShareQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.smb.share.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSmbShareQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.smb.share.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSmbShare<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.smb.share.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
          >,
          ReturnType<typeof getApiSmbShareQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbShareQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSmbShareQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.smb.share.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiSmbShareMutationKey() {
  return ['api', '/api/smb/share', 'POST'] as const
}

export function getPostApiSmbShareMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.smb.share.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiSmbShareMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.smb.share.$post>) {
      return parseResponse(client.api.smb.share.$post(args, options))
    },
  })
}

export function usePostApiSmbShare<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.smb.share.$post>,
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
  const mutationDefaults = getPostApiSmbShareMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiSmbShareQosMutationKey() {
  return ['api', '/api/smb/share/qos', 'PUT'] as const
}

export function getPutApiSmbShareQosMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.qos.$put>>>>
    >,
    TError,
    InferRequestType<typeof client.api.smb.share.qos.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiSmbShareQosMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.smb.share.qos.$put>) {
      return parseResponse(client.api.smb.share.qos.$put(args, options))
    },
  })
}

export function usePutApiSmbShareQos<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.qos.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.smb.share.qos.$put>,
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
  const mutationDefaults = getPutApiSmbShareQosMutationOptions<TError, TOnMutateResult>(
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

export function getApiSmbShareClusterIdShareIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>
  >,
) {
  return ['api', '/api/smb/share/:cluster_id/:share_id', toValue(args)] as const
}

export function getApiSmbShareClusterIdShareIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSmbShareClusterIdShareIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.smb.share[':cluster_id'][':share_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSmbShareClusterIdShareId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>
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
                  ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getApiSmbShareClusterIdShareIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbShareClusterIdShareIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSmbShareClusterIdShareIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.smb.share[':cluster_id'][':share_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiSmbShareClusterIdShareIdMutationKey() {
  return ['api', '/api/smb/share/:cluster_id/:share_id', 'DELETE'] as const
}

export function getDeleteApiSmbShareClusterIdShareIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSmbShareClusterIdShareIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$delete']>,
    ) {
      return parseResponse(client.api.smb.share[':cluster_id'][':share_id'].$delete(args, options))
    },
  })
}

export function useDeleteApiSmbShareClusterIdShareId<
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
                    ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$delete']>,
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
  const mutationDefaults = getDeleteApiSmbShareClusterIdShareIdMutationOptions<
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

export function getApiSmbUsersgroupsQueryKey() {
  return ['api', '/api/smb/usersgroups'] as const
}

export function getApiSmbUsersgroupsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiSmbUsersgroupsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.smb.usersgroups.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSmbUsersgroups<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>
            >
          >,
          ReturnType<typeof getApiSmbUsersgroupsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbUsersgroupsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiSmbUsersgroupsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.smb.usersgroups.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiSmbUsersgroupsMutationKey() {
  return ['api', '/api/smb/usersgroups', 'POST'] as const
}

export function getPostApiSmbUsersgroupsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.api.smb.usersgroups.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiSmbUsersgroupsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.smb.usersgroups.$post>) {
      return parseResponse(client.api.smb.usersgroups.$post(args, options))
    },
  })
}

export function usePostApiSmbUsersgroups<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.smb.usersgroups.$post>,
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
  const mutationDefaults = getPostApiSmbUsersgroupsMutationOptions<TError, TOnMutateResult>(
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

export function getApiSmbUsersgroupsUsersGroupsIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>
  >,
) {
  return ['api', '/api/smb/usersgroups/:users_groups_id', toValue(args)] as const
}

export function getApiSmbUsersgroupsUsersGroupsIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiSmbUsersgroupsUsersGroupsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.smb.usersgroups[':users_groups_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiSmbUsersgroupsUsersGroupsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiSmbUsersgroupsUsersGroupsIdQueryKey>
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
          Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbUsersgroupsUsersGroupsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSmbUsersgroupsUsersGroupsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.smb.usersgroups[':users_groups_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteApiSmbUsersgroupsUsersGroupsIdMutationKey() {
  return ['api', '/api/smb/usersgroups/:users_groups_id', 'DELETE'] as const
}

export function getDeleteApiSmbUsersgroupsUsersGroupsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSmbUsersgroupsUsersGroupsIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$delete']>,
    ) {
      return parseResponse(client.api.smb.usersgroups[':users_groups_id'].$delete(args, options))
    },
  })
}

export function useDeleteApiSmbUsersgroupsUsersGroupsId<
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
                    ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$delete']>,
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
  const mutationDefaults = getDeleteApiSmbUsersgroupsUsersGroupsIdMutationOptions<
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

export function getApiSummaryQueryKey() {
  return ['api', '/api/summary'] as const
}

export function getApiSummaryQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiSummaryQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.summary.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiSummary<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>
          >,
          ReturnType<typeof getApiSummaryQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiSummaryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiSummaryQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.summary.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiTaskQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.task.$get>>,
) {
  return ['api', '/api/task', toValue(args)] as const
}

export function getApiTaskQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.task.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiTaskQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.task.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiTask<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.task.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>
          >,
          ReturnType<typeof getApiTaskQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiTaskQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTaskQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.task.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiTelemetryMutationKey() {
  return ['api', '/api/telemetry', 'PUT'] as const
}

export function getPutApiTelemetryMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.$put>>>>
    >,
    TError,
    InferRequestType<typeof client.api.telemetry.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutApiTelemetryMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.telemetry.$put>) {
      return parseResponse(client.api.telemetry.$put(args, options))
    },
  })
}

export function usePutApiTelemetry<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.api.telemetry.$put>,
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
  const mutationDefaults = getPutApiTelemetryMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTelemetryReportQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.telemetry.report.$get>>,
) {
  return ['api', '/api/telemetry/report', toValue(args)] as const
}

export function getApiTelemetryReportQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.telemetry.report.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiTelemetryReportQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.telemetry.report.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiTelemetryReport<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.api.telemetry.report.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>
            >
          >,
          ReturnType<typeof getApiTelemetryReportQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiTelemetryReportQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTelemetryReportQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.telemetry.report.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApiUserQueryKey() {
  return ['api', '/api/user'] as const
}

export function getApiUserQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getApiUserQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.user.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApiUser<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>
          >,
          ReturnType<typeof getApiUserQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiUserQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getApiUserQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.api.user.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostApiUserMutationKey() {
  return ['api', '/api/user', 'POST'] as const
}

export function getPostApiUserMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$post>>>>>,
    TError,
    InferRequestType<typeof client.api.user.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiUserMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.user.$post>) {
      return parseResponse(client.api.user.$post(args, options))
    },
  })
}

export function usePostApiUser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.user.$post>,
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
  const mutationDefaults = getPostApiUserMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUserValidatePasswordMutationKey() {
  return ['api', '/api/user/validate_password', 'POST'] as const
}

export function getPostApiUserValidatePasswordMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.user.validate_password.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.api.user.validate_password.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApiUserValidatePasswordMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.api.user.validate_password.$post>) {
      return parseResponse(client.api.user.validate_password.$post(args, options))
    },
  })
}

export function usePostApiUserValidatePassword<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.user.validate_password.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.user.validate_password.$post>,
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
  const mutationDefaults = getPostApiUserValidatePasswordMutationOptions<TError, TOnMutateResult>(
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

export function getApiUserUsernameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.user)[':username']['$get']>>,
) {
  return ['api', '/api/user/:username', toValue(args)] as const
}

export function getApiUserUsernameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.user)[':username']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApiUserUsernameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.api.user[':username'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApiUserUsername<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.api.user)[':username']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>
              >
            >
          >,
          ReturnType<typeof getApiUserUsernameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiUserUsernameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserUsernameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.api.user[':username'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutApiUserUsernameMutationKey() {
  return ['api', '/api/user/:username', 'PUT'] as const
}

export function getPutApiUserUsernameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.api.user)[':username']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApiUserUsernameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.user)[':username']['$put']>) {
      return parseResponse(client.api.user[':username'].$put(args, options))
    },
  })
}

export function usePutApiUserUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.user)[':username']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.user)[':username']['$put']>,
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
  const mutationDefaults = getPutApiUserUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUserUsernameMutationKey() {
  return ['api', '/api/user/:username', 'DELETE'] as const
}

export function getDeleteApiUserUsernameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.user)[':username']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.api.user)[':username']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserUsernameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.api.user)[':username']['$delete']>) {
      return parseResponse(client.api.user[':username'].$delete(args, options))
    },
  })
}

export function useDeleteApiUserUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.api.user)[':username']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.api.user)[':username']['$delete']>,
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
  const mutationDefaults = getDeleteApiUserUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiUserUsernameChangePasswordMutationKey() {
  return ['api', '/api/user/:username/change_password', 'POST'] as const
}

export function getPostApiUserUsernameChangePasswordMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.user)[':username']['change_password']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.api.user)[':username']['change_password']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostApiUserUsernameChangePasswordMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.api.user)[':username']['change_password']['$post']>,
    ) {
      return parseResponse(client.api.user[':username'].change_password.$post(args, options))
    },
  })
}

export function usePostApiUserUsernameChangePassword<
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
                  ReturnType<(typeof client.api.user)[':username']['change_password']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.user)[':username']['change_password']['$post']>,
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
  const mutationDefaults = getPostApiUserUsernameChangePasswordMutationOptions<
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
