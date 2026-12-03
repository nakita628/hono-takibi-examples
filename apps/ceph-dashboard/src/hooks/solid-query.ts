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

export function createPostApiAuth<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.auth.$post>,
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
    const mutationDefaults = getPostApiAuthMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiAuthCheck<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.check.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.auth.check.$post>,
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
    const mutationDefaults = getPostApiAuthCheckMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiAuthLogout<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.logout.$post>>>
            >
          >,
          TError,
          void,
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
    const mutationDefaults = getPostApiAuthLogoutMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBlockImageQueryKey(
  args: InferRequestType<typeof client.api.block.image.$get>,
) {
  return ['api', '/api/block/image', args] as const
}

export function getApiBlockImageQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.block.image.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockImageQueryKey>
  >({
    queryKey: getApiBlockImageQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.image.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiBlockImage<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.block.image.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockImageQueryKey>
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
    return { ...getApiBlockImageQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiBlockImage<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.block.image.$post>,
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
    const mutationDefaults = getPostApiBlockImageMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiBlockImageCloneFormatVersionQueryKey() {
  return ['api', '/api/block/image/clone_format_version'] as const
}

export function getApiBlockImageCloneFormatVersionQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockImageCloneFormatVersionQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.image.clone_format_version.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockImageCloneFormatVersion<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
      >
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
                Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockImageCloneFormatVersionQueryKey>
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
      ...getApiBlockImageCloneFormatVersionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiBlockImageDefaultFeaturesQueryKey() {
  return ['api', '/api/block/image/default_features'] as const
}

export function getApiBlockImageDefaultFeaturesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockImageDefaultFeaturesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.image.default_features.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockImageDefaultFeatures<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>>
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
                Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockImageDefaultFeaturesQueryKey>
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
      ...getApiBlockImageDefaultFeaturesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiBlockImageTrashQueryKey(
  args: InferRequestType<typeof client.api.block.image.trash.$get>,
) {
  return ['api', '/api/block/image/trash', args] as const
}

export function getApiBlockImageTrashQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.block.image.trash.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockImageTrashQueryKey>
  >({
    queryKey: getApiBlockImageTrashQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.image.trash.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiBlockImageTrash<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.block.image.trash.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockImageTrashQueryKey>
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
    return { ...getApiBlockImageTrashQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiBlockImageTrashPurge<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiBlockImageTrashPurgeMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiBlockImageTrashImageIdSpec<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiBlockImageTrashImageIdSpecMutationOptions<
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

export function createPostApiBlockImageTrashImageIdSpecRestore<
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
    const mutationDefaults = getPostApiBlockImageTrashImageIdSpecRestoreMutationOptions<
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

export function getApiBlockImageImageSpecQueryKey(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['$get']>,
) {
  return ['api', '/api/block/image/:image_spec', args] as const
}

export function getApiBlockImageImageSpecQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockImageImageSpecQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.image[':image_spec'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockImageImageSpec<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.block.image)[':image_spec']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiBlockImageImageSpecQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiBlockImageImageSpec<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiBlockImageImageSpecMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiBlockImageImageSpec<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiBlockImageImageSpecMutationOptions<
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

export function createPostApiBlockImageImageSpecCopy<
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
                Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>,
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
    const mutationDefaults = getPostApiBlockImageImageSpecCopyMutationOptions<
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

export function createPostApiBlockImageImageSpecFlatten<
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
                  ReturnType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>,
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
    const mutationDefaults = getPostApiBlockImageImageSpecFlattenMutationOptions<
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

export function createPostApiBlockImageImageSpecMoveTrash<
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
                  ReturnType<(typeof client.api.block.image)[':image_spec']['move_trash']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.image)[':image_spec']['move_trash']['$post']>,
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
    const mutationDefaults = getPostApiBlockImageImageSpecMoveTrashMutationOptions<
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

export function createPostApiBlockImageImageSpecSnap<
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
                Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>,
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
    const mutationDefaults = getPostApiBlockImageImageSpecSnapMutationOptions<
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

export function createPutApiBlockImageImageSpecSnapSnapshotName<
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
    const mutationDefaults = getPutApiBlockImageImageSpecSnapSnapshotNameMutationOptions<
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

export function createDeleteApiBlockImageImageSpecSnapSnapshotName<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiBlockImageImageSpecSnapSnapshotNameMutationOptions<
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

export function createPostApiBlockImageImageSpecSnapSnapshotNameClone<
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
    const mutationDefaults = getPostApiBlockImageImageSpecSnapSnapshotNameCloneMutationOptions<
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

export function createPostApiBlockImageImageSpecSnapSnapshotNameRollback<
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
    const mutationDefaults = getPostApiBlockImageImageSpecSnapSnapshotNameRollbackMutationOptions<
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

export function getApiBlockMirroringPoolPoolNameQueryKey(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>,
) {
  return ['api', '/api/block/mirroring/pool/:pool_name', args] as const
}

export function getApiBlockMirroringPoolPoolNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockMirroringPoolPoolNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.mirroring.pool[':pool_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockMirroringPoolPoolName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiBlockMirroringPoolPoolNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiBlockMirroringPoolPoolName<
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
                Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>,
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
    const mutationDefaults = getPutApiBlockMirroringPoolPoolNameMutationOptions<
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

export function createPostApiBlockMirroringPoolPoolNameBootstrapPeer<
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
    const mutationDefaults = getPostApiBlockMirroringPoolPoolNameBootstrapPeerMutationOptions<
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

export function createPostApiBlockMirroringPoolPoolNameBootstrapToken<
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
    const mutationDefaults = getPostApiBlockMirroringPoolPoolNameBootstrapTokenMutationOptions<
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

export function getApiBlockMirroringPoolPoolNamePeerQueryKey(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>,
) {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer', args] as const
}

export function getApiBlockMirroringPoolPoolNamePeerQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockMirroringPoolPoolNamePeerQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.mirroring.pool[':pool_name'].peer.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockMirroringPoolPoolNamePeer<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']
  >,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiBlockMirroringPoolPoolNamePeerQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiBlockMirroringPoolPoolNamePeer<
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
                    (typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$post']>,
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
    const mutationDefaults = getPostApiBlockMirroringPoolPoolNamePeerMutationOptions<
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

export function getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey(
  args: InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
  >,
) {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid', args] as const
}

export function getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockMirroringPoolPoolNamePeerPeerUuid<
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
  args: () => InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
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
                    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryKey>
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
      ...getApiBlockMirroringPoolPoolNamePeerPeerUuidQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutApiBlockMirroringPoolPoolNamePeerPeerUuid<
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
    const mutationDefaults = getPutApiBlockMirroringPoolPoolNamePeerPeerUuidMutationOptions<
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

export function createDeleteApiBlockMirroringPoolPoolNamePeerPeerUuid<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidMutationOptions<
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

export function getApiBlockMirroringSiteNameQueryKey() {
  return ['api', '/api/block/mirroring/site_name'] as const
}

export function getApiBlockMirroringSiteNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringSiteNameQueryKey>
  >({
    queryKey: getApiBlockMirroringSiteNameQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.mirroring.site_name.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockMirroringSiteName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>>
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
                Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockMirroringSiteNameQueryKey>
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
    return { ...getApiBlockMirroringSiteNameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiBlockMirroringSiteName<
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
                Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.block.mirroring.site_name.$put>,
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
    const mutationDefaults = getPutApiBlockMirroringSiteNameMutationOptions<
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

export function getApiBlockMirroringSummaryQueryKey() {
  return ['api', '/api/block/mirroring/summary'] as const
}

export function getApiBlockMirroringSummaryQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiBlockMirroringSummaryQueryKey>
  >({
    queryKey: getApiBlockMirroringSummaryQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.mirroring.summary.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockMirroringSummary<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>>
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
                Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockMirroringSummaryQueryKey>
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
    return { ...getApiBlockMirroringSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiBlockMirroringPoolNameImageNameSummaryQueryKey(
  args: InferRequestType<
    (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
  >,
) {
  return ['api', '/api/block/mirroring/:pool_name/:image_name/summary', args] as const
}

export function getApiBlockMirroringPoolNameImageNameSummaryQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockMirroringPoolNameImageNameSummaryQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.mirroring[':pool_name'][':image_name'].summary.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockMirroringPoolNameImageNameSummary<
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
  args: () => InferRequestType<
    (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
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
                    (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockMirroringPoolNameImageNameSummaryQueryKey>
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
      ...getApiBlockMirroringPoolNameImageNameSummaryQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiBlockPoolPoolNameGroupQueryKey(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>,
) {
  return ['api', '/api/block/pool/:pool_name/group', args] as const
}

export function getApiBlockPoolPoolNameGroupQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockPoolPoolNameGroupQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockPoolPoolNameGroup<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiBlockPoolPoolNameGroupQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiBlockPoolPoolNameGroup<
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
                Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>,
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
    const mutationDefaults = getPostApiBlockPoolPoolNameGroupMutationOptions<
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

export function getApiBlockPoolPoolNameGroupGroupNameQueryKey(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
  >,
) {
  return ['api', '/api/block/pool/:pool_name/group/:group_name', args] as const
}

export function getApiBlockPoolPoolNameGroupGroupNameQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockPoolPoolNameGroupGroupNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockPoolPoolNameGroupGroupName<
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
  args: () => InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameQueryKey>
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
      ...getApiBlockPoolPoolNameGroupGroupNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiBlockPoolPoolNameGroupGroupName<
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
    const mutationDefaults = getPutApiBlockPoolPoolNameGroupGroupNameMutationOptions<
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

export function createDeleteApiBlockPoolPoolNameGroupGroupName<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiBlockPoolPoolNameGroupGroupNameMutationOptions<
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

export function createPostApiBlockPoolPoolNameGroupGroupNameImage<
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
    const mutationDefaults = getPostApiBlockPoolPoolNameGroupGroupNameImageMutationOptions<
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

export function createDeleteApiBlockPoolPoolNameGroupGroupNameImage<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiBlockPoolPoolNameGroupGroupNameImageMutationOptions<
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

export function getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
  >,
) {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/snap', args] as const
}

export function getApiBlockPoolPoolNameGroupGroupNameSnapQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].snap.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockPoolPoolNameGroupGroupNameSnap<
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
  args: () => InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameSnapQueryKey>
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
      ...getApiBlockPoolPoolNameGroupGroupNameSnapQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostApiBlockPoolPoolNameGroupGroupNameSnap<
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
    const mutationDefaults = getPostApiBlockPoolPoolNameGroupGroupNameSnapMutationOptions<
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

export function getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
  >,
) {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name', args] as const
}

export function getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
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
  args: () => InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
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
                    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryKey>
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
      ...getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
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
    const mutationDefaults =
      getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationOptions<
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

export function createDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameMutationOptions<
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

export function createPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback<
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
    const mutationDefaults =
      getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackMutationOptions<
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

export function getApiBlockPoolPoolNameNamespaceQueryKey(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>,
) {
  return ['api', '/api/block/pool/:pool_name/namespace', args] as const
}

export function getApiBlockPoolPoolNameNamespaceQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiBlockPoolPoolNameNamespaceQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.block.pool[':pool_name'].namespace.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiBlockPoolPoolNameNamespace<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiBlockPoolPoolNameNamespaceQueryKey>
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
      ...getApiBlockPoolPoolNameNamespaceQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiBlockPoolPoolNameNamespace<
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
                  ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>,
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
    const mutationDefaults = getPostApiBlockPoolPoolNameNamespaceMutationOptions<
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

export function createDeleteApiBlockPoolPoolNameNamespaceNamespace<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiBlockPoolPoolNameNamespaceNamespaceMutationOptions<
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

export function getApiCephfsQueryKey() {
  return ['api', '/api/cephfs'] as const
}

export function getApiCephfsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiCephfsQueryKey>
  >({
    queryKey: getApiCephfsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiCephfs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiCephfsQueryKey>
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
    return { ...getApiCephfsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiCephfs<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.$post>,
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
    const mutationDefaults = getPostApiCephfsMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiCephfsAuth<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.auth.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.auth.$put>,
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
    const mutationDefaults = getPutApiCephfsAuthMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiCephfsMirror<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.mirror.$post>,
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
    const mutationDefaults = getPostApiCephfsMirrorMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCephfsMirrorDaemonStatusQueryKey() {
  return ['api', '/api/cephfs/mirror/daemon/status'] as const
}

export function getApiCephfsMirrorDaemonStatusQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsMirrorDaemonStatusQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.mirror.daemon.status.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsMirrorDaemonStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>>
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
                Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiCephfsMirrorDaemonStatusQueryKey>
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
    return { ...getApiCephfsMirrorDaemonStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiCephfsMirrorDirectory<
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
                Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.mirror.directory.$post>,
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
    const mutationDefaults = getPostApiCephfsMirrorDirectoryMutationOptions<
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

export function createDeleteApiCephfsMirrorDirectory<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsMirrorDirectoryMutationOptions<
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

export function getApiCephfsMirrorDirectoryFsNameQueryKey(
  args: InferRequestType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>,
) {
  return ['api', '/api/cephfs/mirror/directory/:fs_name', args] as const
}

export function getApiCephfsMirrorDirectoryFsNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsMirrorDirectoryFsNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.mirror.directory[':fs_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsMirrorDirectoryFsName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiCephfsMirrorDirectoryFsNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiCephfsMirrorDisable<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiCephfsMirrorDisableMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiCephfsMirrorEnable<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiCephfsMirrorEnableMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiCephfsMirrorToken<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.token.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.mirror.token.$post>,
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
    const mutationDefaults = getPostApiCephfsMirrorTokenMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCephfsMirrorFsNameQueryKey(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>,
) {
  return ['api', '/api/cephfs/mirror/:fs_name', args] as const
}

export function getApiCephfsMirrorFsNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsMirrorFsNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.mirror[':fs_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsMirrorFsName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiCephfsMirrorFsNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCephfsMirrorFsNameCheckpointQueryKey(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>,
) {
  return ['api', '/api/cephfs/mirror/:fs_name/checkpoint', args] as const
}

export function getApiCephfsMirrorFsNameCheckpointQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsMirrorFsNameCheckpointQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.mirror[':fs_name'].checkpoint.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsMirrorFsNameCheckpoint<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiCephfsMirrorFsNameCheckpointQueryKey>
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
      ...getApiCephfsMirrorFsNameCheckpointQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiCephfsMirrorFsNameCheckpoint<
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
                  ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']>,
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
    const mutationDefaults = getPostApiCephfsMirrorFsNameCheckpointMutationOptions<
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

export function createDeleteApiCephfsMirrorFsNameCheckpoint<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsMirrorFsNameCheckpointMutationOptions<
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

export function createPostApiCephfsMirrorFsNameCheckpointNow<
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
    const mutationDefaults = getPostApiCephfsMirrorFsNameCheckpointNowMutationOptions<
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

export function getApiCephfsMirrorFsNameStatusQueryKey(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>,
) {
  return ['api', '/api/cephfs/mirror/:fs_name/status', args] as const
}

export function getApiCephfsMirrorFsNameStatusQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsMirrorFsNameStatusQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.mirror[':fs_name'].status.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsMirrorFsNameStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiCephfsMirrorFsNameStatusQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiCephfsMirrorFsNamePeerUuid<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsMirrorFsNamePeerUuidMutationOptions<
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

export function createDeleteApiCephfsRemoveName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsRemoveNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiCephfsRename<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.rename.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.rename.$put>,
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
    const mutationDefaults = getPutApiCephfsRenameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiCephfsSnapshotSchedule<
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
                Awaited<ReturnType<typeof client.api.cephfs.snapshot.schedule.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.snapshot.schedule.$post>,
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
    const mutationDefaults = getPostApiCephfsSnapshotScheduleMutationOptions<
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

export function getApiCephfsSnapshotScheduleFsQueryKey(
  args: InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>,
) {
  return ['api', '/api/cephfs/snapshot/schedule/:fs', args] as const
}

export function getApiCephfsSnapshotScheduleFsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsSnapshotScheduleFsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.snapshot.schedule[':fs'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsSnapshotScheduleFs<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiCephfsSnapshotScheduleFsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiCephfsSnapshotScheduleFsPath<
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
                  ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']>,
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
    const mutationDefaults = getPutApiCephfsSnapshotScheduleFsPathMutationOptions<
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

export function createPostApiCephfsSnapshotScheduleFsPathActivate<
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
    const mutationDefaults = getPostApiCephfsSnapshotScheduleFsPathActivateMutationOptions<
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

export function createPostApiCephfsSnapshotScheduleFsPathDeactivate<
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
    const mutationDefaults = getPostApiCephfsSnapshotScheduleFsPathDeactivateMutationOptions<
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

export function createDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotMutationOptions<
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

export function createPostApiCephfsSubvolume<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.subvolume.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.subvolume.$post>,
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
    const mutationDefaults = getPostApiCephfsSubvolumeMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiCephfsSubvolumeGroup<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiCephfsSubvolumeGroupMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCephfsSubvolumeGroupVolNameQueryKey(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>,
) {
  return ['api', '/api/cephfs/subvolume/group/:vol_name', args] as const
}

export function getApiCephfsSubvolumeGroupVolNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsSubvolumeGroupVolNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.subvolume.group[':vol_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsSubvolumeGroupVolName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiCephfsSubvolumeGroupVolNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiCephfsSubvolumeGroupVolName<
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
                Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>,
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
    const mutationDefaults = getPutApiCephfsSubvolumeGroupVolNameMutationOptions<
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

export function createDeleteApiCephfsSubvolumeGroupVolName<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsSubvolumeGroupVolNameMutationOptions<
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

export function getApiCephfsSubvolumeGroupVolNameInfoQueryKey(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>,
) {
  return ['api', '/api/cephfs/subvolume/group/:vol_name/info', args] as const
}

export function getApiCephfsSubvolumeGroupVolNameInfoQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsSubvolumeGroupVolNameInfoQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.subvolume.group[':vol_name'].info.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsSubvolumeGroupVolNameInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<
    (typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']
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
                    (typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiCephfsSubvolumeGroupVolNameInfoQueryKey>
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
      ...getApiCephfsSubvolumeGroupVolNameInfoQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiCephfsSubvolumeSnapshot<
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
                Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.subvolume.snapshot.$post>,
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
    const mutationDefaults = getPostApiCephfsSubvolumeSnapshotMutationOptions<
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

export function createPostApiCephfsSubvolumeSnapshotClone<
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
                Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.clone.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.cephfs.subvolume.snapshot.clone.$post>,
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
    const mutationDefaults = getPostApiCephfsSubvolumeSnapshotCloneMutationOptions<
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

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
  >,
) {
  return ['api', '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name', args] as const
}

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsSubvolumeSnapshotVolNameSubvolName<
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
  args: () => InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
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
                    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryKey>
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
      ...getApiCephfsSubvolumeSnapshotVolNameSubvolNameQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiCephfsSubvolumeSnapshotVolNameSubvolName<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameMutationOptions<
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

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
  >,
) {
  return ['api', '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info', args] as const
}

export function getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].info.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo<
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
  args: () => InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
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
                    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryKey>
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
      ...getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCephfsSubvolumeVolNameQueryKey(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name', args] as const
}

export function getApiCephfsSubvolumeVolNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsSubvolumeVolNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.subvolume[':vol_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsSubvolumeVolName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiCephfsSubvolumeVolNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiCephfsSubvolumeVolName<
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
                Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']>,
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
    const mutationDefaults = getPutApiCephfsSubvolumeVolNameMutationOptions<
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

export function createDeleteApiCephfsSubvolumeVolName<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsSubvolumeVolNameMutationOptions<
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

export function getApiCephfsSubvolumeVolNameExistsQueryKey(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name/exists', args] as const
}

export function getApiCephfsSubvolumeVolNameExistsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsSubvolumeVolNameExistsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.subvolume[':vol_name'].exists.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsSubvolumeVolNameExists<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiCephfsSubvolumeVolNameExistsQueryKey>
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
      ...getApiCephfsSubvolumeVolNameExistsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCephfsSubvolumeVolNameInfoQueryKey(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name/info', args] as const
}

export function getApiCephfsSubvolumeVolNameInfoQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsSubvolumeVolNameInfoQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.subvolume[':vol_name'].info.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsSubvolumeVolNameInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiCephfsSubvolumeVolNameInfoQueryKey>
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
      ...getApiCephfsSubvolumeVolNameInfoQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
  >,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name/snapshot-visibility', args] as const
}

export function getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs.subvolume[':vol_name']['snapshot-visibility'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsSubvolumeVolNameSnapshotVisibility<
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
  args: () => InferRequestType<
    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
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
                    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryKey>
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
      ...getApiCephfsSubvolumeVolNameSnapshotVisibilityQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutApiCephfsSubvolumeVolNameSnapshotVisibility<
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
    const mutationDefaults = getPutApiCephfsSubvolumeVolNameSnapshotVisibilityMutationOptions<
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

export function getApiCephfsFsIdQueryKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id', args] as const
}

export function getApiCephfsFsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCephfsFsIdQueryKey>
  >({
    queryKey: getApiCephfsFsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs[':fs_id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiCephfsFsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs)[':fs_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiCephfsFsIdQueryKey>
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
    return { ...getApiCephfsFsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteApiCephfsFsIdClientClientId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsFsIdClientClientIdMutationOptions<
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

export function getApiCephfsFsIdClientsQueryKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/clients', args] as const
}

export function getApiCephfsFsIdClientsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsFsIdClientsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs[':fs_id'].clients.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsFsIdClients<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiCephfsFsIdClientsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCephfsFsIdGetRootDirectoryQueryKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/get_root_directory', args] as const
}

export function getApiCephfsFsIdGetRootDirectoryQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsFsIdGetRootDirectoryQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs[':fs_id'].get_root_directory.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsFsIdGetRootDirectory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiCephfsFsIdGetRootDirectoryQueryKey>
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
      ...getApiCephfsFsIdGetRootDirectoryQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCephfsFsIdLsDirQueryKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/ls_dir', args] as const
}

export function getApiCephfsFsIdLsDirQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsFsIdLsDirQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs[':fs_id'].ls_dir.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsFsIdLsDir<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
    return { ...getApiCephfsFsIdLsDirQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiCephfsFsIdMdsCountersQueryKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/mds_counters', args] as const
}

export function getApiCephfsFsIdMdsCountersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsFsIdMdsCountersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs[':fs_id'].mds_counters.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsFsIdMdsCounters<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiCephfsFsIdMdsCountersQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCephfsFsIdQuotaQueryKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/quota', args] as const
}

export function getApiCephfsFsIdQuotaQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsFsIdQuotaQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs[':fs_id'].quota.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsFsIdQuota<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
    return { ...getApiCephfsFsIdQuotaQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiCephfsFsIdQuota<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiCephfsFsIdQuotaMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiCephfsFsIdRenamePath<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiCephfsFsIdRenamePathMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiCephfsFsIdSnapshot<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiCephfsFsIdSnapshotMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiCephfsFsIdSnapshot<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsFsIdSnapshotMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCephfsFsIdStatfsQueryKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/statfs', args] as const
}

export function getApiCephfsFsIdStatfsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiCephfsFsIdStatfsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cephfs[':fs_id'].statfs.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCephfsFsIdStatfs<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
    return { ...getApiCephfsFsIdStatfsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiCephfsFsIdTree<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiCephfsFsIdTreeMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiCephfsFsIdTree<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsFsIdTreeMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiCephfsFsIdUnlink<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCephfsFsIdUnlinkMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiCephfsFsIdWriteToFile<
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
                Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>,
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
    const mutationDefaults = getPostApiCephfsFsIdWriteToFileMutationOptions<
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

export function getApiClusterQueryKey() {
  return ['api', '/api/cluster'] as const
}

export function getApiClusterQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiClusterQueryKey>
  >({
    queryKey: getApiClusterQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cluster.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiCluster<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiClusterQueryKey>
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
    return { ...getApiClusterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiCluster<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.api.cluster.$put>,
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
    const mutationDefaults = getPutApiClusterMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiClusterUpgradeQueryKey(
  args: InferRequestType<typeof client.api.cluster.upgrade.$get>,
) {
  return ['api', '/api/cluster/upgrade', args] as const
}

export function getApiClusterUpgradeQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.cluster.upgrade.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterUpgradeQueryKey>
  >({
    queryKey: getApiClusterUpgradeQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cluster.upgrade.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiClusterUpgrade<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.cluster.upgrade.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiClusterUpgradeQueryKey>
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
    return { ...getApiClusterUpgradeQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiClusterUpgradePause<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiClusterUpgradePauseMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiClusterUpgradeResume<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiClusterUpgradeResumeMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiClusterUpgradeStart<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiClusterUpgradeStartMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiClusterUpgradeStatusQueryKey() {
  return ['api', '/api/cluster/upgrade/status'] as const
}

export function getApiClusterUpgradeStatusQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterUpgradeStatusQueryKey>
  >({
    queryKey: getApiClusterUpgradeStatusQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cluster.upgrade.status.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiClusterUpgradeStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>>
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
                Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiClusterUpgradeStatusQueryKey>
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
    return { ...getApiClusterUpgradeStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiClusterUpgradeStop<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.stop.$put>>>
            >
          >,
          TError,
          void,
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
    const mutationDefaults = getPutApiClusterUpgradeStopMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiClusterUserQueryKey() {
  return ['api', '/api/cluster/user'] as const
}

export function getApiClusterUserQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterUserQueryKey>
  >({
    queryKey: getApiClusterUserQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cluster.user.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiClusterUser<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiClusterUserQueryKey>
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
    return { ...getApiClusterUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiClusterUser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster.user.$put>,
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
    const mutationDefaults = getPutApiClusterUserMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiClusterUser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster.user.$post>,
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
    const mutationDefaults = getPostApiClusterUserMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiClusterUserExport<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.export.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster.user.export.$post>,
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
    const mutationDefaults = getPostApiClusterUserExportMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiClusterUserUserEntities<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiClusterUserUserEntitiesMutationOptions<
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

export function getApiClusterConfQueryKey() {
  return ['api', '/api/cluster_conf'] as const
}

export function getApiClusterConfQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterConfQueryKey>
  >({
    queryKey: getApiClusterConfQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cluster_conf.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiClusterConf<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiClusterConfQueryKey>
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
    return { ...getApiClusterConfQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiClusterConf<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster_conf.$put>,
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
    const mutationDefaults = getPutApiClusterConfMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiClusterConf<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.cluster_conf.$post>,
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
    const mutationDefaults = getPostApiClusterConfMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiClusterConfFilterQueryKey(
  args: InferRequestType<typeof client.api.cluster_conf.filter.$get>,
) {
  return ['api', '/api/cluster_conf/filter', args] as const
}

export function getApiClusterConfFilterQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.cluster_conf.filter.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterConfFilterQueryKey>
  >({
    queryKey: getApiClusterConfFilterQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cluster_conf.filter.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiClusterConfFilter<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.cluster_conf.filter.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiClusterConfFilterQueryKey>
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
      ...getApiClusterConfFilterQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiClusterConfNameQueryKey(
  args: InferRequestType<(typeof client.api.cluster_conf)[':name']['$get']>,
) {
  return ['api', '/api/cluster_conf/:name', args] as const
}

export function getApiClusterConfNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.cluster_conf)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiClusterConfNameQueryKey>
  >({
    queryKey: getApiClusterConfNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.cluster_conf[':name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiClusterConfName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.cluster_conf)[':name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiClusterConfNameQueryKey>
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
    return { ...getApiClusterConfNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteApiClusterConfName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiClusterConfNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCrushRuleQueryKey() {
  return ['api', '/api/crush_rule'] as const
}

export function getApiCrushRuleQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiCrushRuleQueryKey>
  >({
    queryKey: getApiCrushRuleQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.crush_rule.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiCrushRule<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiCrushRuleQueryKey>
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
    return { ...getApiCrushRuleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiCrushRule<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.crush_rule.$post>,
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
    const mutationDefaults = getPostApiCrushRuleMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCrushRuleNameQueryKey(
  args: InferRequestType<(typeof client.api.crush_rule)[':name']['$get']>,
) {
  return ['api', '/api/crush_rule/:name', args] as const
}

export function getApiCrushRuleNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.crush_rule)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiCrushRuleNameQueryKey>
  >({
    queryKey: getApiCrushRuleNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.crush_rule[':name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiCrushRuleName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.crush_rule)[':name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiCrushRuleNameQueryKey>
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
    return { ...getApiCrushRuleNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteApiCrushRuleName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiCrushRuleNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiDaemonQueryKey(args: InferRequestType<typeof client.api.daemon.$get>) {
  return ['api', '/api/daemon', args] as const
}

export function getApiDaemonQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.daemon.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiDaemonQueryKey>
  >({
    queryKey: getApiDaemonQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.daemon.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiDaemon<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.daemon.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiDaemonQueryKey>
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
    return { ...getApiDaemonQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiDaemonDaemonName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiDaemonDaemonNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiErasureCodeProfileQueryKey() {
  return ['api', '/api/erasure_code_profile'] as const
}

export function getApiErasureCodeProfileQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiErasureCodeProfileQueryKey>
  >({
    queryKey: getApiErasureCodeProfileQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.erasure_code_profile.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiErasureCodeProfile<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiErasureCodeProfileQueryKey>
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
    return { ...getApiErasureCodeProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiErasureCodeProfile<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiErasureCodeProfileMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiErasureCodeProfileNameQueryKey(
  args: InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$get']>,
) {
  return ['api', '/api/erasure_code_profile/:name', args] as const
}

export function getApiErasureCodeProfileNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiErasureCodeProfileNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.erasure_code_profile[':name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiErasureCodeProfileName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiErasureCodeProfileNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiErasureCodeProfileName<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiErasureCodeProfileNameMutationOptions<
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

export function getApiFeatureTogglesQueryKey() {
  return ['api', '/api/feature_toggles'] as const
}

export function getApiFeatureTogglesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiFeatureTogglesQueryKey>
  >({
    queryKey: getApiFeatureTogglesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.feature_toggles.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiFeatureToggles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiFeatureTogglesQueryKey>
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
    return { ...getApiFeatureTogglesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiFeedbackQueryKey() {
  return ['api', '/api/feedback'] as const
}

export function getApiFeedbackQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiFeedbackQueryKey>
  >({
    queryKey: getApiFeedbackQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.feedback.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiFeedback<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiFeedbackQueryKey>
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
    return { ...getApiFeedbackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiFeedback<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.feedback.$post>,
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
    const mutationDefaults = getPostApiFeedbackMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiFeedbackApiKeyQueryKey() {
  return ['api', '/api/feedback/api_key'] as const
}

export function getApiFeedbackApiKeyQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiFeedbackApiKeyQueryKey>
  >({
    queryKey: getApiFeedbackApiKeyQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.feedback.api_key.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiFeedbackApiKey<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiFeedbackApiKeyQueryKey>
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
    return { ...getApiFeedbackApiKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiFeedbackApiKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.feedback.api_key.$post>,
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
    const mutationDefaults = getPostApiFeedbackApiKeyMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiFeedbackApiKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiFeedbackApiKeyMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiGrafanaDashboards<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.dashboards.$post>>>
            >
          >,
          TError,
          void,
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
    const mutationDefaults = getPostApiGrafanaDashboardsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGrafanaUrlQueryKey() {
  return ['api', '/api/grafana/url'] as const
}

export function getApiGrafanaUrlQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiGrafanaUrlQueryKey>
  >({
    queryKey: getApiGrafanaUrlQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.grafana.url.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiGrafanaUrl<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiGrafanaUrlQueryKey>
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
    return { ...getApiGrafanaUrlQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiGrafanaValidationParamsQueryKey(
  args: InferRequestType<(typeof client.api.grafana.validation)[':params']['$get']>,
) {
  return ['api', '/api/grafana/validation/:params', args] as const
}

export function getApiGrafanaValidationParamsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.grafana.validation)[':params']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.grafana.validation)[':params']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiGrafanaValidationParamsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.grafana.validation[':params'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiGrafanaValidationParams<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.grafana.validation)[':params']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.grafana.validation)[':params']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiGrafanaValidationParamsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiHardwareCompressionQueryKey() {
  return ['api', '/api/hardware/compression'] as const
}

export function getApiHardwareCompressionQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHardwareCompressionQueryKey>
  >({
    queryKey: getApiHardwareCompressionQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.hardware.compression.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHardwareCompression<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiHardwareCompressionQueryKey>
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
    return { ...getApiHardwareCompressionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHardwareHostsQueryKey(
  args: InferRequestType<typeof client.api.hardware.hosts.$get>,
) {
  return ['api', '/api/hardware/hosts', args] as const
}

export function getApiHardwareHostsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.hardware.hosts.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiHardwareHostsQueryKey>
  >({
    queryKey: getApiHardwareHostsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.hardware.hosts.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiHardwareHosts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.hardware.hosts.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiHardwareHostsQueryKey>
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
    return { ...getApiHardwareHostsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiHardwareHostsHostnameQueryKey(
  args: InferRequestType<(typeof client.api.hardware.hosts)[':hostname']['$get']>,
) {
  return ['api', '/api/hardware/hosts/:hostname', args] as const
}

export function getApiHardwareHostsHostnameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.hardware.hosts)[':hostname']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiHardwareHostsHostnameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.hardware.hosts[':hostname'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHardwareHostsHostname<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.hardware.hosts)[':hostname']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiHardwareHostsHostnameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiHardwareSummaryQueryKey(
  args: InferRequestType<typeof client.api.hardware.summary.$get>,
) {
  return ['api', '/api/hardware/summary', args] as const
}

export function getApiHardwareSummaryQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.hardware.summary.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiHardwareSummaryQueryKey>
  >({
    queryKey: getApiHardwareSummaryQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.hardware.summary.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiHardwareSummary<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.hardware.summary.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiHardwareSummaryQueryKey>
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
    return { ...getApiHardwareSummaryQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiHealthFullQueryKey() {
  return ['api', '/api/health/full'] as const
}

export function getApiHealthFullQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthFullQueryKey>
  >({
    queryKey: getApiHealthFullQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.health.full.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiHealthFull<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiHealthFullQueryKey>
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
    return { ...getApiHealthFullQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHealthGetClusterCapacityQueryKey() {
  return ['api', '/api/health/get_cluster_capacity'] as const
}

export function getApiHealthGetClusterCapacityQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiHealthGetClusterCapacityQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.health.get_cluster_capacity.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHealthGetClusterCapacity<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>>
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
                Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiHealthGetClusterCapacityQueryKey>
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
    return { ...getApiHealthGetClusterCapacityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHealthGetClusterFsidQueryKey() {
  return ['api', '/api/health/get_cluster_fsid'] as const
}

export function getApiHealthGetClusterFsidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthGetClusterFsidQueryKey>
  >({
    queryKey: getApiHealthGetClusterFsidQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.health.get_cluster_fsid.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHealthGetClusterFsid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>>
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
                Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiHealthGetClusterFsidQueryKey>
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
    return { ...getApiHealthGetClusterFsidQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHealthGetTelemetryStatusQueryKey() {
  return ['api', '/api/health/get_telemetry_status'] as const
}

export function getApiHealthGetTelemetryStatusQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiHealthGetTelemetryStatusQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.health.get_telemetry_status.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHealthGetTelemetryStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>>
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
                Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiHealthGetTelemetryStatusQueryKey>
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
    return { ...getApiHealthGetTelemetryStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHealthMinimalQueryKey() {
  return ['api', '/api/health/minimal'] as const
}

export function getApiHealthMinimalQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthMinimalQueryKey>
  >({
    queryKey: getApiHealthMinimalQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.health.minimal.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHealthMinimal<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiHealthMinimalQueryKey>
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
    return { ...getApiHealthMinimalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHealthSnapshotQueryKey() {
  return ['api', '/api/health/snapshot'] as const
}

export function getApiHealthSnapshotQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiHealthSnapshotQueryKey>
  >({
    queryKey: getApiHealthSnapshotQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.health.snapshot.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHealthSnapshot<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiHealthSnapshotQueryKey>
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
    return { ...getApiHealthSnapshotQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHostQueryKey(args: InferRequestType<typeof client.api.host.$get>) {
  return ['api', '/api/host', args] as const
}

export function getApiHostQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.host.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiHostQueryKey>
  >({
    queryKey: getApiHostQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.host.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiHost<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.host.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiHostQueryKey>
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
    return { ...getApiHostQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiHost<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.host.$post>,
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
    const mutationDefaults = getPostApiHostMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiHostHostnameQueryKey(
  args: InferRequestType<(typeof client.api.host)[':hostname']['$get']>,
) {
  return ['api', '/api/host/:hostname', args] as const
}

export function getApiHostHostnameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiHostHostnameQueryKey>
  >({
    queryKey: getApiHostHostnameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.host[':hostname'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiHostHostname<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.host)[':hostname']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiHostHostnameQueryKey>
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
    return { ...getApiHostHostnameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiHostHostname<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiHostHostnameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiHostHostname<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiHostHostnameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiHostHostnameDaemonsQueryKey(
  args: InferRequestType<(typeof client.api.host)[':hostname']['daemons']['$get']>,
) {
  return ['api', '/api/host/:hostname/daemons', args] as const
}

export function getApiHostHostnameDaemonsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['daemons']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['daemons']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiHostHostnameDaemonsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.host[':hostname'].daemons.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHostHostnameDaemons<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['daemons']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.host)[':hostname']['daemons']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiHostHostnameDaemonsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiHostHostnameDevicesQueryKey(
  args: InferRequestType<(typeof client.api.host)[':hostname']['devices']['$get']>,
) {
  return ['api', '/api/host/:hostname/devices', args] as const
}

export function getApiHostHostnameDevicesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['devices']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['devices']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiHostHostnameDevicesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.host[':hostname'].devices.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHostHostnameDevices<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['devices']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.host)[':hostname']['devices']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiHostHostnameDevicesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiHostHostnameIdentifyDevice<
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
                  ReturnType<(typeof client.api.host)[':hostname']['identify_device']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.host)[':hostname']['identify_device']['$post']>,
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
    const mutationDefaults = getPostApiHostHostnameIdentifyDeviceMutationOptions<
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

export function getApiHostHostnameInventoryQueryKey(
  args: InferRequestType<(typeof client.api.host)[':hostname']['inventory']['$get']>,
) {
  return ['api', '/api/host/:hostname/inventory', args] as const
}

export function getApiHostHostnameInventoryQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['inventory']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['inventory']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiHostHostnameInventoryQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.host[':hostname'].inventory.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHostHostnameInventory<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['inventory']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.host)[':hostname']['inventory']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiHostHostnameInventoryQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiHostHostnameSmartQueryKey(
  args: InferRequestType<(typeof client.api.host)[':hostname']['smart']['$get']>,
) {
  return ['api', '/api/host/:hostname/smart', args] as const
}

export function getApiHostHostnameSmartQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['smart']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['smart']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiHostHostnameSmartQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.host[':hostname'].smart.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiHostHostnameSmart<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.host)[':hostname']['smart']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.host)[':hostname']['smart']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiHostHostnameSmartQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiIscsiDiscoveryauthQueryKey() {
  return ['api', '/api/iscsi/discoveryauth'] as const
}

export function getApiIscsiDiscoveryauthQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiIscsiDiscoveryauthQueryKey>
  >({
    queryKey: getApiIscsiDiscoveryauthQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.iscsi.discoveryauth.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiIscsiDiscoveryauth<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiIscsiDiscoveryauthQueryKey>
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
    return { ...getApiIscsiDiscoveryauthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiIscsiDiscoveryauth<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.iscsi.discoveryauth.$put>,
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
    const mutationDefaults = getPutApiIscsiDiscoveryauthMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiIscsiTargetQueryKey() {
  return ['api', '/api/iscsi/target'] as const
}

export function getApiIscsiTargetQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiIscsiTargetQueryKey>
  >({
    queryKey: getApiIscsiTargetQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.iscsi.target.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiIscsiTarget<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiIscsiTargetQueryKey>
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
    return { ...getApiIscsiTargetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiIscsiTarget<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.iscsi.target.$post>,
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
    const mutationDefaults = getPostApiIscsiTargetMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiIscsiTargetTargetIqnQueryKey(
  args: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>,
) {
  return ['api', '/api/iscsi/target/:target_iqn', args] as const
}

export function getApiIscsiTargetTargetIqnQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiIscsiTargetTargetIqnQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.iscsi.target[':target_iqn'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiIscsiTargetTargetIqn<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiIscsiTargetTargetIqnQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiIscsiTargetTargetIqn<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiIscsiTargetTargetIqnMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiIscsiTargetTargetIqn<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiIscsiTargetTargetIqnMutationOptions<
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

export function getApiLogsAllQueryKey() {
  return ['api', '/api/logs/all'] as const
}

export function getApiLogsAllQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiLogsAllQueryKey>
  >({
    queryKey: getApiLogsAllQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.logs.all.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiLogsAll<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiLogsAllQueryKey>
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
    return { ...getApiLogsAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiLokiLabelNameValuesQueryKey(
  args: InferRequestType<(typeof client.api.loki.label)[':name']['values']['$get']>,
) {
  return ['api', '/api/loki/label/:name/values', args] as const
}

export function getApiLokiLabelNameValuesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.loki.label)[':name']['values']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.loki.label)[':name']['values']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiLokiLabelNameValuesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.loki.label[':name'].values.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiLokiLabelNameValues<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.loki.label)[':name']['values']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.loki.label)[':name']['values']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiLokiLabelNameValuesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiLokiLabelsQueryKey() {
  return ['api', '/api/loki/labels'] as const
}

export function getApiLokiLabelsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiLokiLabelsQueryKey>
  >({
    queryKey: getApiLokiLabelsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.loki.labels.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiLokiLabels<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiLokiLabelsQueryKey>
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
    return { ...getApiLokiLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiLokiQueryQueryKey() {
  return ['api', '/api/loki/query'] as const
}

export function getApiLokiQueryQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiLokiQueryQueryKey>
  >({
    queryKey: getApiLokiQueryQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.loki.query.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiLokiQuery<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiLokiQueryQueryKey>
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
    return { ...getApiLokiQueryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiLokiQueryRangeQueryKey() {
  return ['api', '/api/loki/query_range'] as const
}

export function getApiLokiQueryRangeQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiLokiQueryRangeQueryKey>
  >({
    queryKey: getApiLokiQueryRangeQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.loki.query_range.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiLokiQueryRange<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiLokiQueryRangeQueryKey>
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
    return { ...getApiLokiQueryRangeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiMgrModuleQueryKey() {
  return ['api', '/api/mgr/module'] as const
}

export function getApiMgrModuleQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiMgrModuleQueryKey>
  >({
    queryKey: getApiMgrModuleQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.mgr.module.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiMgrModule<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiMgrModuleQueryKey>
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
    return { ...getApiMgrModuleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiMgrModuleModuleNameQueryKey(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['$get']>,
) {
  return ['api', '/api/mgr/module/:module_name', args] as const
}

export function getApiMgrModuleModuleNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiMgrModuleModuleNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.mgr.module[':module_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiMgrModuleModuleName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.mgr.module)[':module_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiMgrModuleModuleNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiMgrModuleModuleName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiMgrModuleModuleNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiMgrModuleModuleNameDisable<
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
                  ReturnType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>,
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
    const mutationDefaults = getPostApiMgrModuleModuleNameDisableMutationOptions<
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

export function createPostApiMgrModuleModuleNameEnable<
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
                  ReturnType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>,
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
    const mutationDefaults = getPostApiMgrModuleModuleNameEnableMutationOptions<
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

export function getApiMgrModuleModuleNameOptionsQueryKey(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>,
) {
  return ['api', '/api/mgr/module/:module_name/options', args] as const
}

export function getApiMgrModuleModuleNameOptionsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiMgrModuleModuleNameOptionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.mgr.module[':module_name'].options.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiMgrModuleModuleNameOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiMgrModuleModuleNameOptionsQueryKey>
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
      ...getApiMgrModuleModuleNameOptionsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiMonitorQueryKey() {
  return ['api', '/api/monitor'] as const
}

export function getApiMonitorQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiMonitorQueryKey>
  >({
    queryKey: getApiMonitorQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.monitor.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiMonitor<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiMonitorQueryKey>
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
    return { ...getApiMonitorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiMotd<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.motd.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.motd.$post>,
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
    const mutationDefaults = getPostApiMotdMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiMotdClear<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<Awaited<ReturnType<typeof client.api.motd.clear.$delete>>>
              >
            >
          | undefined,
          TError,
          void,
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
    const mutationDefaults = getDeleteApiMotdClearMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiMultiClusterAuth<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiMultiClusterAuthMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiMultiClusterCheckTokenStatusQueryKey() {
  return ['api', '/api/multi-cluster/check_token_status'] as const
}

export function getApiMultiClusterCheckTokenStatusQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiMultiClusterCheckTokenStatusQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api['multi-cluster'].check_token_status.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiMultiClusterCheckTokenStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>>
      >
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
                Awaited<
                  ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiMultiClusterCheckTokenStatusQueryKey>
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
      ...getApiMultiClusterCheckTokenStatusQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiMultiClusterDeleteClusterClusterNameClusterUser<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserMutationOptions<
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

export function createPutApiMultiClusterEditCluster<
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
                Awaited<ReturnType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']>,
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
    const mutationDefaults = getPutApiMultiClusterEditClusterMutationOptions<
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

export function getApiMultiClusterGetConfigQueryKey() {
  return ['api', '/api/multi-cluster/get_config'] as const
}

export function getApiMultiClusterGetConfigQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiMultiClusterGetConfigQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api['multi-cluster'].get_config.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiMultiClusterGetConfig<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
      >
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
                Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiMultiClusterGetConfigQueryKey>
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
    return { ...getApiMultiClusterGetConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiMultiClusterGetPrometheusApiUrlQueryKey() {
  return ['api', '/api/multi-cluster/get_prometheus_api_url'] as const
}

export function getApiMultiClusterGetPrometheusApiUrlQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiMultiClusterGetPrometheusApiUrlQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api['multi-cluster'].get_prometheus_api_url.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiMultiClusterGetPrometheusApiUrl<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>>
      >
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
                Awaited<
                  ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiMultiClusterGetPrometheusApiUrlQueryKey>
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
      ...getApiMultiClusterGetPrometheusApiUrlQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiMultiClusterReconnectCluster<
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
                  ReturnType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>,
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
    const mutationDefaults = getPutApiMultiClusterReconnectClusterMutationOptions<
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

export function getApiMultiClusterSecurityConfigQueryKey() {
  return ['api', '/api/multi-cluster/security_config'] as const
}

export function getApiMultiClusterSecurityConfigQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiMultiClusterSecurityConfigQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api['multi-cluster'].security_config.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiMultiClusterSecurityConfig<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
      >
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
                Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiMultiClusterSecurityConfigQueryKey>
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
      ...getApiMultiClusterSecurityConfigQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiMultiClusterSetConfig<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiMultiClusterSetConfigMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiNfsGaneshaClusterQueryKey(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>,
) {
  return ['api', '/api/nfs-ganesha/cluster', args] as const
}

export function getApiNfsGaneshaClusterQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNfsGaneshaClusterQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api['nfs-ganesha'].cluster.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNfsGaneshaCluster<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiNfsGaneshaClusterQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiNfsGaneshaCluster<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiNfsGaneshaClusterMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiNfsGaneshaClusterClusterIdQueryKey(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>,
) {
  return ['api', '/api/nfs-ganesha/cluster/:cluster_id', args] as const
}

export function getApiNfsGaneshaClusterClusterIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNfsGaneshaClusterClusterIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api['nfs-ganesha'].cluster[':cluster_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNfsGaneshaClusterClusterId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<
    (typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']
  >,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiNfsGaneshaClusterClusterIdQueryKey>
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
      ...getApiNfsGaneshaClusterClusterIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiNfsGaneshaClusterClusterId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiNfsGaneshaClusterClusterIdMutationOptions<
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

export function getApiNfsGaneshaExportQueryKey(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$get']>,
) {
  return ['api', '/api/nfs-ganesha/export', args] as const
}

export function getApiNfsGaneshaExportQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNfsGaneshaExportQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api['nfs-ganesha'].export.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNfsGaneshaExport<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
    return { ...getApiNfsGaneshaExportQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiNfsGaneshaExport<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiNfsGaneshaExportMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiNfsGaneshaExportClusterIdExportIdQueryKey(
  args: InferRequestType<
    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
  >,
) {
  return ['api', '/api/nfs-ganesha/export/:cluster_id/:export_id', args] as const
}

export function getApiNfsGaneshaExportClusterIdExportIdQueryOptions<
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
  args: InferRequestType<
    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNfsGaneshaExportClusterIdExportIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNfsGaneshaExportClusterIdExportId<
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
  args: () => InferRequestType<
    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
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
                    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNfsGaneshaExportClusterIdExportIdQueryKey>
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
      ...getApiNfsGaneshaExportClusterIdExportIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiNfsGaneshaExportClusterIdExportId<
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
    const mutationDefaults = getPutApiNfsGaneshaExportClusterIdExportIdMutationOptions<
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

export function createDeleteApiNfsGaneshaExportClusterIdExportId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiNfsGaneshaExportClusterIdExportIdMutationOptions<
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

export function getApiNvmeofGatewayQueryKey(
  args: InferRequestType<typeof client.api.nvmeof.gateway.$get>,
) {
  return ['api', '/api/nvmeof/gateway', args] as const
}

export function getApiNvmeofGatewayQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.nvmeof.gateway.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayQueryKey>
  >({
    queryKey: getApiNvmeofGatewayQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.gateway.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiNvmeofGateway<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.nvmeof.gateway.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofGatewayQueryKey>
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
    return { ...getApiNvmeofGatewayQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiNvmeofGatewayGroupQueryKey() {
  return ['api', '/api/nvmeof/gateway/group'] as const
}

export function getApiNvmeofGatewayGroupQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayGroupQueryKey>
  >({
    queryKey: getApiNvmeofGatewayGroupQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.gateway.group.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofGatewayGroup<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofGatewayGroupQueryKey>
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
    return { ...getApiNvmeofGatewayGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiNvmeofGatewayIoStats<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiNvmeofGatewayIoStatsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiNvmeofGatewayListenerInfoNqnQueryKey(
  args: InferRequestType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>,
) {
  return ['api', '/api/nvmeof/gateway/listener_info/:nqn', args] as const
}

export function getApiNvmeofGatewayListenerInfoNqnQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofGatewayListenerInfoNqnQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.gateway.listener_info[':nqn'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofGatewayListenerInfoNqn<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiNvmeofGatewayListenerInfoNqnQueryKey>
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
      ...getApiNvmeofGatewayListenerInfoNqnQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiNvmeofGatewayLogLevelQueryKey(
  args: InferRequestType<typeof client.api.nvmeof.gateway.log_level.$get>,
) {
  return ['api', '/api/nvmeof/gateway/log_level', args] as const
}

export function getApiNvmeofGatewayLogLevelQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.log_level.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayLogLevelQueryKey>
  >({
    queryKey: getApiNvmeofGatewayLogLevelQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.gateway.log_level.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofGatewayLogLevel<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.nvmeof.gateway.log_level.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofGatewayLogLevelQueryKey>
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
      ...getApiNvmeofGatewayLogLevelQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiNvmeofGatewayLogLevel<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiNvmeofGatewayLogLevelMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiNvmeofGatewayRefreshNetwork<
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
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.refresh_network.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.nvmeof.gateway.refresh_network.$put>,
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
    const mutationDefaults = getPutApiNvmeofGatewayRefreshNetworkMutationOptions<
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

export function getApiNvmeofGatewayStatsQueryKey(
  args: InferRequestType<typeof client.api.nvmeof.gateway.stats.$get>,
) {
  return ['api', '/api/nvmeof/gateway/stats', args] as const
}

export function getApiNvmeofGatewayStatsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.stats.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayStatsQueryKey>
  >({
    queryKey: getApiNvmeofGatewayStatsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.gateway.stats.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofGatewayStats<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.nvmeof.gateway.stats.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofGatewayStatsQueryKey>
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
      ...getApiNvmeofGatewayStatsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiNvmeofGatewayThreadStatsQueryKey(
  args: InferRequestType<typeof client.api.nvmeof.gateway.thread_stats.$get>,
) {
  return ['api', '/api/nvmeof/gateway/thread_stats', args] as const
}

export function getApiNvmeofGatewayThreadStatsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.thread_stats.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofGatewayThreadStatsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.gateway.thread_stats.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofGatewayThreadStats<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.nvmeof.gateway.thread_stats.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiNvmeofGatewayThreadStatsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiNvmeofGatewayVersionQueryKey(
  args: InferRequestType<typeof client.api.nvmeof.gateway.version.$get>,
) {
  return ['api', '/api/nvmeof/gateway/version', args] as const
}

export function getApiNvmeofGatewayVersionQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.version.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofGatewayVersionQueryKey>
  >({
    queryKey: getApiNvmeofGatewayVersionQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.gateway.version.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofGatewayVersion<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.nvmeof.gateway.version.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofGatewayVersionQueryKey>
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
      ...getApiNvmeofGatewayVersionQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiNvmeofSpdkLogLevelQueryKey(
  args: InferRequestType<typeof client.api.nvmeof.spdk.log_level.$get>,
) {
  return ['api', '/api/nvmeof/spdk/log_level', args] as const
}

export function getApiNvmeofSpdkLogLevelQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.nvmeof.spdk.log_level.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSpdkLogLevelQueryKey>
  >({
    queryKey: getApiNvmeofSpdkLogLevelQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.spdk.log_level.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofSpdkLogLevel<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.nvmeof.spdk.log_level.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofSpdkLogLevelQueryKey>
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
      ...getApiNvmeofSpdkLogLevelQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiNvmeofSpdkLogLevel<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiNvmeofSpdkLogLevelMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiNvmeofSpdkLogLevelDisable<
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
                Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.disable.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.nvmeof.spdk.log_level.disable.$put>,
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
    const mutationDefaults = getPutApiNvmeofSpdkLogLevelDisableMutationOptions<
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

export function getApiNvmeofSubsystemQueryKey(
  args: InferRequestType<typeof client.api.nvmeof.subsystem.$get>,
) {
  return ['api', '/api/nvmeof/subsystem', args] as const
}

export function getApiNvmeofSubsystemQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.nvmeof.subsystem.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiNvmeofSubsystemQueryKey>
  >({
    queryKey: getApiNvmeofSubsystemQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.subsystem.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiNvmeofSubsystem<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.nvmeof.subsystem.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofSubsystemQueryKey>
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
    return { ...getApiNvmeofSubsystemQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiNvmeofSubsystem<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.nvmeof.subsystem.$post>,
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
    const mutationDefaults = getPostApiNvmeofSubsystemMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiNvmeofSubsystemNqnQueryKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn', args] as const
}

export function getApiNvmeofSubsystemNqnQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofSubsystemNqnQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofSubsystemNqn<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiNvmeofSubsystemNqnQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiNvmeofSubsystemNqn<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiNvmeofSubsystemNqnMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiNvmeofSubsystemNqnChangeKey<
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
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>,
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnChangeKeyMutationOptions<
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

export function getApiNvmeofSubsystemNqnConnectionQueryKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/connection', args] as const
}

export function getApiNvmeofSubsystemNqnConnectionQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofSubsystemNqnConnectionQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].connection.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofSubsystemNqnConnection<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiNvmeofSubsystemNqnConnectionQueryKey>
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
      ...getApiNvmeofSubsystemNqnConnectionQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiNvmeofSubsystemNqnHostQueryKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/host', args] as const
}

export function getApiNvmeofSubsystemNqnHostQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofSubsystemNqnHostQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].host.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofSubsystemNqnHost<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiNvmeofSubsystemNqnHostQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiNvmeofSubsystemNqnHost<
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
                Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']>,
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
    const mutationDefaults = getPostApiNvmeofSubsystemNqnHostMutationOptions<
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

export function createDeleteApiNvmeofSubsystemNqnHostHostNqn<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiNvmeofSubsystemNqnHostHostNqnMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey<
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
    const mutationDefaults =
      getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnHostHostNqnChangeKey<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKey<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnHostHostNqnDelKey<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyMutationOptions<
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

export function getApiNvmeofSubsystemNqnListenerQueryKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/listener', args] as const
}

export function getApiNvmeofSubsystemNqnListenerQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofSubsystemNqnListenerQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].listener.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofSubsystemNqnListener<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiNvmeofSubsystemNqnListenerQueryKey>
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
      ...getApiNvmeofSubsystemNqnListenerQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiNvmeofSubsystemNqnListener<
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
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>,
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
    const mutationDefaults = getPostApiNvmeofSubsystemNqnListenerMutationOptions<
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

export function createDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidMutationOptions<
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

export function getApiNvmeofSubsystemNqnNamespaceQueryKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace', args] as const
}

export function getApiNvmeofSubsystemNqnNamespaceQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofSubsystemNqnNamespaceQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofSubsystemNqnNamespace<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceQueryKey>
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
      ...getApiNvmeofSubsystemNqnNamespaceQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiNvmeofSubsystemNqnNamespace<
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
                  ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>,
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
    const mutationDefaults = getPostApiNvmeofSubsystemNqnNamespaceMutationOptions<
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

export function getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/list_hosts', args] as const
}

export function getApiNvmeofSubsystemNqnNamespaceListHostsQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace.list_hosts.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofSubsystemNqnNamespaceListHosts<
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
  args: () => InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceListHostsQueryKey>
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
      ...getApiNvmeofSubsystemNqnNamespaceListHostsQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/list_locations', args] as const
}

export function getApiNvmeofSubsystemNqnNamespaceListLocationsQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace.list_locations.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofSubsystemNqnNamespaceListLocations<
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
  args: () => InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceListLocationsQueryKey>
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
      ...getApiNvmeofSubsystemNqnNamespaceListLocationsQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiNvmeofSubsystemNqnNamespaceNsidQueryKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid', args] as const
}

export function getApiNvmeofSubsystemNqnNamespaceNsidQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofSubsystemNqnNamespaceNsidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofSubsystemNqnNamespaceNsid<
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
  args: () => InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceNsidQueryKey>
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
      ...getApiNvmeofSubsystemNqnNamespaceNsidQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiNvmeofSubsystemNqnNamespaceNsid<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiNvmeofSubsystemNqnNamespaceNsidMutationOptions<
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

export function createPatchApiNvmeofSubsystemNqnNamespaceNsid<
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
    const mutationDefaults = getPatchApiNvmeofSubsystemNqnNamespaceNsidMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidAddHost<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup<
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
    const mutationDefaults =
      getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocation<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility<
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
    const mutationDefaults =
      getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidDelHost<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostMutationOptions<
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

export function getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats', args] as const
}

export function getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].io_stats.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiNvmeofSubsystemNqnNamespaceNsidIoStats<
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
  args: () => InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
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
                    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryKey>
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
      ...getApiNvmeofSubsystemNqnNamespaceNsidIoStatsQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSize<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidResize<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidResizeMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidSetQos<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage<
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
    const mutationDefaults =
      getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnNamespaceNsidUnpin<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinMutationOptions<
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

export function createPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks<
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
    const mutationDefaults = getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksMutationOptions<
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

export function getApiOsdQueryKey(args: InferRequestType<typeof client.api.osd.$get>) {
  return ['api', '/api/osd', args] as const
}

export function getApiOsdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.osd.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiOsdQueryKey>
  >({
    queryKey: getApiOsdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.osd.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiOsd<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.osd.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiOsdQueryKey>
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
    return { ...getApiOsdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiOsd<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.osd.$post>,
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
    const mutationDefaults = getPostApiOsdMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiOsdFlagsQueryKey() {
  return ['api', '/api/osd/flags'] as const
}

export function getApiOsdFlagsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdFlagsQueryKey>
  >({
    queryKey: getApiOsdFlagsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.osd.flags.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiOsdFlags<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiOsdFlagsQueryKey>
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
    return { ...getApiOsdFlagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiOsdFlags<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.api.osd.flags.$put>,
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
    const mutationDefaults = getPutApiOsdFlagsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiOsdFlagsIndividualQueryKey() {
  return ['api', '/api/osd/flags/individual'] as const
}

export function getApiOsdFlagsIndividualQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdFlagsIndividualQueryKey>
  >({
    queryKey: getApiOsdFlagsIndividualQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.osd.flags.individual.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiOsdFlagsIndividual<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiOsdFlagsIndividualQueryKey>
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
    return { ...getApiOsdFlagsIndividualQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiOsdFlagsIndividual<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.osd.flags.individual.$put>,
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
    const mutationDefaults = getPutApiOsdFlagsIndividualMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiOsdSafeToDeleteQueryKey(
  args: InferRequestType<typeof client.api.osd.safe_to_delete.$get>,
) {
  return ['api', '/api/osd/safe_to_delete', args] as const
}

export function getApiOsdSafeToDeleteQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.osd.safe_to_delete.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSafeToDeleteQueryKey>
  >({
    queryKey: getApiOsdSafeToDeleteQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.osd.safe_to_delete.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiOsdSafeToDelete<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.osd.safe_to_delete.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiOsdSafeToDeleteQueryKey>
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
    return { ...getApiOsdSafeToDeleteQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiOsdSafeToDestroyQueryKey(
  args: InferRequestType<typeof client.api.osd.safe_to_destroy.$get>,
) {
  return ['api', '/api/osd/safe_to_destroy', args] as const
}

export function getApiOsdSafeToDestroyQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.osd.safe_to_destroy.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSafeToDestroyQueryKey>
  >({
    queryKey: getApiOsdSafeToDestroyQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.osd.safe_to_destroy.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiOsdSafeToDestroy<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.osd.safe_to_destroy.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiOsdSafeToDestroyQueryKey>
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
    return { ...getApiOsdSafeToDestroyQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiOsdSettingsQueryKey() {
  return ['api', '/api/osd/settings'] as const
}

export function getApiOsdSettingsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSettingsQueryKey>
  >({
    queryKey: getApiOsdSettingsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.osd.settings.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiOsdSettings<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiOsdSettingsQueryKey>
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
    return { ...getApiOsdSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiOsdSvcIdQueryKey(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['$get']>,
) {
  return ['api', '/api/osd/:svc_id', args] as const
}

export function getApiOsdSvcIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiOsdSvcIdQueryKey>
  >({
    queryKey: getApiOsdSvcIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.osd[':svc_id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiOsdSvcId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.osd)[':svc_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiOsdSvcIdQueryKey>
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
    return { ...getApiOsdSvcIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiOsdSvcId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.api.osd)[':svc_id']['$put']>,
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
    const mutationDefaults = getPutApiOsdSvcIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiOsdSvcId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiOsdSvcIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiOsdSvcIdDestroy<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiOsdSvcIdDestroyMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiOsdSvcIdDevicesQueryKey(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['devices']['$get']>,
) {
  return ['api', '/api/osd/:svc_id/devices', args] as const
}

export function getApiOsdSvcIdDevicesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['devices']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiOsdSvcIdDevicesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.osd[':svc_id'].devices.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiOsdSvcIdDevices<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.osd)[':svc_id']['devices']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
    return { ...getApiOsdSvcIdDevicesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiOsdSvcIdHistogramQueryKey(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>,
) {
  return ['api', '/api/osd/:svc_id/histogram', args] as const
}

export function getApiOsdSvcIdHistogramQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiOsdSvcIdHistogramQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.osd[':svc_id'].histogram.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiOsdSvcIdHistogram<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiOsdSvcIdHistogramQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiOsdSvcIdMark<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiOsdSvcIdMarkMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiOsdSvcIdPurge<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiOsdSvcIdPurgeMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiOsdSvcIdReweight<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiOsdSvcIdReweightMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiOsdSvcIdScrub<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiOsdSvcIdScrubMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiOsdSvcIdSmartQueryKey(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['smart']['$get']>,
) {
  return ['api', '/api/osd/:svc_id/smart', args] as const
}

export function getApiOsdSvcIdSmartQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['smart']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiOsdSvcIdSmartQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.osd[':svc_id'].smart.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiOsdSvcIdSmart<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.osd)[':svc_id']['smart']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
    return { ...getApiOsdSvcIdSmartQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiPerfCountersQueryKey() {
  return ['api', '/api/perf_counters'] as const
}

export function getApiPerfCountersQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiPerfCountersQueryKey>
  >({
    queryKey: getApiPerfCountersQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.perf_counters.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPerfCounters<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiPerfCountersQueryKey>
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
    return { ...getApiPerfCountersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPerfCountersMdsServiceIdQueryKey(
  args: InferRequestType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/mds/:service_id', args] as const
}

export function getApiPerfCountersMdsServiceIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiPerfCountersMdsServiceIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.perf_counters.mds[':service_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPerfCountersMdsServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiPerfCountersMdsServiceIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPerfCountersMgrServiceIdQueryKey(
  args: InferRequestType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/mgr/:service_id', args] as const
}

export function getApiPerfCountersMgrServiceIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiPerfCountersMgrServiceIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.perf_counters.mgr[':service_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPerfCountersMgrServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiPerfCountersMgrServiceIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPerfCountersMonServiceIdQueryKey(
  args: InferRequestType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/mon/:service_id', args] as const
}

export function getApiPerfCountersMonServiceIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiPerfCountersMonServiceIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.perf_counters.mon[':service_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPerfCountersMonServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiPerfCountersMonServiceIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPerfCountersOsdServiceIdQueryKey(
  args: InferRequestType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/osd/:service_id', args] as const
}

export function getApiPerfCountersOsdServiceIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiPerfCountersOsdServiceIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.perf_counters.osd[':service_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPerfCountersOsdServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiPerfCountersOsdServiceIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPerfCountersRbdMirrorServiceIdQueryKey(
  args: InferRequestType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/rbd-mirror/:service_id', args] as const
}

export function getApiPerfCountersRbdMirrorServiceIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiPerfCountersRbdMirrorServiceIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.perf_counters['rbd-mirror'][':service_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPerfCountersRbdMirrorServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<
    (typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']
  >,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiPerfCountersRbdMirrorServiceIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPerfCountersRgwServiceIdQueryKey(
  args: InferRequestType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/rgw/:service_id', args] as const
}

export function getApiPerfCountersRgwServiceIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiPerfCountersRgwServiceIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.perf_counters.rgw[':service_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPerfCountersRgwServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiPerfCountersRgwServiceIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPerfCountersTcmuRunnerServiceIdQueryKey(
  args: InferRequestType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/tcmu-runner/:service_id', args] as const
}

export function getApiPerfCountersTcmuRunnerServiceIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiPerfCountersTcmuRunnerServiceIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.perf_counters['tcmu-runner'][':service_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPerfCountersTcmuRunnerServiceId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<
    (typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']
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
                    (typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiPerfCountersTcmuRunnerServiceIdQueryKey>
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
      ...getApiPerfCountersTcmuRunnerServiceIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPoolQueryKey(args: InferRequestType<typeof client.api.pool.$get>) {
  return ['api', '/api/pool', args] as const
}

export function getApiPoolQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.pool.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiPoolQueryKey>
  >({
    queryKey: getApiPoolQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.pool.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiPool<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.pool.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiPoolQueryKey>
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
    return { ...getApiPoolQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiPool<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.pool.$post>,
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
    const mutationDefaults = getPostApiPoolMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPoolPoolNameQueryKey(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['$get']>,
) {
  return ['api', '/api/pool/:pool_name', args] as const
}

export function getApiPoolPoolNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPoolPoolNameQueryKey>
  >({
    queryKey: getApiPoolPoolNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.pool[':pool_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPoolPoolName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.pool)[':pool_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiPoolPoolNameQueryKey>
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
    return { ...getApiPoolPoolNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiPoolPoolName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiPoolPoolNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiPoolPoolName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiPoolPoolNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPoolPoolNameConfigurationQueryKey(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>,
) {
  return ['api', '/api/pool/:pool_name/configuration', args] as const
}

export function getApiPoolPoolNameConfigurationQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiPoolPoolNameConfigurationQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.pool[':pool_name'].configuration.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPoolPoolNameConfiguration<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiPoolPoolNameConfigurationQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiPoolPoolNameMigrate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiPoolPoolNameMigrateMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPrometheusQueryKey(
  args: InferRequestType<typeof client.api.prometheus.$get>,
) {
  return ['api', '/api/prometheus', args] as const
}

export function getApiPrometheusQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.prometheus.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusQueryKey>
  >({
    queryKey: getApiPrometheusQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.prometheus.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiPrometheus<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.prometheus.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiPrometheusQueryKey>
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
    return { ...getApiPrometheusQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiPrometheusAlertgroupQueryKey(
  args: InferRequestType<typeof client.api.prometheus.alertgroup.$get>,
) {
  return ['api', '/api/prometheus/alertgroup', args] as const
}

export function getApiPrometheusAlertgroupQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.prometheus.alertgroup.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusAlertgroupQueryKey>
  >({
    queryKey: getApiPrometheusAlertgroupQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.prometheus.alertgroup.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPrometheusAlertgroup<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.prometheus.alertgroup.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiPrometheusAlertgroupQueryKey>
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
      ...getApiPrometheusAlertgroupQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPrometheusDataQueryKey() {
  return ['api', '/api/prometheus/data'] as const
}

export function getApiPrometheusDataQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusDataQueryKey>
  >({
    queryKey: getApiPrometheusDataQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.prometheus.data.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPrometheusData<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiPrometheusDataQueryKey>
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
    return { ...getApiPrometheusDataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPrometheusNotificationsQueryKey() {
  return ['api', '/api/prometheus/notifications'] as const
}

export function getApiPrometheusNotificationsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusNotificationsQueryKey>
  >({
    queryKey: getApiPrometheusNotificationsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.prometheus.notifications.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPrometheusNotifications<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>>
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
                Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiPrometheusNotificationsQueryKey>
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
    return { ...getApiPrometheusNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPrometheusPrometheusQueryDataQueryKey() {
  return ['api', '/api/prometheus/prometheus_query_data'] as const
}

export function getApiPrometheusPrometheusQueryDataQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiPrometheusPrometheusQueryDataQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.prometheus.prometheus_query_data.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPrometheusPrometheusQueryData<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
      >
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
                Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiPrometheusPrometheusQueryDataQueryKey>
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
      ...getApiPrometheusPrometheusQueryDataQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiPrometheusRemoveRemoteWrite<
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
                Awaited<ReturnType<typeof client.api.prometheus.remove_remote_write.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.prometheus.remove_remote_write.$put>,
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
    const mutationDefaults = getPutApiPrometheusRemoveRemoteWriteMutationOptions<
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

export function getApiPrometheusRulesQueryKey() {
  return ['api', '/api/prometheus/rules'] as const
}

export function getApiPrometheusRulesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusRulesQueryKey>
  >({
    queryKey: getApiPrometheusRulesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.prometheus.rules.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPrometheusRules<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiPrometheusRulesQueryKey>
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
    return { ...getApiPrometheusRulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiPrometheusSetRemoteWrite<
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
                Awaited<ReturnType<typeof client.api.prometheus.set_remote_write.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.prometheus.set_remote_write.$put>,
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
    const mutationDefaults = getPutApiPrometheusSetRemoteWriteMutationOptions<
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

export function createPostApiPrometheusSilence<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silence.$post>>>
            >
          >,
          TError,
          void,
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
    const mutationDefaults = getPostApiPrometheusSilenceMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiPrometheusSilenceSId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiPrometheusSilenceSIdMutationOptions<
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

export function getApiPrometheusSilencesQueryKey() {
  return ['api', '/api/prometheus/silences'] as const
}

export function getApiPrometheusSilencesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiPrometheusSilencesQueryKey>
  >({
    queryKey: getApiPrometheusSilencesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.prometheus.silences.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiPrometheusSilences<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiPrometheusSilencesQueryKey>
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
    return { ...getApiPrometheusSilencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiRgwAccountsQueryKey(
  args: InferRequestType<typeof client.api.rgw.accounts.$get>,
) {
  return ['api', '/api/rgw/accounts', args] as const
}

export function getApiRgwAccountsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.rgw.accounts.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsQueryKey>
  >({
    queryKey: getApiRgwAccountsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.accounts.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRgwAccounts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.accounts.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwAccountsQueryKey>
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
    return { ...getApiRgwAccountsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiRgwAccounts<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.accounts.$post>,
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
    const mutationDefaults = getPostApiRgwAccountsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwAccountsExistsQueryKey(
  args: InferRequestType<typeof client.api.rgw.accounts.exists.$get>,
) {
  return ['api', '/api/rgw/accounts/exists', args] as const
}

export function getApiRgwAccountsExistsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.rgw.accounts.exists.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwAccountsExistsQueryKey>
  >({
    queryKey: getApiRgwAccountsExistsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.accounts.exists.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwAccountsExists<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.accounts.exists.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwAccountsExistsQueryKey>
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
      ...getApiRgwAccountsExistsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiRgwAccountsAccountIdQueryKey(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$get']>,
) {
  return ['api', '/api/rgw/accounts/:account_id', args] as const
}

export function getApiRgwAccountsAccountIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwAccountsAccountIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwAccountsAccountId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiRgwAccountsAccountIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwAccountsAccountId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwAccountsAccountId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwAccountsAccountIdMutationOptions<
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

export function createPutApiRgwAccountsAccountIdQuota<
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
                  ReturnType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>,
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
    const mutationDefaults = getPutApiRgwAccountsAccountIdQuotaMutationOptions<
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

export function createPutApiRgwAccountsAccountIdQuotaStatus<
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
    const mutationDefaults = getPutApiRgwAccountsAccountIdQuotaStatusMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesQueryKey(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>,
) {
  return ['api', '/api/rgw/accounts/:account_id/roles', args] as const
}

export function getApiRgwAccountsAccountIdRolesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwAccountsAccountIdRolesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwAccountsAccountIdRoles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiRgwAccountsAccountIdRolesQueryKey>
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
      ...getApiRgwAccountsAccountIdRolesQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwAccountsAccountIdRoles<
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
                  ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>,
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
    const mutationDefaults = getPutApiRgwAccountsAccountIdRolesMutationOptions<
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

export function createPostApiRgwAccountsAccountIdRoles<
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
                  ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>,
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
    const mutationDefaults = getPostApiRgwAccountsAccountIdRolesMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesRoleNameQueryKey(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
  >,
) {
  return ['api', '/api/rgw/accounts/:account_id/roles/:role_name', args] as const
}

export function getApiRgwAccountsAccountIdRolesRoleNameQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwAccountsAccountIdRolesRoleNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles[':role_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwAccountsAccountIdRolesRoleName<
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
  args: () => InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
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
                    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNameQueryKey>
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
      ...getApiRgwAccountsAccountIdRolesRoleNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiRgwAccountsAccountIdRolesRoleName<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwAccountsAccountIdRolesRoleNameMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
  >,
) {
  return ['api', '/api/rgw/accounts/:account_id/roles/:role_name/policy', args] as const
}

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles[':role_name'].policy.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwAccountsAccountIdRolesRoleNamePolicy<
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
  args: () => InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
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
                    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryKey>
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
      ...getApiRgwAccountsAccountIdRolesRoleNamePolicyQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostApiRgwAccountsAccountIdRolesRoleNamePolicy<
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
    const mutationDefaults = getPostApiRgwAccountsAccountIdRolesRoleNamePolicyMutationOptions<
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

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
  >,
) {
  return [
    'api',
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    args,
  ] as const
}

export function getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.accounts[':account_id'].roles[':role_name'].policy[':policy_name'].$get(
          args,
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  })
}

export function createApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName<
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
  args: () => InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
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
                    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryKey>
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
      ...getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameMutationOptions<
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

export function getApiRgwBucketQueryKey(args: InferRequestType<typeof client.api.rgw.bucket.$get>) {
  return ['api', '/api/rgw/bucket', args] as const
}

export function getApiRgwBucketQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.rgw.bucket.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketQueryKey>
  >({
    queryKey: getApiRgwBucketQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.bucket.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRgwBucket<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.bucket.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwBucketQueryKey>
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
    return { ...getApiRgwBucketQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiRgwBucket<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.bucket.$post>,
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
    const mutationDefaults = getPostApiRgwBucketMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwBucketDeleteEncryption<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwBucketDeleteEncryptionMutationOptions<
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

export function getApiRgwBucketGetEncryptionQueryKey(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryption.$get>,
) {
  return ['api', '/api/rgw/bucket/getEncryption', args] as const
}

export function getApiRgwBucketGetEncryptionQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryption.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketGetEncryptionQueryKey>
  >({
    queryKey: getApiRgwBucketGetEncryptionQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.bucket.getEncryption.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwBucketGetEncryption<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.bucket.getEncryption.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwBucketGetEncryptionQueryKey>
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
      ...getApiRgwBucketGetEncryptionQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiRgwBucketGetEncryptionConfigQueryKey(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>,
) {
  return ['api', '/api/rgw/bucket/getEncryptionConfig', args] as const
}

export function getApiRgwBucketGetEncryptionConfigQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwBucketGetEncryptionConfigQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.bucket.getEncryptionConfig.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwBucketGetEncryptionConfig<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiRgwBucketGetEncryptionConfigQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiRgwBucketLifecycleQueryKey(
  args: InferRequestType<typeof client.api.rgw.bucket.lifecycle.$get>,
) {
  return ['api', '/api/rgw/bucket/lifecycle', args] as const
}

export function getApiRgwBucketLifecycleQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.rgw.bucket.lifecycle.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketLifecycleQueryKey>
  >({
    queryKey: getApiRgwBucketLifecycleQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.bucket.lifecycle.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwBucketLifecycle<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.bucket.lifecycle.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwBucketLifecycleQueryKey>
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
      ...getApiRgwBucketLifecycleQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwBucketLifecycle<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.bucket.lifecycle.$put>,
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
    const mutationDefaults = getPutApiRgwBucketLifecycleMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwBucketNotificationQueryKey(
  args: InferRequestType<typeof client.api.rgw.bucket.notification.$get>,
) {
  return ['api', '/api/rgw/bucket/notification', args] as const
}

export function getApiRgwBucketNotificationQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.rgw.bucket.notification.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketNotificationQueryKey>
  >({
    queryKey: getApiRgwBucketNotificationQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.bucket.notification.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwBucketNotification<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.bucket.notification.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwBucketNotificationQueryKey>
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
      ...getApiRgwBucketNotificationQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwBucketNotification<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwBucketNotificationMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwBucketNotification<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwBucketNotificationMutationOptions<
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

export function getApiRgwBucketRatelimitQueryKey(
  args: InferRequestType<typeof client.api.rgw.bucket.ratelimit.$get>,
) {
  return ['api', '/api/rgw/bucket/ratelimit', args] as const
}

export function getApiRgwBucketRatelimitQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.rgw.bucket.ratelimit.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketRatelimitQueryKey>
  >({
    queryKey: getApiRgwBucketRatelimitQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.bucket.ratelimit.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwBucketRatelimit<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.bucket.ratelimit.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwBucketRatelimitQueryKey>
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
      ...getApiRgwBucketRatelimitQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwBucketSetEncryptionConfig<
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
                Awaited<ReturnType<typeof client.api.rgw.bucket.setEncryptionConfig.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.bucket.setEncryptionConfig.$put>,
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
    const mutationDefaults = getPutApiRgwBucketSetEncryptionConfigMutationOptions<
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

export function getApiRgwBucketBucketQueryKey(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$get']>,
) {
  return ['api', '/api/rgw/bucket/:bucket', args] as const
}

export function getApiRgwBucketBucketQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwBucketBucketQueryKey>
  >({
    queryKey: getApiRgwBucketBucketQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.bucket[':bucket'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwBucketBucket<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwBucketBucketQueryKey>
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
    return { ...getApiRgwBucketBucketQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiRgwBucketBucket<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwBucketBucketMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwBucketBucket<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwBucketBucketMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwBucketUidRatelimitQueryKey(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>,
) {
  return ['api', '/api/rgw/bucket/:uid/ratelimit', args] as const
}

export function getApiRgwBucketUidRatelimitQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwBucketUidRatelimitQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.bucket[':uid'].ratelimit.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwBucketUidRatelimit<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiRgwBucketUidRatelimitQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwBucketUidRatelimit<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwBucketUidRatelimitMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwDaemonQueryKey() {
  return ['api', '/api/rgw/daemon'] as const
}

export function getApiRgwDaemonQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwDaemonQueryKey>
  >({
    queryKey: getApiRgwDaemonQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.daemon.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRgwDaemon<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwDaemonQueryKey>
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
    return { ...getApiRgwDaemonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutApiRgwDaemonSetMultisiteConfig<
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
                Awaited<ReturnType<typeof client.api.rgw.daemon.set_multisite_config.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.daemon.set_multisite_config.$put>,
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
    const mutationDefaults = getPutApiRgwDaemonSetMultisiteConfigMutationOptions<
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

export function getApiRgwDaemonSvcIdQueryKey(
  args: InferRequestType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>,
) {
  return ['api', '/api/rgw/daemon/:svc_id', args] as const
}

export function getApiRgwDaemonSvcIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwDaemonSvcIdQueryKey>
  >({
    queryKey: getApiRgwDaemonSvcIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.daemon[':svc_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwDaemonSvcId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwDaemonSvcIdQueryKey>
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
    return { ...getApiRgwDaemonSvcIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiRgwMultisiteSyncFlow<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwMultisiteSyncFlowMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdMutationOptions<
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

export function createPutApiRgwMultisiteSyncPipe<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwMultisiteSyncPipeMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwMultisiteSyncPipeGroupIdPipeId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdMutationOptions<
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

export function getApiRgwMultisiteSyncPolicyQueryKey(
  args: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>,
) {
  return ['api', '/api/rgw/multisite/sync-policy', args] as const
}

export function getApiRgwMultisiteSyncPolicyQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwMultisiteSyncPolicyQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.multisite['sync-policy'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwMultisiteSyncPolicy<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiRgwMultisiteSyncPolicyQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwMultisiteSyncPolicyGroup<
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
                Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>,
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
    const mutationDefaults = getPutApiRgwMultisiteSyncPolicyGroupMutationOptions<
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

export function createPostApiRgwMultisiteSyncPolicyGroup<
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
                Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>,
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
    const mutationDefaults = getPostApiRgwMultisiteSyncPolicyGroupMutationOptions<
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

export function getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey(
  args: InferRequestType<
    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
  >,
) {
  return ['api', '/api/rgw/multisite/sync-policy-group/:group_id', args] as const
}

export function getApiRgwMultisiteSyncPolicyGroupGroupIdQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.multisite['sync-policy-group'][':group_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwMultisiteSyncPolicyGroupGroupId<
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
  args: () => InferRequestType<
    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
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
                    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwMultisiteSyncPolicyGroupGroupIdQueryKey>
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
      ...getApiRgwMultisiteSyncPolicyGroupGroupIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiRgwMultisiteSyncPolicyGroupGroupId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdMutationOptions<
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

export function getApiRgwMultisiteSyncStatusQueryKey(
  args: InferRequestType<typeof client.api.rgw.multisite.sync_status.$get>,
) {
  return ['api', '/api/rgw/multisite/sync_status', args] as const
}

export function getApiRgwMultisiteSyncStatusQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.rgw.multisite.sync_status.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwMultisiteSyncStatusQueryKey>
  >({
    queryKey: getApiRgwMultisiteSyncStatusQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.multisite.sync_status.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwMultisiteSyncStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.multisite.sync_status.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwMultisiteSyncStatusQueryKey>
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
      ...getApiRgwMultisiteSyncStatusQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiRgwRealmQueryKey(args: InferRequestType<typeof client.api.rgw.realm.$get>) {
  return ['api', '/api/rgw/realm', args] as const
}

export function getApiRgwRealmQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.rgw.realm.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwRealmQueryKey>
  >({
    queryKey: getApiRgwRealmQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.realm.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRgwRealm<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.realm.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwRealmQueryKey>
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
    return { ...getApiRgwRealmQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiRgwRealm<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.rgw.realm.$post>,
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
    const mutationDefaults = getPostApiRgwRealmMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwRealmGetAllRealmsInfoQueryKey() {
  return ['api', '/api/rgw/realm/get_all_realms_info'] as const
}

export function getApiRgwRealmGetAllRealmsInfoQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwRealmGetAllRealmsInfoQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.realm.get_all_realms_info.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwRealmGetAllRealmsInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
      >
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
                Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwRealmGetAllRealmsInfoQueryKey>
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
    return { ...getApiRgwRealmGetAllRealmsInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiRgwRealmGetRealmTokensQueryKey() {
  return ['api', '/api/rgw/realm/get_realm_tokens'] as const
}

export function getApiRgwRealmGetRealmTokensQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwRealmGetRealmTokensQueryKey>
  >({
    queryKey: getApiRgwRealmGetRealmTokensQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.realm.get_realm_tokens.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwRealmGetRealmTokens<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>>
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
                Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwRealmGetRealmTokensQueryKey>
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
    return { ...getApiRgwRealmGetRealmTokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiRgwRealmImportRealmToken<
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
                Awaited<ReturnType<typeof client.api.rgw.realm.import_realm_token.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.realm.import_realm_token.$post>,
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
    const mutationDefaults = getPostApiRgwRealmImportRealmTokenMutationOptions<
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

export function getApiRgwRealmRealmNameQueryKey(
  args: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$get']>,
) {
  return ['api', '/api/rgw/realm/:realm_name', args] as const
}

export function getApiRgwRealmRealmNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwRealmRealmNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.realm[':realm_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwRealmRealmName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiRgwRealmRealmNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwRealmRealmName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwRealmRealmNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwRealmRealmName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwRealmRealmNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwSiteQueryKey(args: InferRequestType<typeof client.api.rgw.site.$get>) {
  return ['api', '/api/rgw/site', args] as const
}

export function getApiRgwSiteQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.rgw.site.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiRgwSiteQueryKey>
  >({
    queryKey: getApiRgwSiteQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.site.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRgwSite<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.site.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwSiteQueryKey>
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
    return { ...getApiRgwSiteQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiRgwTopicQueryKey() {
  return ['api', '/api/rgw/topic'] as const
}

export function getApiRgwTopicQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwTopicQueryKey>
  >({
    queryKey: getApiRgwTopicQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.topic.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRgwTopic<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwTopicQueryKey>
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
    return { ...getApiRgwTopicQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiRgwTopic<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.rgw.topic.$post>,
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
    const mutationDefaults = getPostApiRgwTopicMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwTopicKeyQueryKey(
  args: InferRequestType<(typeof client.api.rgw.topic)[':key']['$get']>,
) {
  return ['api', '/api/rgw/topic/:key', args] as const
}

export function getApiRgwTopicKeyQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.topic)[':key']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwTopicKeyQueryKey>
  >({
    queryKey: getApiRgwTopicKeyQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.topic[':key'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRgwTopicKey<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.topic)[':key']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwTopicKeyQueryKey>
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
    return { ...getApiRgwTopicKeyQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteApiRgwTopicKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwTopicKeyMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwUserQueryKey(args: InferRequestType<typeof client.api.rgw.user.$get>) {
  return ['api', '/api/rgw/user', args] as const
}

export function getApiRgwUserQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.rgw.user.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiRgwUserQueryKey>
  >({
    queryKey: getApiRgwUserQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.user.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRgwUser<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.user.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwUserQueryKey>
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
    return { ...getApiRgwUserQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiRgwUser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.rgw.user.$post>,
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
    const mutationDefaults = getPostApiRgwUserMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwUserGetEmailsQueryKey(
  args: InferRequestType<typeof client.api.rgw.user.get_emails.$get>,
) {
  return ['api', '/api/rgw/user/get_emails', args] as const
}

export function getApiRgwUserGetEmailsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.rgw.user.get_emails.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwUserGetEmailsQueryKey>
  >({
    queryKey: getApiRgwUserGetEmailsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.user.get_emails.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwUserGetEmails<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.user.get_emails.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwUserGetEmailsQueryKey>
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
    return { ...getApiRgwUserGetEmailsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiRgwUserRatelimitQueryKey(
  args: InferRequestType<typeof client.api.rgw.user.ratelimit.$get>,
) {
  return ['api', '/api/rgw/user/ratelimit', args] as const
}

export function getApiRgwUserRatelimitQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.rgw.user.ratelimit.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwUserRatelimitQueryKey>
  >({
    queryKey: getApiRgwUserRatelimitQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.user.ratelimit.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwUserRatelimit<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.user.ratelimit.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwUserRatelimitQueryKey>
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
    return { ...getApiRgwUserRatelimitQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiRgwUserUidQueryKey(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['$get']>,
) {
  return ['api', '/api/rgw/user/:uid', args] as const
}

export function getApiRgwUserUidQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwUserUidQueryKey>
  >({
    queryKey: getApiRgwUserUidQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.user[':uid'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRgwUserUid<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.user)[':uid']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwUserUidQueryKey>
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
    return { ...getApiRgwUserUidQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiRgwUserUid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwUserUidMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwUserUid<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwUserUidMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiRgwUserUidCapability<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiRgwUserUidCapabilityMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwUserUidCapability<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwUserUidCapabilityMutationOptions<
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

export function createPostApiRgwUserUidKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiRgwUserUidKeyMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwUserUidKey<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwUserUidKeyMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwUserUidQuotaQueryKey(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>,
) {
  return ['api', '/api/rgw/user/:uid/quota', args] as const
}

export function getApiRgwUserUidQuotaQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwUserUidQuotaQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.user[':uid'].quota.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwUserUidQuota<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
    return { ...getApiRgwUserUidQuotaQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiRgwUserUidQuota<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwUserUidQuotaMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwUserUidRatelimitQueryKey(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>,
) {
  return ['api', '/api/rgw/user/:uid/ratelimit', args] as const
}

export function getApiRgwUserUidRatelimitQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwUserUidRatelimitQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.user[':uid'].ratelimit.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwUserUidRatelimit<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiRgwUserUidRatelimitQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwUserUidRatelimit<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwUserUidRatelimitMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiRgwUserUidSubuser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiRgwUserUidSubuserMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwUserUidSubuserSubuser<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwUserUidSubuserSubuserMutationOptions<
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

export function getApiRgwZoneQueryKey() {
  return ['api', '/api/rgw/zone'] as const
}

export function getApiRgwZoneQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneQueryKey>
  >({
    queryKey: getApiRgwZoneQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.zone.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRgwZone<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwZoneQueryKey>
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
    return { ...getApiRgwZoneQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiRgwZone<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.rgw.zone.$post>,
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
    const mutationDefaults = getPostApiRgwZoneMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiRgwZoneCreateSystemUser<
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
                Awaited<ReturnType<typeof client.api.rgw.zone.create_system_user.$put>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.zone.create_system_user.$put>,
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
    const mutationDefaults = getPutApiRgwZoneCreateSystemUserMutationOptions<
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

export function getApiRgwZoneGetAllZonesInfoQueryKey() {
  return ['api', '/api/rgw/zone/get_all_zones_info'] as const
}

export function getApiRgwZoneGetAllZonesInfoQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwZoneGetAllZonesInfoQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.zone.get_all_zones_info.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwZoneGetAllZonesInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>>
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
                Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwZoneGetAllZonesInfoQueryKey>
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
    return { ...getApiRgwZoneGetAllZonesInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiRgwZoneGetPoolNamesQueryKey() {
  return ['api', '/api/rgw/zone/get_pool_names'] as const
}

export function getApiRgwZoneGetPoolNamesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneGetPoolNamesQueryKey>
  >({
    queryKey: getApiRgwZoneGetPoolNamesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.zone.get_pool_names.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwZoneGetPoolNames<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>>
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
                Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwZoneGetPoolNamesQueryKey>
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
    return { ...getApiRgwZoneGetPoolNamesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiRgwZoneGetUserListQueryKey(
  args: InferRequestType<typeof client.api.rgw.zone.get_user_list.$get>,
) {
  return ['api', '/api/rgw/zone/get_user_list', args] as const
}

export function getApiRgwZoneGetUserListQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.rgw.zone.get_user_list.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZoneGetUserListQueryKey>
  >({
    queryKey: getApiRgwZoneGetUserListQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.zone.get_user_list.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwZoneGetUserList<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.rgw.zone.get_user_list.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwZoneGetUserListQueryKey>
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
      ...getApiRgwZoneGetUserListQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwZoneStorageClass<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwZoneStorageClassMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiRgwZoneStorageClass<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiRgwZoneStorageClassMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwZoneZoneNameQueryKey(
  args: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$get']>,
) {
  return ['api', '/api/rgw/zone/:zone_name', args] as const
}

export function getApiRgwZoneZoneNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwZoneZoneNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.zone[':zone_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwZoneZoneName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
    return { ...getApiRgwZoneZoneNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiRgwZoneZoneName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiRgwZoneZoneNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRgwZoneZoneName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwZoneZoneNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwZonegroupQueryKey() {
  return ['api', '/api/rgw/zonegroup'] as const
}

export function getApiRgwZonegroupQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiRgwZonegroupQueryKey>
  >({
    queryKey: getApiRgwZonegroupQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.zonegroup.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwZonegroup<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwZonegroupQueryKey>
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
    return { ...getApiRgwZonegroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiRgwZonegroup<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.rgw.zonegroup.$post>,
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
    const mutationDefaults = getPostApiRgwZonegroupMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRgwZonegroupGetAllZonegroupsInfoQueryKey() {
  return ['api', '/api/rgw/zonegroup/get_all_zonegroups_info'] as const
}

export function getApiRgwZonegroupGetAllZonegroupsInfoQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwZonegroupGetAllZonegroupsInfoQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.zonegroup.get_all_zonegroups_info.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwZonegroupGetAllZonegroupsInfo<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
      >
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
                Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwZonegroupGetAllZonegroupsInfoQueryKey>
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
      ...getApiRgwZonegroupGetAllZonegroupsInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey(
  args: InferRequestType<
    (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
  >,
) {
  return [
    'api',
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id',
    args,
  ] as const
}

export function getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryOptions<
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
  args: InferRequestType<
    (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.zonegroup.get_placement_target_by_placement_id[':placement_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId<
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
  args: () => InferRequestType<
    (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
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
                    (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
                  >
                >
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryKey>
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
      ...getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdQueryOptions<TData, TError>(
        args(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwZonegroupStorageClass<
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
                Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']>,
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
    const mutationDefaults = getPutApiRgwZonegroupStorageClassMutationOptions<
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

export function createPostApiRgwZonegroupStorageClass<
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
                Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']>,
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
    const mutationDefaults = getPostApiRgwZonegroupStorageClassMutationOptions<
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

export function createDeleteApiRgwZonegroupStorageClassPlacementIdStorageClass<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassMutationOptions<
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

export function getApiRgwZonegroupZonegroupNameQueryKey(
  args: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>,
) {
  return ['api', '/api/rgw/zonegroup/:zonegroup_name', args] as const
}

export function getApiRgwZonegroupZonegroupNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiRgwZonegroupZonegroupNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.rgw.zonegroup[':zonegroup_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiRgwZonegroupZonegroupName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiRgwZonegroupZonegroupNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiRgwZonegroupZonegroupName<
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
                Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']>,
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
    const mutationDefaults = getPutApiRgwZonegroupZonegroupNameMutationOptions<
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

export function createDeleteApiRgwZonegroupZonegroupName<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRgwZonegroupZonegroupNameMutationOptions<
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

export function getApiRoleQueryKey() {
  return ['api', '/api/role'] as const
}

export function getApiRoleQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiRoleQueryKey>
  >({
    queryKey: getApiRoleQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.role.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRole<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiRoleQueryKey>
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
    return { ...getApiRoleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiRole<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.role.$post>,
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
    const mutationDefaults = getPostApiRoleMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiRoleNameQueryKey(
  args: InferRequestType<(typeof client.api.role)[':name']['$get']>,
) {
  return ['api', '/api/role/:name', args] as const
}

export function getApiRoleNameQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.role)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiRoleNameQueryKey>
  >({
    queryKey: getApiRoleNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.role[':name'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiRoleName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.role)[':name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiRoleNameQueryKey>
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
    return { ...getApiRoleNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiRoleName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.api.role)[':name']['$put']>,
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
    const mutationDefaults = getPutApiRoleNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiRoleName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiRoleNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiRoleNameClone<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiRoleNameCloneMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiServiceQueryKey(args: InferRequestType<typeof client.api.service.$get>) {
  return ['api', '/api/service', args] as const
}

export function getApiServiceQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.service.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiServiceQueryKey>
  >({
    queryKey: getApiServiceQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.service.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiService<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.service.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiServiceQueryKey>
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
    return { ...getApiServiceQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiService<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.service.$post>,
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
    const mutationDefaults = getPostApiServiceMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiServiceCertificateQueryKey(
  args: InferRequestType<typeof client.api.service.certificate.$get>,
) {
  return ['api', '/api/service/certificate', args] as const
}

export function getApiServiceCertificateQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.api.service.certificate.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiServiceCertificateQueryKey>
  >({
    queryKey: getApiServiceCertificateQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.service.certificate.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiServiceCertificate<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.service.certificate.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiServiceCertificateQueryKey>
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
      ...getApiServiceCertificateQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiServiceCertificateRootCaQueryKey() {
  return ['api', '/api/service/certificate/root-ca'] as const
}

export function getApiServiceCertificateRootCaQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getApiServiceCertificateRootCaQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.service.certificate['root-ca'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiServiceCertificateRootCa<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
      >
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
                Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiServiceCertificateRootCaQueryKey>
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
    return { ...getApiServiceCertificateRootCaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiServiceCertificateServiceNameQueryKey(
  args: InferRequestType<(typeof client.api.service.certificate)[':service_name']['$get']>,
) {
  return ['api', '/api/service/certificate/:service_name', args] as const
}

export function getApiServiceCertificateServiceNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service.certificate)[':service_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.service.certificate)[':service_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiServiceCertificateServiceNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.service.certificate[':service_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiServiceCertificateServiceName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service.certificate)[':service_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.service.certificate)[':service_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiServiceCertificateServiceNameQueryKey>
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
      ...getApiServiceCertificateServiceNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiServiceKnownTypesQueryKey() {
  return ['api', '/api/service/known_types'] as const
}

export function getApiServiceKnownTypesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiServiceKnownTypesQueryKey>
  >({
    queryKey: getApiServiceKnownTypesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.service.known_types.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiServiceKnownTypes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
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
              typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiServiceKnownTypesQueryKey>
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
    return { ...getApiServiceKnownTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiServiceServiceNameQueryKey(
  args: InferRequestType<(typeof client.api.service)[':service_name']['$get']>,
) {
  return ['api', '/api/service/:service_name', args] as const
}

export function getApiServiceServiceNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service)[':service_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.service)[':service_name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiServiceServiceNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.service[':service_name'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiServiceServiceName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service)[':service_name']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.service)[':service_name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiServiceServiceNameQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutApiServiceServiceName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiServiceServiceNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiServiceServiceName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiServiceServiceNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiServiceServiceNameDaemonsQueryKey(
  args: InferRequestType<(typeof client.api.service)[':service_name']['daemons']['$get']>,
) {
  return ['api', '/api/service/:service_name/daemons', args] as const
}

export function getApiServiceServiceNameDaemonsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service)[':service_name']['daemons']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.service)[':service_name']['daemons']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiServiceServiceNameDaemonsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.service[':service_name'].daemons.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiServiceServiceNameDaemons<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.service)[':service_name']['daemons']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.service)[':service_name']['daemons']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiServiceServiceNameDaemonsQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiSettingsQueryKey(args: InferRequestType<typeof client.api.settings.$get>) {
  return ['api', '/api/settings', args] as const
}

export function getApiSettingsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.settings.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiSettingsQueryKey>
  >({
    queryKey: getApiSettingsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.settings.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiSettings<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.settings.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiSettingsQueryKey>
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
    return { ...getApiSettingsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiSettings<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$put>>>>
          >,
          TError,
          void,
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
    const mutationDefaults = getPutApiSettingsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSettingsNameQueryKey(
  args: InferRequestType<(typeof client.api.settings)[':name']['$get']>,
) {
  return ['api', '/api/settings/:name', args] as const
}

export function getApiSettingsNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.settings)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiSettingsNameQueryKey>
  >({
    queryKey: getApiSettingsNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.settings[':name'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiSettingsName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.settings)[':name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiSettingsNameQueryKey>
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
    return { ...getApiSettingsNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiSettingsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiSettingsNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiSettingsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiSettingsNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSmbClusterQueryKey() {
  return ['api', '/api/smb/cluster'] as const
}

export function getApiSmbClusterQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbClusterQueryKey>
  >({
    queryKey: getApiSmbClusterQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.smb.cluster.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiSmbCluster<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiSmbClusterQueryKey>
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
    return { ...getApiSmbClusterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiSmbCluster<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.smb.cluster.$post>,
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
    const mutationDefaults = getPostApiSmbClusterMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSmbClusterClusterIdQueryKey(
  args: InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>,
) {
  return ['api', '/api/smb/cluster/:cluster_id', args] as const
}

export function getApiSmbClusterClusterIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiSmbClusterClusterIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.smb.cluster[':cluster_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiSmbClusterClusterId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiSmbClusterClusterIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiSmbClusterClusterId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiSmbClusterClusterIdMutationOptions<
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

export function getApiSmbJoinauthQueryKey() {
  return ['api', '/api/smb/joinauth'] as const
}

export function getApiSmbJoinauthQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbJoinauthQueryKey>
  >({
    queryKey: getApiSmbJoinauthQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.smb.joinauth.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiSmbJoinauth<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiSmbJoinauthQueryKey>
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
    return { ...getApiSmbJoinauthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiSmbJoinauth<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.smb.joinauth.$post>,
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
    const mutationDefaults = getPostApiSmbJoinauthMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSmbJoinauthAuthIdQueryKey(
  args: InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>,
) {
  return ['api', '/api/smb/joinauth/:auth_id', args] as const
}

export function getApiSmbJoinauthAuthIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiSmbJoinauthAuthIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.smb.joinauth[':auth_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiSmbJoinauthAuthId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiSmbJoinauthAuthIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiSmbJoinauthAuthId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiSmbJoinauthAuthIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSmbShareQueryKey(args: InferRequestType<typeof client.api.smb.share.$get>) {
  return ['api', '/api/smb/share', args] as const
}

export function getApiSmbShareQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.smb.share.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbShareQueryKey>
  >({
    queryKey: getApiSmbShareQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.smb.share.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiSmbShare<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.smb.share.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiSmbShareQueryKey>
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
    return { ...getApiSmbShareQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPostApiSmbShare<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.smb.share.$post>,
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
    const mutationDefaults = getPostApiSmbShareMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutApiSmbShareQos<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.qos.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.smb.share.qos.$put>,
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
    const mutationDefaults = getPutApiSmbShareQosMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSmbShareClusterIdShareIdQueryKey(
  args: InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>,
) {
  return ['api', '/api/smb/share/:cluster_id/:share_id', args] as const
}

export function getApiSmbShareClusterIdShareIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiSmbShareClusterIdShareIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.smb.share[':cluster_id'][':share_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiSmbShareClusterIdShareId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiSmbShareClusterIdShareIdQueryKey>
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
      ...getApiSmbShareClusterIdShareIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiSmbShareClusterIdShareId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiSmbShareClusterIdShareIdMutationOptions<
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

export function getApiSmbUsersgroupsQueryKey() {
  return ['api', '/api/smb/usersgroups'] as const
}

export function getApiSmbUsersgroupsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiSmbUsersgroupsQueryKey>
  >({
    queryKey: getApiSmbUsersgroupsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.smb.usersgroups.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiSmbUsersgroups<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiSmbUsersgroupsQueryKey>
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
    return { ...getApiSmbUsersgroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiSmbUsersgroups<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.api.smb.usersgroups.$post>,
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
    const mutationDefaults = getPostApiSmbUsersgroupsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSmbUsersgroupsUsersGroupsIdQueryKey(
  args: InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>,
) {
  return ['api', '/api/smb/usersgroups/:users_groups_id', args] as const
}

export function getApiSmbUsersgroupsUsersGroupsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getApiSmbUsersgroupsUsersGroupsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.smb.usersgroups[':users_groups_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createApiSmbUsersgroupsUsersGroupsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
      ...getApiSmbUsersgroupsUsersGroupsIdQueryOptions<TData, TError>(args(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteApiSmbUsersgroupsUsersGroupsId<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiSmbUsersgroupsUsersGroupsIdMutationOptions<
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

export function getApiSummaryQueryKey() {
  return ['api', '/api/summary'] as const
}

export function getApiSummaryQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiSummaryQueryKey>
  >({
    queryKey: getApiSummaryQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.summary.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiSummary<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiSummaryQueryKey>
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
    return { ...getApiSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTaskQueryKey(args: InferRequestType<typeof client.api.task.$get>) {
  return ['api', '/api/task', args] as const
}

export function getApiTaskQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.task.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiTaskQueryKey>
  >({
    queryKey: getApiTaskQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.task.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiTask<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.task.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiTaskQueryKey>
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
    return { ...getApiTaskQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiTelemetry<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.api.telemetry.$put>,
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
    const mutationDefaults = getPutApiTelemetryMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTelemetryReportQueryKey(
  args: InferRequestType<typeof client.api.telemetry.report.$get>,
) {
  return ['api', '/api/telemetry/report', args] as const
}

export function getApiTelemetryReportQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.api.telemetry.report.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApiTelemetryReportQueryKey>
  >({
    queryKey: getApiTelemetryReportQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.telemetry.report.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiTelemetryReport<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.api.telemetry.report.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiTelemetryReportQueryKey>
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
    return { ...getApiTelemetryReportQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApiUserQueryKey() {
  return ['api', '/api/user'] as const
}

export function getApiUserQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApiUserQueryKey>
  >({
    queryKey: getApiUserQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.api.user.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiUser<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApiUserQueryKey>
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
    return { ...getApiUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiUser<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.api.user.$post>,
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
    const mutationDefaults = getPostApiUserMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiUserValidatePassword<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostApiUserValidatePasswordMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiUserUsernameQueryKey(
  args: InferRequestType<(typeof client.api.user)[':username']['$get']>,
) {
  return ['api', '/api/user/:username', args] as const
}

export function getApiUserUsernameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.api.user)[':username']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getApiUserUsernameQueryKey>
  >({
    queryKey: getApiUserUsernameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.api.user[':username'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApiUserUsername<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.api.user)[':username']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApiUserUsernameQueryKey>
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
    return { ...getApiUserUsernameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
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

export function createPutApiUserUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPutApiUserUsernameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteApiUserUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteApiUserUsernameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiUserUsernameChangePassword<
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
                  ReturnType<(typeof client.api.user)[':username']['change_password']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.api.user)[':username']['change_password']['$post']>,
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
    const mutationDefaults = getPostApiUserUsernameChangePasswordMutationOptions<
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
