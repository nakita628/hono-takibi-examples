import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import type { ClientRequestOptions, InferRequestType } from 'hono/client'
import { parseResponse } from 'hono/client'
import { client } from '../client'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiAuthKey() {
  return ['api', '/api/auth', 'POST'] as const
}

export function usePostApiAuth<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.api.auth.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAuthKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.auth.$post> }) =>
        parseResponse(client.api.auth.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiAuthCheckKey() {
  return ['api', '/api/auth/check', 'POST'] as const
}

export function usePostApiAuthCheck<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.check.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.auth.check.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAuthCheckKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.auth.check.$post> }) =>
        parseResponse(client.api.auth.check.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiAuthLogoutKey() {
  return ['api', '/api/auth/logout', 'POST'] as const
}

export function usePostApiAuthLogout<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.auth.logout.$post>>>>
    >,
    TError,
    Key,
    undefined
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAuthLogoutKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.api.auth.logout.$post(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockImageKey(args: InferRequestType<typeof client.api.block.image.$get>) {
  return ['api', '/api/block/image', args] as const
}

export function useGetApiBlockImage<TError = unknown>(
  args: InferRequestType<typeof client.api.block.image.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiBlockImageKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.block.image.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockImage<TError = unknown>(
  args: InferRequestType<typeof client.api.block.image.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiBlockImageKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.block.image.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiBlockImageKey() {
  return ['api', '/api/block/image', 'POST'] as const
}

export function usePostApiBlockImage<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.block.image.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockImageKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.block.image.$post> }) =>
        parseResponse(client.api.block.image.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockImageCloneFormatVersionKey() {
  return ['api', '/api/block/image/clone_format_version'] as const
}

export function useGetApiBlockImageCloneFormatVersion<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBlockImageCloneFormatVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.image.clone_format_version.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockImageCloneFormatVersion<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBlockImageCloneFormatVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.block.image.clone_format_version.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.image.clone_format_version.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiBlockImageDefaultFeaturesKey() {
  return ['api', '/api/block/image/default_features'] as const
}

export function useGetApiBlockImageDefaultFeatures<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBlockImageDefaultFeaturesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.image.default_features.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockImageDefaultFeatures<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBlockImageDefaultFeaturesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.block.image.default_features.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.image.default_features.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiBlockImageTrashKey(
  args: InferRequestType<typeof client.api.block.image.trash.$get>,
) {
  return ['api', '/api/block/image/trash', args] as const
}

export function useGetApiBlockImageTrash<TError = unknown>(
  args: InferRequestType<typeof client.api.block.image.trash.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>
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
        ? getGetApiBlockImageTrashKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.block.image.trash.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockImageTrash<TError = unknown>(
  args: InferRequestType<typeof client.api.block.image.trash.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>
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
        ? getGetApiBlockImageTrashKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.block.image.trash.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiBlockImageTrashPurgeKey() {
  return ['api', '/api/block/image/trash/purge', 'POST'] as const
}

export function usePostApiBlockImageTrashPurge<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.image.trash.purge.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.block.image.trash.purge.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockImageTrashPurgeKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.block.image.trash.purge.$post> },
      ) => parseResponse(client.api.block.image.trash.purge.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiBlockImageTrashImageIdSpecKey() {
  return ['api', '/api/block/image/trash/:image_id_spec', 'DELETE'] as const
}

export function useDeleteApiBlockImageTrashImageIdSpec<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.image.trash)[':image_id_spec']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.block.image.trash)[':image_id_spec']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiBlockImageTrashImageIdSpecKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.block.image.trash)[':image_id_spec']['$delete']>
        },
      ) =>
        parseResponse(client.api.block.image.trash[':image_id_spec'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockImageTrashImageIdSpecRestoreKey() {
  return ['api', '/api/block/image/trash/:image_id_spec/restore', 'POST'] as const
}

export function usePostApiBlockImageTrashImageIdSpecRestore<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.block.image.trash)[':image_id_spec']['restore']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockImageTrashImageIdSpecRestoreKey()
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
            (typeof client.api.block.image.trash)[':image_id_spec']['restore']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.block.image.trash[':image_id_spec'].restore.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockImageImageSpecKey(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['$get']>,
) {
  return ['api', '/api/block/image/:image_spec', args] as const
}

export function useGetApiBlockImageImageSpec<TError = unknown>(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$get']>>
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
        ? getGetApiBlockImageImageSpecKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.block.image[':image_spec'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockImageImageSpec<TError = unknown>(
  args: InferRequestType<(typeof client.api.block.image)[':image_spec']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$get']>>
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
        ? getGetApiBlockImageImageSpecKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.block.image[':image_spec'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiBlockImageImageSpecKey() {
  return ['api', '/api/block/image/:image_spec', 'PUT'] as const
}

export function usePutApiBlockImageImageSpec<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiBlockImageImageSpecKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.block.image)[':image_spec']['$put']> },
      ) => parseResponse(client.api.block.image[':image_spec'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiBlockImageImageSpecKey() {
  return ['api', '/api/block/image/:image_spec', 'DELETE'] as const
}

export function useDeleteApiBlockImageImageSpec<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiBlockImageImageSpecKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.block.image)[':image_spec']['$delete']> },
      ) => parseResponse(client.api.block.image[':image_spec'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockImageImageSpecCopyKey() {
  return ['api', '/api/block/image/:image_spec/copy', 'POST'] as const
}

export function usePostApiBlockImageImageSpecCopy<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockImageImageSpecCopyKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.block.image)[':image_spec']['copy']['$post']>
        },
      ) => parseResponse(client.api.block.image[':image_spec'].copy.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockImageImageSpecFlattenKey() {
  return ['api', '/api/block/image/:image_spec/flatten', 'POST'] as const
}

export function usePostApiBlockImageImageSpecFlatten<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockImageImageSpecFlattenKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.block.image)[':image_spec']['flatten']['$post']>
        },
      ) => parseResponse(client.api.block.image[':image_spec'].flatten.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockImageImageSpecMoveTrashKey() {
  return ['api', '/api/block/image/:image_spec/move_trash', 'POST'] as const
}

export function usePostApiBlockImageImageSpecMoveTrash<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['move_trash']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['move_trash']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockImageImageSpecMoveTrashKey()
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
            (typeof client.api.block.image)[':image_spec']['move_trash']['$post']
          >
        },
      ) =>
        parseResponse(client.api.block.image[':image_spec'].move_trash.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockImageImageSpecSnapKey() {
  return ['api', '/api/block/image/:image_spec/snap', 'POST'] as const
}

export function usePostApiBlockImageImageSpecSnap<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockImageImageSpecSnapKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.block.image)[':image_spec']['snap']['$post']>
        },
      ) => parseResponse(client.api.block.image[':image_spec'].snap.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiBlockImageImageSpecSnapSnapshotNameKey() {
  return ['api', '/api/block/image/:image_spec/snap/:snapshot_name', 'PUT'] as const
}

export function usePutApiBlockImageImageSpecSnapSnapshotName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiBlockImageImageSpecSnapSnapshotNameKey()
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
            (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.block.image[':image_spec'].snap[':snapshot_name'].$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiBlockImageImageSpecSnapSnapshotNameKey() {
  return ['api', '/api/block/image/:image_spec/snap/:snapshot_name', 'DELETE'] as const
}

export function useDeleteApiBlockImageImageSpecSnapSnapshotName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiBlockImageImageSpecSnapSnapshotNameKey()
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
            (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.block.image[':image_spec'].snap[':snapshot_name'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockImageImageSpecSnapSnapshotNameCloneKey() {
  return ['api', '/api/block/image/:image_spec/snap/:snapshot_name/clone', 'POST'] as const
}

export function usePostApiBlockImageImageSpecSnapSnapshotNameClone<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['clone']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockImageImageSpecSnapSnapshotNameCloneKey()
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
            (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['clone']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.block.image[':image_spec'].snap[':snapshot_name'].clone.$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockImageImageSpecSnapSnapshotNameRollbackKey() {
  return ['api', '/api/block/image/:image_spec/snap/:snapshot_name/rollback', 'POST'] as const
}

export function usePostApiBlockImageImageSpecSnapSnapshotNameRollback<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['rollback']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockImageImageSpecSnapSnapshotNameRollbackKey()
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
            (typeof client.api.block.image)[':image_spec']['snap'][':snapshot_name']['rollback']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.block.image[':image_spec'].snap[':snapshot_name'].rollback.$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockMirroringPoolPoolNameKey(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>,
) {
  return ['api', '/api/block/mirroring/pool/:pool_name', args] as const
}

export function useGetApiBlockMirroringPoolPoolName<TError = unknown>(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>>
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
        ? getGetApiBlockMirroringPoolPoolNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.mirroring.pool[':pool_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockMirroringPoolPoolName<TError = unknown>(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>>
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
        ? getGetApiBlockMirroringPoolPoolNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.mirroring.pool[':pool_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiBlockMirroringPoolPoolNameKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name', 'PUT'] as const
}

export function usePutApiBlockMirroringPoolPoolName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiBlockMirroringPoolPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['$put']>
        },
      ) => parseResponse(client.api.block.mirroring.pool[':pool_name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockMirroringPoolPoolNameBootstrapPeerKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name/bootstrap/peer', 'POST'] as const
}

export function usePostApiBlockMirroringPoolPoolNameBootstrapPeer<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['peer']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockMirroringPoolPoolNameBootstrapPeerKey()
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
            (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['peer']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.block.mirroring.pool[':pool_name'].bootstrap.peer.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockMirroringPoolPoolNameBootstrapTokenKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name/bootstrap/token', 'POST'] as const
}

export function usePostApiBlockMirroringPoolPoolNameBootstrapToken<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['token']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockMirroringPoolPoolNameBootstrapTokenKey()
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
            (typeof client.api.block.mirroring.pool)[':pool_name']['bootstrap']['token']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.block.mirroring.pool[':pool_name'].bootstrap.token.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockMirroringPoolPoolNamePeerKey(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>,
) {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer', args] as const
}

export function useGetApiBlockMirroringPoolPoolNamePeer<TError = unknown>(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>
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
        ? getGetApiBlockMirroringPoolPoolNamePeerKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.mirroring.pool[':pool_name'].peer.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockMirroringPoolPoolNamePeer<TError = unknown>(
  args: InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>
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
        ? getGetApiBlockMirroringPoolPoolNamePeerKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.mirroring.pool[':pool_name'].peer.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiBlockMirroringPoolPoolNamePeerKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer', 'POST'] as const
}

export function usePostApiBlockMirroringPoolPoolNamePeer<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockMirroringPoolPoolNamePeerKey()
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
            (typeof client.api.block.mirroring.pool)[':pool_name']['peer']['$post']
          >
        },
      ) =>
        parseResponse(client.api.block.mirroring.pool[':pool_name'].peer.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockMirroringPoolPoolNamePeerPeerUuidKey(
  args: InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
  >,
) {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid', args] as const
}

export function useGetApiBlockMirroringPoolPoolNamePeerPeerUuid<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiBlockMirroringPoolPoolNamePeerPeerUuidKey(args)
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
                (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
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
          client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockMirroringPoolPoolNamePeerPeerUuid<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiBlockMirroringPoolPoolNamePeerPeerUuidKey(args)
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
                (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$get']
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
          client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutApiBlockMirroringPoolPoolNamePeerPeerUuidKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid', 'PUT'] as const
}

export function usePutApiBlockMirroringPoolPoolNamePeerPeerUuid<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiBlockMirroringPoolPoolNamePeerPeerUuidKey()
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
            (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidKey() {
  return ['api', '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid', 'DELETE'] as const
}

export function useDeleteApiBlockMirroringPoolPoolNamePeerPeerUuid<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiBlockMirroringPoolPoolNamePeerPeerUuidKey()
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
            (typeof client.api.block.mirroring.pool)[':pool_name']['peer'][':peer_uuid']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.block.mirroring.pool[':pool_name'].peer[':peer_uuid'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockMirroringSiteNameKey() {
  return ['api', '/api/block/mirroring/site_name'] as const
}

export function useGetApiBlockMirroringSiteName<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBlockMirroringSiteNameKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.mirroring.site_name.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockMirroringSiteName<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBlockMirroringSiteNameKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.mirroring.site_name.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiBlockMirroringSiteNameKey() {
  return ['api', '/api/block/mirroring/site_name', 'PUT'] as const
}

export function usePutApiBlockMirroringSiteName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.site_name.$put>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.block.mirroring.site_name.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiBlockMirroringSiteNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.block.mirroring.site_name.$put> },
      ) => parseResponse(client.api.block.mirroring.site_name.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockMirroringSummaryKey() {
  return ['api', '/api/block/mirroring/summary'] as const
}

export function useGetApiBlockMirroringSummary<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBlockMirroringSummaryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.block.mirroring.summary.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockMirroringSummary<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBlockMirroringSummaryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.block.mirroring.summary.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.block.mirroring.summary.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiBlockMirroringPoolNameImageNameSummaryKey(
  args: InferRequestType<
    (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
  >,
) {
  return ['api', '/api/block/mirroring/:pool_name/:image_name/summary', args] as const
}

export function useGetApiBlockMirroringPoolNameImageNameSummary<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiBlockMirroringPoolNameImageNameSummaryKey(args)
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
                (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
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
          client.api.block.mirroring[':pool_name'][':image_name'].summary.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockMirroringPoolNameImageNameSummary<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiBlockMirroringPoolNameImageNameSummaryKey(args)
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
                (typeof client.api.block.mirroring)[':pool_name'][':image_name']['summary']['$get']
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
          client.api.block.mirroring[':pool_name'][':image_name'].summary.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetApiBlockPoolPoolNameGroupKey(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>,
) {
  return ['api', '/api/block/pool/:pool_name/group', args] as const
}

export function useGetApiBlockPoolPoolNameGroup<TError = unknown>(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>>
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
        ? getGetApiBlockPoolPoolNameGroupKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.pool[':pool_name'].group.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockPoolPoolNameGroup<TError = unknown>(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>>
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
        ? getGetApiBlockPoolPoolNameGroupKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.pool[':pool_name'].group.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiBlockPoolPoolNameGroupKey() {
  return ['api', '/api/block/pool/:pool_name/group', 'POST'] as const
}

export function usePostApiBlockPoolPoolNameGroup<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockPoolPoolNameGroupKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.block.pool)[':pool_name']['group']['$post']>
        },
      ) => parseResponse(client.api.block.pool[':pool_name'].group.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockPoolPoolNameGroupGroupNameKey(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
  >,
) {
  return ['api', '/api/block/pool/:pool_name/group/:group_name', args] as const
}

export function useGetApiBlockPoolPoolNameGroupGroupName<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiBlockPoolPoolNameGroupGroupNameKey(args)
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
                (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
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
          client.api.block.pool[':pool_name'].group[':group_name'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockPoolPoolNameGroupGroupName<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiBlockPoolPoolNameGroupGroupNameKey(args)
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
                (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$get']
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
          client.api.block.pool[':pool_name'].group[':group_name'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutApiBlockPoolPoolNameGroupGroupNameKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name', 'PUT'] as const
}

export function usePutApiBlockPoolPoolNameGroupGroupName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiBlockPoolPoolNameGroupGroupNameKey()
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
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiBlockPoolPoolNameGroupGroupNameKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name', 'DELETE'] as const
}

export function useDeleteApiBlockPoolPoolNameGroupGroupName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiBlockPoolPoolNameGroupGroupNameKey()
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
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockPoolPoolNameGroupGroupNameImageKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/image', 'POST'] as const
}

export function usePostApiBlockPoolPoolNameGroupGroupNameImage<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockPoolPoolNameGroupGroupNameImageKey()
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
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].image.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiBlockPoolPoolNameGroupGroupNameImageKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/image', 'DELETE'] as const
}

export function useDeleteApiBlockPoolPoolNameGroupGroupNameImage<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiBlockPoolPoolNameGroupGroupNameImageKey()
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
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['image']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].image.$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockPoolPoolNameGroupGroupNameSnapKey(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
  >,
) {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/snap', args] as const
}

export function useGetApiBlockPoolPoolNameGroupGroupNameSnap<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiBlockPoolPoolNameGroupGroupNameSnapKey(args)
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
                (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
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
          client.api.block.pool[':pool_name'].group[':group_name'].snap.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockPoolPoolNameGroupGroupNameSnap<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiBlockPoolPoolNameGroupGroupNameSnapKey(args)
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
                (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$get']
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
          client.api.block.pool[':pool_name'].group[':group_name'].snap.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostApiBlockPoolPoolNameGroupGroupNameSnapKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/snap', 'POST'] as const
}

export function usePostApiBlockPoolPoolNameGroupGroupNameSnap<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockPoolPoolNameGroupGroupNameSnapKey()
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
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].snap.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameKey(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
  >,
) {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name', args] as const
}

export function useGetApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameKey(args)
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
                (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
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
          client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameKey(args)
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
                (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$get']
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
          client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameKey() {
  return ['api', '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name', 'PUT'] as const
}

export function usePutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameKey()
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
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameKey() {
  return [
    'api',
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    'DELETE',
  ] as const
}

export function useDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameKey()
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
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].snap[':snapshot_name'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackKey() {
  return [
    'api',
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    'POST',
  ] as const
}

export function usePostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['rollback']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollbackKey()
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
            (typeof client.api.block.pool)[':pool_name']['group'][':group_name']['snap'][':snapshot_name']['rollback']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.block.pool[':pool_name'].group[':group_name'].snap[
            ':snapshot_name'
          ].rollback.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiBlockPoolPoolNameNamespaceKey(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>,
) {
  return ['api', '/api/block/pool/:pool_name/namespace', args] as const
}

export function useGetApiBlockPoolPoolNameNamespace<TError = unknown>(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>>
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
        ? getGetApiBlockPoolPoolNameNamespaceKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.pool[':pool_name'].namespace.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBlockPoolPoolNameNamespace<TError = unknown>(
  args: InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>>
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
        ? getGetApiBlockPoolPoolNameNamespaceKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.block.pool[':pool_name'].namespace.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiBlockPoolPoolNameNamespaceKey() {
  return ['api', '/api/block/pool/:pool_name/namespace', 'POST'] as const
}

export function usePostApiBlockPoolPoolNameNamespace<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBlockPoolPoolNameNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.block.pool)[':pool_name']['namespace']['$post']>
        },
      ) => parseResponse(client.api.block.pool[':pool_name'].namespace.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiBlockPoolPoolNameNamespaceNamespaceKey() {
  return ['api', '/api/block/pool/:pool_name/namespace/:namespace', 'DELETE'] as const
}

export function useDeleteApiBlockPoolPoolNameNamespaceNamespace<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.block.pool)[':pool_name']['namespace'][':namespace']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiBlockPoolPoolNameNamespaceNamespaceKey()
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
            (typeof client.api.block.pool)[':pool_name']['namespace'][':namespace']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.block.pool[':pool_name'].namespace[':namespace'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsKey() {
  return ['api', '/api/cephfs'] as const
}

export function useGetApiCephfs<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiCephfsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfs<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiCephfsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiCephfsKey() {
  return ['api', '/api/cephfs', 'POST'] as const
}

export function usePostApiCephfs<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.cephfs.$post> }) =>
        parseResponse(client.api.cephfs.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiCephfsAuthKey() {
  return ['api', '/api/cephfs/auth', 'PUT'] as const
}

export function usePutApiCephfsAuth<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.auth.$put>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.auth.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCephfsAuthKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.cephfs.auth.$put> }) =>
        parseResponse(client.api.cephfs.auth.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsMirrorKey() {
  return ['api', '/api/cephfs/mirror', 'POST'] as const
}

export function usePostApiCephfsMirror<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.mirror.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsMirrorKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.cephfs.mirror.$post> }) =>
        parseResponse(client.api.cephfs.mirror.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsMirrorDaemonStatusKey() {
  return ['api', '/api/cephfs/mirror/daemon/status'] as const
}

export function useGetApiCephfsMirrorDaemonStatus<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCephfsMirrorDaemonStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.mirror.daemon.status.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsMirrorDaemonStatus<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCephfsMirrorDaemonStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.cephfs.mirror.daemon.status.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.mirror.daemon.status.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiCephfsMirrorDirectoryKey() {
  return ['api', '/api/cephfs/mirror/directory', 'POST'] as const
}

export function usePostApiCephfsMirrorDirectory<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.mirror.directory.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsMirrorDirectoryKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cephfs.mirror.directory.$post> },
      ) => parseResponse(client.api.cephfs.mirror.directory.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCephfsMirrorDirectoryKey() {
  return ['api', '/api/cephfs/mirror/directory', 'DELETE'] as const
}

export function useDeleteApiCephfsMirrorDirectory<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.cephfs.mirror.directory.$delete>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.mirror.directory.$delete>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsMirrorDirectoryKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cephfs.mirror.directory.$delete> },
      ) => parseResponse(client.api.cephfs.mirror.directory.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsMirrorDirectoryFsNameKey(
  args: InferRequestType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>,
) {
  return ['api', '/api/cephfs/mirror/directory/:fs_name', args] as const
}

export function useGetApiCephfsMirrorDirectoryFsName<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>>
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
        ? getGetApiCephfsMirrorDirectoryFsNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.mirror.directory[':fs_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsMirrorDirectoryFsName<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>>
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
        ? getGetApiCephfsMirrorDirectoryFsNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror.directory)[':fs_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.mirror.directory[':fs_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiCephfsMirrorDisableKey() {
  return ['api', '/api/cephfs/mirror/disable', 'POST'] as const
}

export function usePostApiCephfsMirrorDisable<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.disable.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.mirror.disable.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsMirrorDisableKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cephfs.mirror.disable.$post> },
      ) => parseResponse(client.api.cephfs.mirror.disable.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsMirrorEnableKey() {
  return ['api', '/api/cephfs/mirror/enable', 'POST'] as const
}

export function usePostApiCephfsMirrorEnable<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.enable.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.mirror.enable.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsMirrorEnableKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cephfs.mirror.enable.$post> },
      ) => parseResponse(client.api.cephfs.mirror.enable.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsMirrorTokenKey() {
  return ['api', '/api/cephfs/mirror/token', 'POST'] as const
}

export function usePostApiCephfsMirrorToken<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.mirror.token.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.mirror.token.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsMirrorTokenKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cephfs.mirror.token.$post> },
      ) => parseResponse(client.api.cephfs.mirror.token.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsMirrorFsNameKey(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>,
) {
  return ['api', '/api/cephfs/mirror/:fs_name', args] as const
}

export function useGetApiCephfsMirrorFsName<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>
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
        ? getGetApiCephfsMirrorFsNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs.mirror[':fs_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsMirrorFsName<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>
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
        ? getGetApiCephfsMirrorFsNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs.mirror[':fs_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiCephfsMirrorFsNameCheckpointKey(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>,
) {
  return ['api', '/api/cephfs/mirror/:fs_name/checkpoint', args] as const
}

export function useGetApiCephfsMirrorFsNameCheckpoint<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>>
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
        ? getGetApiCephfsMirrorFsNameCheckpointKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.mirror[':fs_name'].checkpoint.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsMirrorFsNameCheckpoint<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>>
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
        ? getGetApiCephfsMirrorFsNameCheckpointKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.mirror[':fs_name'].checkpoint.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiCephfsMirrorFsNameCheckpointKey() {
  return ['api', '/api/cephfs/mirror/:fs_name/checkpoint', 'POST'] as const
}

export function usePostApiCephfsMirrorFsNameCheckpoint<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsMirrorFsNameCheckpointKey()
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
            (typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$post']
          >
        },
      ) => parseResponse(client.api.cephfs.mirror[':fs_name'].checkpoint.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCephfsMirrorFsNameCheckpointKey() {
  return ['api', '/api/cephfs/mirror/:fs_name/checkpoint', 'DELETE'] as const
}

export function useDeleteApiCephfsMirrorFsNameCheckpoint<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsMirrorFsNameCheckpointKey()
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
            (typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['$delete']
          >
        },
      ) =>
        parseResponse(client.api.cephfs.mirror[':fs_name'].checkpoint.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsMirrorFsNameCheckpointNowKey() {
  return ['api', '/api/cephfs/mirror/:fs_name/checkpoint/now', 'POST'] as const
}

export function usePostApiCephfsMirrorFsNameCheckpointNow<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['now']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsMirrorFsNameCheckpointNowKey()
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
            (typeof client.api.cephfs.mirror)[':fs_name']['checkpoint']['now']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.cephfs.mirror[':fs_name'].checkpoint.now.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsMirrorFsNameStatusKey(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>,
) {
  return ['api', '/api/cephfs/mirror/:fs_name/status', args] as const
}

export function useGetApiCephfsMirrorFsNameStatus<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>>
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
        ? getGetApiCephfsMirrorFsNameStatusKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.mirror[':fs_name'].status.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsMirrorFsNameStatus<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>>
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
        ? getGetApiCephfsMirrorFsNameStatusKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.mirror)[':fs_name']['status']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.mirror[':fs_name'].status.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCephfsMirrorFsNamePeerUuidKey() {
  return ['api', '/api/cephfs/mirror/:fs_name/:peer_uuid', 'DELETE'] as const
}

export function useDeleteApiCephfsMirrorFsNamePeerUuid<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.cephfs.mirror)[':fs_name'][':peer_uuid']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsMirrorFsNamePeerUuidKey()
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
            (typeof client.api.cephfs.mirror)[':fs_name'][':peer_uuid']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.cephfs.mirror[':fs_name'][':peer_uuid'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCephfsRemoveNameKey() {
  return ['api', '/api/cephfs/remove/:name', 'DELETE'] as const
}

export function useDeleteApiCephfsRemoveName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.remove)[':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs.remove)[':name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsRemoveNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.cephfs.remove)[':name']['$delete']> },
      ) => parseResponse(client.api.cephfs.remove[':name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiCephfsRenameKey() {
  return ['api', '/api/cephfs/rename', 'PUT'] as const
}

export function usePutApiCephfsRename<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.rename.$put>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.rename.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCephfsRenameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.cephfs.rename.$put> }) =>
        parseResponse(client.api.cephfs.rename.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsSnapshotScheduleKey() {
  return ['api', '/api/cephfs/snapshot/schedule', 'POST'] as const
}

export function usePostApiCephfsSnapshotSchedule<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.snapshot.schedule.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.snapshot.schedule.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsSnapshotScheduleKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cephfs.snapshot.schedule.$post> },
      ) => parseResponse(client.api.cephfs.snapshot.schedule.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsSnapshotScheduleFsKey(
  args: InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>,
) {
  return ['api', '/api/cephfs/snapshot/schedule/:fs', args] as const
}

export function useGetApiCephfsSnapshotScheduleFs<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>>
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
        ? getGetApiCephfsSnapshotScheduleFsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.snapshot.schedule[':fs'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsSnapshotScheduleFs<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>>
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
        ? getGetApiCephfsSnapshotScheduleFsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.snapshot.schedule[':fs'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiCephfsSnapshotScheduleFsPathKey() {
  return ['api', '/api/cephfs/snapshot/schedule/:fs/:path', 'PUT'] as const
}

export function usePutApiCephfsSnapshotScheduleFsPath<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCephfsSnapshotScheduleFsPathKey()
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
            (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['$put']
          >
        },
      ) =>
        parseResponse(client.api.cephfs.snapshot.schedule[':fs'][':path'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsSnapshotScheduleFsPathActivateKey() {
  return ['api', '/api/cephfs/snapshot/schedule/:fs/:path/activate', 'POST'] as const
}

export function usePostApiCephfsSnapshotScheduleFsPathActivate<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['activate']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsSnapshotScheduleFsPathActivateKey()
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
            (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['activate']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.cephfs.snapshot.schedule[':fs'][':path'].activate.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsSnapshotScheduleFsPathDeactivateKey() {
  return ['api', '/api/cephfs/snapshot/schedule/:fs/:path/deactivate', 'POST'] as const
}

export function usePostApiCephfsSnapshotScheduleFsPathDeactivate<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['deactivate']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsSnapshotScheduleFsPathDeactivateKey()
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
            (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['deactivate']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.cephfs.snapshot.schedule[':fs'][':path'].deactivate.$post(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotKey() {
  return ['api', '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot', 'DELETE'] as const
}

export function useDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['delete_snapshot']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsSnapshotScheduleFsPathDeleteSnapshotKey()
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
            (typeof client.api.cephfs.snapshot.schedule)[':fs'][':path']['delete_snapshot']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.cephfs.snapshot.schedule[':fs'][':path'].delete_snapshot.$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsSubvolumeKey() {
  return ['api', '/api/cephfs/subvolume', 'POST'] as const
}

export function usePostApiCephfsSubvolume<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.subvolume.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.subvolume.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsSubvolumeKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cephfs.subvolume.$post> },
      ) => parseResponse(client.api.cephfs.subvolume.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsSubvolumeGroupKey() {
  return ['api', '/api/cephfs/subvolume/group', 'POST'] as const
}

export function usePostApiCephfsSubvolumeGroup<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.subvolume.group.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.subvolume.group.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsSubvolumeGroupKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cephfs.subvolume.group.$post> },
      ) => parseResponse(client.api.cephfs.subvolume.group.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsSubvolumeGroupVolNameKey(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>,
) {
  return ['api', '/api/cephfs/subvolume/group/:vol_name', args] as const
}

export function useGetApiCephfsSubvolumeGroupVolName<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>>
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
        ? getGetApiCephfsSubvolumeGroupVolNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.subvolume.group[':vol_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsSubvolumeGroupVolName<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>>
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
        ? getGetApiCephfsSubvolumeGroupVolNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.subvolume.group[':vol_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiCephfsSubvolumeGroupVolNameKey() {
  return ['api', '/api/cephfs/subvolume/group/:vol_name', 'PUT'] as const
}

export function usePutApiCephfsSubvolumeGroupVolName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCephfsSubvolumeGroupVolNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$put']>
        },
      ) => parseResponse(client.api.cephfs.subvolume.group[':vol_name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCephfsSubvolumeGroupVolNameKey() {
  return ['api', '/api/cephfs/subvolume/group/:vol_name', 'DELETE'] as const
}

export function useDeleteApiCephfsSubvolumeGroupVolName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsSubvolumeGroupVolNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['$delete']>
        },
      ) =>
        parseResponse(client.api.cephfs.subvolume.group[':vol_name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsSubvolumeGroupVolNameInfoKey(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>,
) {
  return ['api', '/api/cephfs/subvolume/group/:vol_name/info', args] as const
}

export function useGetApiCephfsSubvolumeGroupVolNameInfo<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>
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
        ? getGetApiCephfsSubvolumeGroupVolNameInfoKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api.cephfs.subvolume.group[':vol_name'].info.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsSubvolumeGroupVolNameInfo<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>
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
        ? getGetApiCephfsSubvolumeGroupVolNameInfoKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.cephfs.subvolume.group)[':vol_name']['info']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api.cephfs.subvolume.group[':vol_name'].info.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostApiCephfsSubvolumeSnapshotKey() {
  return ['api', '/api/cephfs/subvolume/snapshot', 'POST'] as const
}

export function usePostApiCephfsSubvolumeSnapshot<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.subvolume.snapshot.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsSubvolumeSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cephfs.subvolume.snapshot.$post> },
      ) => parseResponse(client.api.cephfs.subvolume.snapshot.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsSubvolumeSnapshotCloneKey() {
  return ['api', '/api/cephfs/subvolume/snapshot/clone', 'POST'] as const
}

export function usePostApiCephfsSubvolumeSnapshotClone<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.cephfs.subvolume.snapshot.clone.$post>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cephfs.subvolume.snapshot.clone.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsSubvolumeSnapshotCloneKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cephfs.subvolume.snapshot.clone.$post> },
      ) => parseResponse(client.api.cephfs.subvolume.snapshot.clone.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsSubvolumeSnapshotVolNameSubvolNameKey(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
  >,
) {
  return ['api', '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name', args] as const
}

export function useGetApiCephfsSubvolumeSnapshotVolNameSubvolName<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiCephfsSubvolumeSnapshotVolNameSubvolNameKey(args)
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
                (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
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
          client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsSubvolumeSnapshotVolNameSubvolName<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiCephfsSubvolumeSnapshotVolNameSubvolNameKey(args)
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
                (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$get']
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
          client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameKey() {
  return ['api', '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name', 'DELETE'] as const
}

export function useDeleteApiCephfsSubvolumeSnapshotVolNameSubvolName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsSubvolumeSnapshotVolNameSubvolNameKey()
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
            (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoKey(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
  >,
) {
  return ['api', '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info', args] as const
}

export function useGetApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoKey(args)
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
                (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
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
          client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].info.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiCephfsSubvolumeSnapshotVolNameSubvolNameInfoKey(args)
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
                (typeof client.api.cephfs.subvolume.snapshot)[':vol_name'][':subvol_name']['info']['$get']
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
          client.api.cephfs.subvolume.snapshot[':vol_name'][':subvol_name'].info.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetApiCephfsSubvolumeVolNameKey(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name', args] as const
}

export function useGetApiCephfsSubvolumeVolName<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>>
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
        ? getGetApiCephfsSubvolumeVolNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs.subvolume[':vol_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsSubvolumeVolName<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>>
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
        ? getGetApiCephfsSubvolumeVolNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs.subvolume[':vol_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiCephfsSubvolumeVolNameKey() {
  return ['api', '/api/cephfs/subvolume/:vol_name', 'PUT'] as const
}

export function usePutApiCephfsSubvolumeVolName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCephfsSubvolumeVolNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$put']> },
      ) => parseResponse(client.api.cephfs.subvolume[':vol_name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCephfsSubvolumeVolNameKey() {
  return ['api', '/api/cephfs/subvolume/:vol_name', 'DELETE'] as const
}

export function useDeleteApiCephfsSubvolumeVolName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsSubvolumeVolNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['$delete']> },
      ) => parseResponse(client.api.cephfs.subvolume[':vol_name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsSubvolumeVolNameExistsKey(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name/exists', args] as const
}

export function useGetApiCephfsSubvolumeVolNameExists<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>>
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
        ? getGetApiCephfsSubvolumeVolNameExistsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.subvolume[':vol_name'].exists.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsSubvolumeVolNameExists<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>>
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
        ? getGetApiCephfsSubvolumeVolNameExistsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['exists']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.subvolume[':vol_name'].exists.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiCephfsSubvolumeVolNameInfoKey(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name/info', args] as const
}

export function useGetApiCephfsSubvolumeVolNameInfo<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>>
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
        ? getGetApiCephfsSubvolumeVolNameInfoKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.subvolume[':vol_name'].info.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsSubvolumeVolNameInfo<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>>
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
        ? getGetApiCephfsSubvolumeVolNameInfoKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs.subvolume)[':vol_name']['info']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs.subvolume[':vol_name'].info.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiCephfsSubvolumeVolNameSnapshotVisibilityKey(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
  >,
) {
  return ['api', '/api/cephfs/subvolume/:vol_name/snapshot-visibility', args] as const
}

export function useGetApiCephfsSubvolumeVolNameSnapshotVisibility<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiCephfsSubvolumeVolNameSnapshotVisibilityKey(args)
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
                (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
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
          client.api.cephfs.subvolume[':vol_name']['snapshot-visibility'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsSubvolumeVolNameSnapshotVisibility<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiCephfsSubvolumeVolNameSnapshotVisibilityKey(args)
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
                (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$get']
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
          client.api.cephfs.subvolume[':vol_name']['snapshot-visibility'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutApiCephfsSubvolumeVolNameSnapshotVisibilityKey() {
  return ['api', '/api/cephfs/subvolume/:vol_name/snapshot-visibility', 'PUT'] as const
}

export function usePutApiCephfsSubvolumeVolNameSnapshotVisibility<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCephfsSubvolumeVolNameSnapshotVisibilityKey()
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
            (typeof client.api.cephfs.subvolume)[':vol_name']['snapshot-visibility']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.cephfs.subvolume[':vol_name']['snapshot-visibility'].$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsFsIdKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id', args] as const
}

export function useGetApiCephfsFsId<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>>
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
    enabled !== false ? (customKey === undefined ? getGetApiCephfsFsIdKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsFsId<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>>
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
    enabled !== false ? (customKey === undefined ? getGetApiCephfsFsIdKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCephfsFsIdClientClientIdKey() {
  return ['api', '/api/cephfs/:fs_id/client/:client_id', 'DELETE'] as const
}

export function useDeleteApiCephfsFsIdClientClientId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['client'][':client_id']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsFsIdClientClientIdKey()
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
            (typeof client.api.cephfs)[':fs_id']['client'][':client_id']['$delete']
          >
        },
      ) =>
        parseResponse(client.api.cephfs[':fs_id'].client[':client_id'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsFsIdClientsKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/clients', args] as const
}

export function useGetApiCephfsFsIdClients<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>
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
        ? getGetApiCephfsFsIdClientsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].clients.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsFsIdClients<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>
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
        ? getGetApiCephfsFsIdClientsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['clients']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].clients.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiCephfsFsIdGetRootDirectoryKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/get_root_directory', args] as const
}

export function useGetApiCephfsFsIdGetRootDirectory<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>>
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
        ? getGetApiCephfsFsIdGetRootDirectoryKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs[':fs_id'].get_root_directory.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsFsIdGetRootDirectory<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>>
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
        ? getGetApiCephfsFsIdGetRootDirectoryKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['get_root_directory']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.cephfs[':fs_id'].get_root_directory.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiCephfsFsIdLsDirKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/ls_dir', args] as const
}

export function useGetApiCephfsFsIdLsDir<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>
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
        ? getGetApiCephfsFsIdLsDirKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].ls_dir.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsFsIdLsDir<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>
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
        ? getGetApiCephfsFsIdLsDirKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['ls_dir']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].ls_dir.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiCephfsFsIdMdsCountersKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/mds_counters', args] as const
}

export function useGetApiCephfsFsIdMdsCounters<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>>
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
        ? getGetApiCephfsFsIdMdsCountersKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].mds_counters.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsFsIdMdsCounters<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>>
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
        ? getGetApiCephfsFsIdMdsCountersKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['mds_counters']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].mds_counters.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiCephfsFsIdQuotaKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/quota', args] as const
}

export function useGetApiCephfsFsIdQuota<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>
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
        ? getGetApiCephfsFsIdQuotaKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].quota.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsFsIdQuota<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>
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
        ? getGetApiCephfsFsIdQuotaKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].quota.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiCephfsFsIdQuotaKey() {
  return ['api', '/api/cephfs/:fs_id/quota', 'PUT'] as const
}

export function usePutApiCephfsFsIdQuota<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['quota']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCephfsFsIdQuotaKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.cephfs)[':fs_id']['quota']['$put']> },
      ) => parseResponse(client.api.cephfs[':fs_id'].quota.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiCephfsFsIdRenamePathKey() {
  return ['api', '/api/cephfs/:fs_id/rename-path', 'PUT'] as const
}

export function usePutApiCephfsFsIdRenamePath<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['rename-path']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['rename-path']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCephfsFsIdRenamePathKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.cephfs)[':fs_id']['rename-path']['$put']> },
      ) => parseResponse(client.api.cephfs[':fs_id']['rename-path'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsFsIdSnapshotKey() {
  return ['api', '/api/cephfs/:fs_id/snapshot', 'POST'] as const
}

export function usePostApiCephfsFsIdSnapshot<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsFsIdSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$post']> },
      ) => parseResponse(client.api.cephfs[':fs_id'].snapshot.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCephfsFsIdSnapshotKey() {
  return ['api', '/api/cephfs/:fs_id/snapshot', 'DELETE'] as const
}

export function useDeleteApiCephfsFsIdSnapshot<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsFsIdSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.cephfs)[':fs_id']['snapshot']['$delete']> },
      ) => parseResponse(client.api.cephfs[':fs_id'].snapshot.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCephfsFsIdStatfsKey(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>,
) {
  return ['api', '/api/cephfs/:fs_id/statfs', args] as const
}

export function useGetApiCephfsFsIdStatfs<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>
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
        ? getGetApiCephfsFsIdStatfsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].statfs.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCephfsFsIdStatfs<TError = unknown>(
  args: InferRequestType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>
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
        ? getGetApiCephfsFsIdStatfsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['statfs']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cephfs[':fs_id'].statfs.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiCephfsFsIdTreeKey() {
  return ['api', '/api/cephfs/:fs_id/tree', 'POST'] as const
}

export function usePostApiCephfsFsIdTree<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['tree']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsFsIdTreeKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$post']> },
      ) => parseResponse(client.api.cephfs[':fs_id'].tree.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCephfsFsIdTreeKey() {
  return ['api', '/api/cephfs/:fs_id/tree', 'DELETE'] as const
}

export function useDeleteApiCephfsFsIdTree<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['tree']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsFsIdTreeKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.cephfs)[':fs_id']['tree']['$delete']> },
      ) => parseResponse(client.api.cephfs[':fs_id'].tree.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCephfsFsIdUnlinkKey() {
  return ['api', '/api/cephfs/:fs_id/unlink', 'DELETE'] as const
}

export function useDeleteApiCephfsFsIdUnlink<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['unlink']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['unlink']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCephfsFsIdUnlinkKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.cephfs)[':fs_id']['unlink']['$delete']> },
      ) => parseResponse(client.api.cephfs[':fs_id'].unlink.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiCephfsFsIdWriteToFileKey() {
  return ['api', '/api/cephfs/:fs_id/write_to_file', 'POST'] as const
}

export function usePostApiCephfsFsIdWriteToFile<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCephfsFsIdWriteToFileKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.cephfs)[':fs_id']['write_to_file']['$post']>
        },
      ) => parseResponse(client.api.cephfs[':fs_id'].write_to_file.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiClusterKey() {
  return ['api', '/api/cluster'] as const
}

export function useGetApiCluster<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiClusterKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCluster<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiClusterKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiClusterKey() {
  return ['api', '/api/cluster', 'PUT'] as const
}

export function usePutApiCluster<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.$put>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.api.cluster.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiClusterKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.cluster.$put> }) =>
        parseResponse(client.api.cluster.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiClusterUpgradeKey(
  args: InferRequestType<typeof client.api.cluster.upgrade.$get>,
) {
  return ['api', '/api/cluster/upgrade', args] as const
}

export function useGetApiClusterUpgrade<TError = unknown>(
  args: InferRequestType<typeof client.api.cluster.upgrade.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>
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
        ? getGetApiClusterUpgradeKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster.upgrade.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiClusterUpgrade<TError = unknown>(
  args: InferRequestType<typeof client.api.cluster.upgrade.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>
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
        ? getGetApiClusterUpgradeKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster.upgrade.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiClusterUpgradePauseKey() {
  return ['api', '/api/cluster/upgrade/pause', 'PUT'] as const
}

export function usePutApiClusterUpgradePause<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.pause.$put>>>
      >
    >,
    TError,
    Key,
    undefined
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiClusterUpgradePauseKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.api.cluster.upgrade.pause.$put(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiClusterUpgradeResumeKey() {
  return ['api', '/api/cluster/upgrade/resume', 'PUT'] as const
}

export function usePutApiClusterUpgradeResume<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.resume.$put>>>
      >
    >,
    TError,
    Key,
    undefined
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiClusterUpgradeResumeKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.api.cluster.upgrade.resume.$put(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiClusterUpgradeStartKey() {
  return ['api', '/api/cluster/upgrade/start', 'POST'] as const
}

export function usePostApiClusterUpgradeStart<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.start.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cluster.upgrade.start.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiClusterUpgradeStartKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cluster.upgrade.start.$post> },
      ) => parseResponse(client.api.cluster.upgrade.start.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiClusterUpgradeStatusKey() {
  return ['api', '/api/cluster/upgrade/status'] as const
}

export function useGetApiClusterUpgradeStatus<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiClusterUpgradeStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster.upgrade.status.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiClusterUpgradeStatus<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiClusterUpgradeStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.status.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster.upgrade.status.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiClusterUpgradeStopKey() {
  return ['api', '/api/cluster/upgrade/stop', 'PUT'] as const
}

export function usePutApiClusterUpgradeStop<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.upgrade.stop.$put>>>
      >
    >,
    TError,
    Key,
    undefined
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiClusterUpgradeStopKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.api.cluster.upgrade.stop.$put(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiClusterUserKey() {
  return ['api', '/api/cluster/user'] as const
}

export function useGetApiClusterUser<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiClusterUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster.user.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiClusterUser<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiClusterUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster.user.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiClusterUserKey() {
  return ['api', '/api/cluster/user', 'PUT'] as const
}

export function usePutApiClusterUser<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$put>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cluster.user.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiClusterUserKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.cluster.user.$put> }) =>
        parseResponse(client.api.cluster.user.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiClusterUserKey() {
  return ['api', '/api/cluster/user', 'POST'] as const
}

export function usePostApiClusterUser<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cluster.user.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiClusterUserKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.cluster.user.$post> }) =>
        parseResponse(client.api.cluster.user.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiClusterUserExportKey() {
  return ['api', '/api/cluster/user/export', 'POST'] as const
}

export function usePostApiClusterUserExport<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster.user.export.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cluster.user.export.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiClusterUserExportKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.cluster.user.export.$post> },
      ) => parseResponse(client.api.cluster.user.export.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiClusterUserUserEntitiesKey() {
  return ['api', '/api/cluster/user/:user_entities', 'DELETE'] as const
}

export function useDeleteApiClusterUserUserEntities<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cluster.user)[':user_entities']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.cluster.user)[':user_entities']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiClusterUserUserEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.cluster.user)[':user_entities']['$delete']> },
      ) => parseResponse(client.api.cluster.user[':user_entities'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiClusterConfKey() {
  return ['api', '/api/cluster_conf'] as const
}

export function useGetApiClusterConf<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiClusterConfKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster_conf.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiClusterConf<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiClusterConfKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster_conf.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiClusterConfKey() {
  return ['api', '/api/cluster_conf', 'PUT'] as const
}

export function usePutApiClusterConf<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$put>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cluster_conf.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiClusterConfKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.cluster_conf.$put> }) =>
        parseResponse(client.api.cluster_conf.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiClusterConfKey() {
  return ['api', '/api/cluster_conf', 'POST'] as const
}

export function usePostApiClusterConf<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.cluster_conf.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiClusterConfKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.cluster_conf.$post> }) =>
        parseResponse(client.api.cluster_conf.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiClusterConfFilterKey(
  args: InferRequestType<typeof client.api.cluster_conf.filter.$get>,
) {
  return ['api', '/api/cluster_conf/filter', args] as const
}

export function useGetApiClusterConfFilter<TError = unknown>(
  args: InferRequestType<typeof client.api.cluster_conf.filter.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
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
        ? getGetApiClusterConfFilterKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster_conf.filter.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiClusterConfFilter<TError = unknown>(
  args: InferRequestType<typeof client.api.cluster_conf.filter.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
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
        ? getGetApiClusterConfFilterKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.cluster_conf.filter.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster_conf.filter.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiClusterConfNameKey(
  args: InferRequestType<(typeof client.api.cluster_conf)[':name']['$get']>,
) {
  return ['api', '/api/cluster_conf/:name', args] as const
}

export function useGetApiClusterConfName<TError = unknown>(
  args: InferRequestType<(typeof client.api.cluster_conf)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>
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
        ? getGetApiClusterConfNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster_conf[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiClusterConfName<TError = unknown>(
  args: InferRequestType<(typeof client.api.cluster_conf)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>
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
        ? getGetApiClusterConfNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.cluster_conf[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiClusterConfNameKey() {
  return ['api', '/api/cluster_conf/:name', 'DELETE'] as const
}

export function useDeleteApiClusterConfName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.cluster_conf)[':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.cluster_conf)[':name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiClusterConfNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.cluster_conf)[':name']['$delete']> },
      ) => parseResponse(client.api.cluster_conf[':name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCrushRuleKey() {
  return ['api', '/api/crush_rule'] as const
}

export function useGetApiCrushRule<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiCrushRuleKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.crush_rule.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCrushRule<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiCrushRuleKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.crush_rule.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiCrushRuleKey() {
  return ['api', '/api/crush_rule', 'POST'] as const
}

export function usePostApiCrushRule<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.crush_rule.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.crush_rule.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCrushRuleKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.crush_rule.$post> }) =>
        parseResponse(client.api.crush_rule.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiCrushRuleNameKey(
  args: InferRequestType<(typeof client.api.crush_rule)[':name']['$get']>,
) {
  return ['api', '/api/crush_rule/:name', args] as const
}

export function useGetApiCrushRuleName<TError = unknown>(
  args: InferRequestType<(typeof client.api.crush_rule)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>>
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
        ? getGetApiCrushRuleNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.crush_rule[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCrushRuleName<TError = unknown>(
  args: InferRequestType<(typeof client.api.crush_rule)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>>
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
        ? getGetApiCrushRuleNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.crush_rule[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCrushRuleNameKey() {
  return ['api', '/api/crush_rule/:name', 'DELETE'] as const
}

export function useDeleteApiCrushRuleName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.crush_rule)[':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.crush_rule)[':name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCrushRuleNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.crush_rule)[':name']['$delete']> },
      ) => parseResponse(client.api.crush_rule[':name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiDaemonKey(args: InferRequestType<typeof client.api.daemon.$get>) {
  return ['api', '/api/daemon', args] as const
}

export function useGetApiDaemon<TError = unknown>(
  args: InferRequestType<typeof client.api.daemon.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiDaemonKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.daemon.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDaemon<TError = unknown>(
  args: InferRequestType<typeof client.api.daemon.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiDaemonKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.daemon.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.daemon.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiDaemonDaemonNameKey() {
  return ['api', '/api/daemon/:daemon_name', 'PUT'] as const
}

export function usePutApiDaemonDaemonName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.daemon)[':daemon_name']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.daemon)[':daemon_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiDaemonDaemonNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.daemon)[':daemon_name']['$put']> },
      ) => parseResponse(client.api.daemon[':daemon_name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiErasureCodeProfileKey() {
  return ['api', '/api/erasure_code_profile'] as const
}

export function useGetApiErasureCodeProfile<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiErasureCodeProfileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.erasure_code_profile.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiErasureCodeProfile<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiErasureCodeProfileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.erasure_code_profile.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiErasureCodeProfileKey() {
  return ['api', '/api/erasure_code_profile', 'POST'] as const
}

export function usePostApiErasureCodeProfile<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.erasure_code_profile.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.erasure_code_profile.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiErasureCodeProfileKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.erasure_code_profile.$post> },
      ) => parseResponse(client.api.erasure_code_profile.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiErasureCodeProfileNameKey(
  args: InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$get']>,
) {
  return ['api', '/api/erasure_code_profile/:name', args] as const
}

export function useGetApiErasureCodeProfileName<TError = unknown>(
  args: InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$get']>>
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
        ? getGetApiErasureCodeProfileNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.erasure_code_profile[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiErasureCodeProfileName<TError = unknown>(
  args: InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$get']>>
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
        ? getGetApiErasureCodeProfileNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.erasure_code_profile[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiErasureCodeProfileNameKey() {
  return ['api', '/api/erasure_code_profile/:name', 'DELETE'] as const
}

export function useDeleteApiErasureCodeProfileName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.erasure_code_profile)[':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiErasureCodeProfileNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.erasure_code_profile)[':name']['$delete']> },
      ) => parseResponse(client.api.erasure_code_profile[':name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiFeatureTogglesKey() {
  return ['api', '/api/feature_toggles'] as const
}

export function useGetApiFeatureToggles<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFeatureTogglesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.feature_toggles.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFeatureToggles<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFeatureTogglesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.feature_toggles.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.feature_toggles.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiFeedbackKey() {
  return ['api', '/api/feedback'] as const
}

export function useGetApiFeedback<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFeedbackKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.feedback.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFeedback<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFeedbackKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.feedback.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiFeedbackKey() {
  return ['api', '/api/feedback', 'POST'] as const
}

export function usePostApiFeedback<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.feedback.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.feedback.$post> }) =>
        parseResponse(client.api.feedback.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiFeedbackApiKeyKey() {
  return ['api', '/api/feedback/api_key'] as const
}

export function useGetApiFeedbackApiKey<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFeedbackApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.feedback.api_key.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFeedbackApiKey<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFeedbackApiKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.feedback.api_key.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiFeedbackApiKeyKey() {
  return ['api', '/api/feedback/api_key', 'POST'] as const
}

export function usePostApiFeedbackApiKey<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.feedback.api_key.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFeedbackApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.feedback.api_key.$post> },
      ) => parseResponse(client.api.feedback.api_key.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiFeedbackApiKeyKey() {
  return ['api', '/api/feedback/api_key', 'DELETE'] as const
}

export function useDeleteApiFeedbackApiKey<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.feedback.api_key.$delete>>>
        >
      >
    | undefined,
    TError,
    Key,
    undefined
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiFeedbackApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.api.feedback.api_key.$delete(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiGrafanaDashboardsKey() {
  return ['api', '/api/grafana/dashboards', 'POST'] as const
}

export function usePostApiGrafanaDashboards<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.dashboards.$post>>>
      >
    >,
    TError,
    Key,
    undefined
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiGrafanaDashboardsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.api.grafana.dashboards.$post(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiGrafanaUrlKey() {
  return ['api', '/api/grafana/url'] as const
}

export function useGetApiGrafanaUrl<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiGrafanaUrlKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.grafana.url.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGrafanaUrl<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiGrafanaUrlKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.grafana.url.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.grafana.url.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiGrafanaValidationParamsKey(
  args: InferRequestType<(typeof client.api.grafana.validation)[':params']['$get']>,
) {
  return ['api', '/api/grafana/validation/:params', args] as const
}

export function useGetApiGrafanaValidationParams<TError = unknown>(
  args: InferRequestType<(typeof client.api.grafana.validation)[':params']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.grafana.validation)[':params']['$get']>>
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
        ? getGetApiGrafanaValidationParamsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.grafana.validation)[':params']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.grafana.validation[':params'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGrafanaValidationParams<TError = unknown>(
  args: InferRequestType<(typeof client.api.grafana.validation)[':params']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.grafana.validation)[':params']['$get']>>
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
        ? getGetApiGrafanaValidationParamsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.grafana.validation)[':params']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.grafana.validation[':params'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHardwareCompressionKey() {
  return ['api', '/api/hardware/compression'] as const
}

export function useGetApiHardwareCompression<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHardwareCompressionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.hardware.compression.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHardwareCompression<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHardwareCompressionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.compression.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.hardware.compression.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHardwareHostsKey(
  args: InferRequestType<typeof client.api.hardware.hosts.$get>,
) {
  return ['api', '/api/hardware/hosts', args] as const
}

export function useGetApiHardwareHosts<TError = unknown>(
  args: InferRequestType<typeof client.api.hardware.hosts.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>>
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
        ? getGetApiHardwareHostsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.hardware.hosts.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHardwareHosts<TError = unknown>(
  args: InferRequestType<typeof client.api.hardware.hosts.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>>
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
        ? getGetApiHardwareHostsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.hosts.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.hardware.hosts.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHardwareHostsHostnameKey(
  args: InferRequestType<(typeof client.api.hardware.hosts)[':hostname']['$get']>,
) {
  return ['api', '/api/hardware/hosts/:hostname', args] as const
}

export function useGetApiHardwareHostsHostname<TError = unknown>(
  args: InferRequestType<(typeof client.api.hardware.hosts)[':hostname']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>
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
        ? getGetApiHardwareHostsHostnameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.hardware.hosts[':hostname'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHardwareHostsHostname<TError = unknown>(
  args: InferRequestType<(typeof client.api.hardware.hosts)[':hostname']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>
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
        ? getGetApiHardwareHostsHostnameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.hardware.hosts)[':hostname']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.hardware.hosts[':hostname'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHardwareSummaryKey(
  args: InferRequestType<typeof client.api.hardware.summary.$get>,
) {
  return ['api', '/api/hardware/summary', args] as const
}

export function useGetApiHardwareSummary<TError = unknown>(
  args: InferRequestType<typeof client.api.hardware.summary.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>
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
        ? getGetApiHardwareSummaryKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.hardware.summary.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHardwareSummary<TError = unknown>(
  args: InferRequestType<typeof client.api.hardware.summary.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>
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
        ? getGetApiHardwareSummaryKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.hardware.summary.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.hardware.summary.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHealthFullKey() {
  return ['api', '/api/health/full'] as const
}

export function useGetApiHealthFull<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHealthFullKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.health.full.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHealthFull<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHealthFullKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.full.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.health.full.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHealthGetClusterCapacityKey() {
  return ['api', '/api/health/get_cluster_capacity'] as const
}

export function useGetApiHealthGetClusterCapacity<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHealthGetClusterCapacityKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.health.get_cluster_capacity.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHealthGetClusterCapacity<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHealthGetClusterCapacityKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.health.get_cluster_capacity.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.health.get_cluster_capacity.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHealthGetClusterFsidKey() {
  return ['api', '/api/health/get_cluster_fsid'] as const
}

export function useGetApiHealthGetClusterFsid<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHealthGetClusterFsidKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.health.get_cluster_fsid.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHealthGetClusterFsid<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHealthGetClusterFsidKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.health.get_cluster_fsid.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.health.get_cluster_fsid.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHealthGetTelemetryStatusKey() {
  return ['api', '/api/health/get_telemetry_status'] as const
}

export function useGetApiHealthGetTelemetryStatus<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHealthGetTelemetryStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.health.get_telemetry_status.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHealthGetTelemetryStatus<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHealthGetTelemetryStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.health.get_telemetry_status.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.health.get_telemetry_status.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHealthMinimalKey() {
  return ['api', '/api/health/minimal'] as const
}

export function useGetApiHealthMinimal<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHealthMinimalKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.health.minimal.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHealthMinimal<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHealthMinimalKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.minimal.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.health.minimal.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHealthSnapshotKey() {
  return ['api', '/api/health/snapshot'] as const
}

export function useGetApiHealthSnapshot<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHealthSnapshotKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.health.snapshot.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHealthSnapshot<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHealthSnapshotKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.health.snapshot.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.health.snapshot.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHostKey(args: InferRequestType<typeof client.api.host.$get>) {
  return ['api', '/api/host', args] as const
}

export function useGetApiHost<TError = unknown>(
  args: InferRequestType<typeof client.api.host.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHostKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.api.host.$get(args, clientOptions)), restSwrOptions),
  }
}

export function useImmutableGetApiHost<TError = unknown>(
  args: InferRequestType<typeof client.api.host.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHostKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.api.host.$get(args, clientOptions)), restSwrOptions),
  }
}

export function getPostApiHostKey() {
  return ['api', '/api/host', 'POST'] as const
}

export function usePostApiHost<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.host.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.api.host.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiHostKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.host.$post> }) =>
        parseResponse(client.api.host.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiHostHostnameKey(
  args: InferRequestType<(typeof client.api.host)[':hostname']['$get']>,
) {
  return ['api', '/api/host/:hostname', args] as const
}

export function useGetApiHostHostname<TError = unknown>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>>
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
        ? getGetApiHostHostnameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.host[':hostname'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHostHostname<TError = unknown>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>>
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
        ? getGetApiHostHostnameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.host[':hostname'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiHostHostnameKey() {
  return ['api', '/api/host/:hostname', 'PUT'] as const
}

export function usePutApiHostHostname<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.host)[':hostname']['$put']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.host)[':hostname']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiHostHostnameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.host)[':hostname']['$put']> },
      ) => parseResponse(client.api.host[':hostname'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiHostHostnameKey() {
  return ['api', '/api/host/:hostname', 'DELETE'] as const
}

export function useDeleteApiHostHostname<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.host)[':hostname']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiHostHostnameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.host)[':hostname']['$delete']> },
      ) => parseResponse(client.api.host[':hostname'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiHostHostnameDaemonsKey(
  args: InferRequestType<(typeof client.api.host)[':hostname']['daemons']['$get']>,
) {
  return ['api', '/api/host/:hostname/daemons', args] as const
}

export function useGetApiHostHostnameDaemons<TError = unknown>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['daemons']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['daemons']['$get']>>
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
        ? getGetApiHostHostnameDaemonsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['daemons']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.host[':hostname'].daemons.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHostHostnameDaemons<TError = unknown>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['daemons']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['daemons']['$get']>>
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
        ? getGetApiHostHostnameDaemonsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['daemons']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.host[':hostname'].daemons.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHostHostnameDevicesKey(
  args: InferRequestType<(typeof client.api.host)[':hostname']['devices']['$get']>,
) {
  return ['api', '/api/host/:hostname/devices', args] as const
}

export function useGetApiHostHostnameDevices<TError = unknown>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['devices']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['devices']['$get']>>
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
        ? getGetApiHostHostnameDevicesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['devices']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.host[':hostname'].devices.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHostHostnameDevices<TError = unknown>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['devices']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['devices']['$get']>>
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
        ? getGetApiHostHostnameDevicesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['devices']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.host[':hostname'].devices.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiHostHostnameIdentifyDeviceKey() {
  return ['api', '/api/host/:hostname/identify_device', 'POST'] as const
}

export function usePostApiHostHostnameIdentifyDevice<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.host)[':hostname']['identify_device']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.host)[':hostname']['identify_device']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiHostHostnameIdentifyDeviceKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.host)[':hostname']['identify_device']['$post']>
        },
      ) => parseResponse(client.api.host[':hostname'].identify_device.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiHostHostnameInventoryKey(
  args: InferRequestType<(typeof client.api.host)[':hostname']['inventory']['$get']>,
) {
  return ['api', '/api/host/:hostname/inventory', args] as const
}

export function useGetApiHostHostnameInventory<TError = unknown>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['inventory']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['inventory']['$get']>>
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
        ? getGetApiHostHostnameInventoryKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['inventory']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.host[':hostname'].inventory.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHostHostnameInventory<TError = unknown>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['inventory']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['inventory']['$get']>>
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
        ? getGetApiHostHostnameInventoryKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['inventory']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.host[':hostname'].inventory.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiHostHostnameSmartKey(
  args: InferRequestType<(typeof client.api.host)[':hostname']['smart']['$get']>,
) {
  return ['api', '/api/host/:hostname/smart', args] as const
}

export function useGetApiHostHostnameSmart<TError = unknown>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['smart']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['smart']['$get']>>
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
        ? getGetApiHostHostnameSmartKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['smart']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.host[':hostname'].smart.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHostHostnameSmart<TError = unknown>(
  args: InferRequestType<(typeof client.api.host)[':hostname']['smart']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['smart']['$get']>>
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
        ? getGetApiHostHostnameSmartKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.host)[':hostname']['smart']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.host[':hostname'].smart.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiIscsiDiscoveryauthKey() {
  return ['api', '/api/iscsi/discoveryauth'] as const
}

export function useGetApiIscsiDiscoveryauth<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIscsiDiscoveryauthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.iscsi.discoveryauth.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIscsiDiscoveryauth<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIscsiDiscoveryauthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.iscsi.discoveryauth.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiIscsiDiscoveryauthKey() {
  return ['api', '/api/iscsi/discoveryauth', 'PUT'] as const
}

export function usePutApiIscsiDiscoveryauth<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.discoveryauth.$put>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.iscsi.discoveryauth.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiIscsiDiscoveryauthKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.iscsi.discoveryauth.$put> },
      ) => parseResponse(client.api.iscsi.discoveryauth.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiIscsiTargetKey() {
  return ['api', '/api/iscsi/target'] as const
}

export function useGetApiIscsiTarget<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiIscsiTargetKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.iscsi.target.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIscsiTarget<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiIscsiTargetKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.iscsi.target.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiIscsiTargetKey() {
  return ['api', '/api/iscsi/target', 'POST'] as const
}

export function usePostApiIscsiTarget<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.iscsi.target.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.iscsi.target.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIscsiTargetKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.iscsi.target.$post> }) =>
        parseResponse(client.api.iscsi.target.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiIscsiTargetTargetIqnKey(
  args: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>,
) {
  return ['api', '/api/iscsi/target/:target_iqn', args] as const
}

export function useGetApiIscsiTargetTargetIqn<TError = unknown>(
  args: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>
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
        ? getGetApiIscsiTargetTargetIqnKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.iscsi.target[':target_iqn'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIscsiTargetTargetIqn<TError = unknown>(
  args: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>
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
        ? getGetApiIscsiTargetTargetIqnKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.iscsi.target[':target_iqn'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiIscsiTargetTargetIqnKey() {
  return ['api', '/api/iscsi/target/:target_iqn', 'PUT'] as const
}

export function usePutApiIscsiTargetTargetIqn<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiIscsiTargetTargetIqnKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$put']> },
      ) => parseResponse(client.api.iscsi.target[':target_iqn'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiIscsiTargetTargetIqnKey() {
  return ['api', '/api/iscsi/target/:target_iqn', 'DELETE'] as const
}

export function useDeleteApiIscsiTargetTargetIqn<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.iscsi.target)[':target_iqn']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiIscsiTargetTargetIqnKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.iscsi.target)[':target_iqn']['$delete']> },
      ) => parseResponse(client.api.iscsi.target[':target_iqn'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiLogsAllKey() {
  return ['api', '/api/logs/all'] as const
}

export function useGetApiLogsAll<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLogsAllKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.logs.all.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogsAll<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLogsAllKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.logs.all.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.logs.all.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiLokiLabelNameValuesKey(
  args: InferRequestType<(typeof client.api.loki.label)[':name']['values']['$get']>,
) {
  return ['api', '/api/loki/label/:name/values', args] as const
}

export function useGetApiLokiLabelNameValues<TError = unknown>(
  args: InferRequestType<(typeof client.api.loki.label)[':name']['values']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.loki.label)[':name']['values']['$get']>>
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
        ? getGetApiLokiLabelNameValuesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.loki.label)[':name']['values']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.loki.label[':name'].values.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLokiLabelNameValues<TError = unknown>(
  args: InferRequestType<(typeof client.api.loki.label)[':name']['values']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.loki.label)[':name']['values']['$get']>>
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
        ? getGetApiLokiLabelNameValuesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.loki.label)[':name']['values']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.loki.label[':name'].values.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiLokiLabelsKey() {
  return ['api', '/api/loki/labels'] as const
}

export function useGetApiLokiLabels<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLokiLabelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.loki.labels.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLokiLabels<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLokiLabelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.labels.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.loki.labels.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiLokiQueryKey() {
  return ['api', '/api/loki/query'] as const
}

export function useGetApiLokiQuery<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLokiQueryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.loki.query.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLokiQuery<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLokiQueryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.loki.query.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiLokiQueryRangeKey() {
  return ['api', '/api/loki/query_range'] as const
}

export function useGetApiLokiQueryRange<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLokiQueryRangeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.loki.query_range.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLokiQueryRange<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLokiQueryRangeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.loki.query_range.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.loki.query_range.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiMgrModuleKey() {
  return ['api', '/api/mgr/module'] as const
}

export function useGetApiMgrModule<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiMgrModuleKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.mgr.module.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMgrModule<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiMgrModuleKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.mgr.module.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.mgr.module.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiMgrModuleModuleNameKey(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['$get']>,
) {
  return ['api', '/api/mgr/module/:module_name', args] as const
}

export function useGetApiMgrModuleModuleName<TError = unknown>(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$get']>>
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
        ? getGetApiMgrModuleModuleNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.mgr.module[':module_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMgrModuleModuleName<TError = unknown>(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$get']>>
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
        ? getGetApiMgrModuleModuleNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.mgr.module[':module_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiMgrModuleModuleNameKey() {
  return ['api', '/api/mgr/module/:module_name', 'PUT'] as const
}

export function usePutApiMgrModuleModuleName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.mgr.module)[':module_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiMgrModuleModuleNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.mgr.module)[':module_name']['$put']> },
      ) => parseResponse(client.api.mgr.module[':module_name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiMgrModuleModuleNameDisableKey() {
  return ['api', '/api/mgr/module/:module_name/disable', 'POST'] as const
}

export function usePostApiMgrModuleModuleNameDisable<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMgrModuleModuleNameDisableKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.mgr.module)[':module_name']['disable']['$post']>
        },
      ) => parseResponse(client.api.mgr.module[':module_name'].disable.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiMgrModuleModuleNameEnableKey() {
  return ['api', '/api/mgr/module/:module_name/enable', 'POST'] as const
}

export function usePostApiMgrModuleModuleNameEnable<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMgrModuleModuleNameEnableKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.mgr.module)[':module_name']['enable']['$post']>
        },
      ) => parseResponse(client.api.mgr.module[':module_name'].enable.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiMgrModuleModuleNameOptionsKey(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>,
) {
  return ['api', '/api/mgr/module/:module_name/options', args] as const
}

export function useGetApiMgrModuleModuleNameOptions<TError = unknown>(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>>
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
        ? getGetApiMgrModuleModuleNameOptionsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.mgr.module[':module_name'].options.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMgrModuleModuleNameOptions<TError = unknown>(
  args: InferRequestType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>>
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
        ? getGetApiMgrModuleModuleNameOptionsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.mgr.module)[':module_name']['options']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.mgr.module[':module_name'].options.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiMonitorKey() {
  return ['api', '/api/monitor'] as const
}

export function useGetApiMonitor<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiMonitorKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.monitor.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMonitor<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiMonitorKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.monitor.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.monitor.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiMotdKey() {
  return ['api', '/api/motd', 'POST'] as const
}

export function usePostApiMotd<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.motd.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.api.motd.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMotdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.motd.$post> }) =>
        parseResponse(client.api.motd.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiMotdClearKey() {
  return ['api', '/api/motd/clear', 'DELETE'] as const
}

export function useDeleteApiMotdClear<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.motd.clear.$delete>>>>
      >
    | undefined,
    TError,
    Key,
    undefined
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiMotdClearKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.api.motd.clear.$delete(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiMultiClusterAuthKey() {
  return ['api', '/api/multi-cluster/auth', 'POST'] as const
}

export function usePostApiMultiClusterAuth<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['auth']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api)['multi-cluster']['auth']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiMultiClusterAuthKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api)['multi-cluster']['auth']['$post']> },
      ) => parseResponse(client.api['multi-cluster'].auth.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiMultiClusterCheckTokenStatusKey() {
  return ['api', '/api/multi-cluster/check_token_status'] as const
}

export function useGetApiMultiClusterCheckTokenStatus<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMultiClusterCheckTokenStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api['multi-cluster'].check_token_status.$get(undefined, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMultiClusterCheckTokenStatus<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMultiClusterCheckTokenStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['multi-cluster']['check_token_status']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api['multi-cluster'].check_token_status.$get(undefined, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserKey() {
  return ['api', '/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user', 'DELETE'] as const
}

export function useDeleteApiMultiClusterDeleteClusterClusterNameClusterUser<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api)['multi-cluster']['delete_cluster'][':cluster_name'][':cluster_user']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiMultiClusterDeleteClusterClusterNameClusterUserKey()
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
            (typeof client.api)['multi-cluster']['delete_cluster'][':cluster_name'][':cluster_user']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api['multi-cluster'].delete_cluster[':cluster_name'][':cluster_user'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiMultiClusterEditClusterKey() {
  return ['api', '/api/multi-cluster/edit_cluster', 'PUT'] as const
}

export function usePutApiMultiClusterEditCluster<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiMultiClusterEditClusterKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api)['multi-cluster']['edit_cluster']['$put']> },
      ) => parseResponse(client.api['multi-cluster'].edit_cluster.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiMultiClusterGetConfigKey() {
  return ['api', '/api/multi-cluster/get_config'] as const
}

export function useGetApiMultiClusterGetConfig<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMultiClusterGetConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api['multi-cluster'].get_config.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMultiClusterGetConfig<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMultiClusterGetConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['multi-cluster']['get_config']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api['multi-cluster'].get_config.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiMultiClusterGetPrometheusApiUrlKey() {
  return ['api', '/api/multi-cluster/get_prometheus_api_url'] as const
}

export function useGetApiMultiClusterGetPrometheusApiUrl<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>
          >
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMultiClusterGetPrometheusApiUrlKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api['multi-cluster'].get_prometheus_api_url.$get(undefined, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMultiClusterGetPrometheusApiUrl<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>
          >
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMultiClusterGetPrometheusApiUrlKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api)['multi-cluster']['get_prometheus_api_url']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api['multi-cluster'].get_prometheus_api_url.$get(undefined, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutApiMultiClusterReconnectClusterKey() {
  return ['api', '/api/multi-cluster/reconnect_cluster', 'PUT'] as const
}

export function usePutApiMultiClusterReconnectCluster<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiMultiClusterReconnectClusterKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api)['multi-cluster']['reconnect_cluster']['$put']>
        },
      ) => parseResponse(client.api['multi-cluster'].reconnect_cluster.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiMultiClusterSecurityConfigKey() {
  return ['api', '/api/multi-cluster/security_config'] as const
}

export function useGetApiMultiClusterSecurityConfig<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMultiClusterSecurityConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api['multi-cluster'].security_config.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiMultiClusterSecurityConfig<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiMultiClusterSecurityConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['multi-cluster']['security_config']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api['multi-cluster'].security_config.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiMultiClusterSetConfigKey() {
  return ['api', '/api/multi-cluster/set_config', 'PUT'] as const
}

export function usePutApiMultiClusterSetConfig<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['multi-cluster']['set_config']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api)['multi-cluster']['set_config']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiMultiClusterSetConfigKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api)['multi-cluster']['set_config']['$put']> },
      ) => parseResponse(client.api['multi-cluster'].set_config.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiNfsGaneshaClusterKey(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>,
) {
  return ['api', '/api/nfs-ganesha/cluster', args] as const
}

export function useGetApiNfsGaneshaCluster<TError = unknown>(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>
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
        ? getGetApiNfsGaneshaClusterKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api['nfs-ganesha'].cluster.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNfsGaneshaCluster<TError = unknown>(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>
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
        ? getGetApiNfsGaneshaClusterKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api['nfs-ganesha'].cluster.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiNfsGaneshaClusterKey() {
  return ['api', '/api/nfs-ganesha/cluster', 'POST'] as const
}

export function usePostApiNfsGaneshaCluster<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['cluster']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiNfsGaneshaClusterKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster']['$post']> },
      ) => parseResponse(client.api['nfs-ganesha'].cluster.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiNfsGaneshaClusterClusterIdKey(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>,
) {
  return ['api', '/api/nfs-ganesha/cluster/:cluster_id', args] as const
}

export function useGetApiNfsGaneshaClusterClusterId<TError = unknown>(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>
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
        ? getGetApiNfsGaneshaClusterClusterIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api['nfs-ganesha'].cluster[':cluster_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNfsGaneshaClusterClusterId<TError = unknown>(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>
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
        ? getGetApiNfsGaneshaClusterClusterIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api['nfs-ganesha'].cluster[':cluster_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiNfsGaneshaClusterClusterIdKey() {
  return ['api', '/api/nfs-ganesha/cluster/:cluster_id', 'DELETE'] as const
}

export function useDeleteApiNfsGaneshaClusterClusterId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiNfsGaneshaClusterClusterIdKey()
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
            (typeof client.api)['nfs-ganesha']['cluster'][':cluster_id']['$delete']
          >
        },
      ) =>
        parseResponse(client.api['nfs-ganesha'].cluster[':cluster_id'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiNfsGaneshaExportKey(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$get']>,
) {
  return ['api', '/api/nfs-ganesha/export', args] as const
}

export function useGetApiNfsGaneshaExport<TError = unknown>(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$get']>>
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
        ? getGetApiNfsGaneshaExportKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api['nfs-ganesha'].export.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNfsGaneshaExport<TError = unknown>(
  args: InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$get']>>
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
        ? getGetApiNfsGaneshaExportKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api['nfs-ganesha'].export.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiNfsGaneshaExportKey() {
  return ['api', '/api/nfs-ganesha/export', 'POST'] as const
}

export function usePostApiNfsGaneshaExport<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api)['nfs-ganesha']['export']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiNfsGaneshaExportKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api)['nfs-ganesha']['export']['$post']> },
      ) => parseResponse(client.api['nfs-ganesha'].export.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiNfsGaneshaExportClusterIdExportIdKey(
  args: InferRequestType<
    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
  >,
) {
  return ['api', '/api/nfs-ganesha/export/:cluster_id/:export_id', args] as const
}

export function useGetApiNfsGaneshaExportClusterIdExportId<TError = unknown>(
  args: InferRequestType<
    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiNfsGaneshaExportClusterIdExportIdKey(args)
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
                (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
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
          client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNfsGaneshaExportClusterIdExportId<TError = unknown>(
  args: InferRequestType<
    (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiNfsGaneshaExportClusterIdExportIdKey(args)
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
                (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$get']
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
          client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutApiNfsGaneshaExportClusterIdExportIdKey() {
  return ['api', '/api/nfs-ganesha/export/:cluster_id/:export_id', 'PUT'] as const
}

export function usePutApiNfsGaneshaExportClusterIdExportId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNfsGaneshaExportClusterIdExportIdKey()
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
            (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiNfsGaneshaExportClusterIdExportIdKey() {
  return ['api', '/api/nfs-ganesha/export/:cluster_id/:export_id', 'DELETE'] as const
}

export function useDeleteApiNfsGaneshaExportClusterIdExportId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiNfsGaneshaExportClusterIdExportIdKey()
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
            (typeof client.api)['nfs-ganesha']['export'][':cluster_id'][':export_id']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api['nfs-ganesha'].export[':cluster_id'][':export_id'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiNvmeofGatewayKey(
  args: InferRequestType<typeof client.api.nvmeof.gateway.$get>,
) {
  return ['api', '/api/nvmeof/gateway', args] as const
}

export function useGetApiNvmeofGateway<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>>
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
        ? getGetApiNvmeofGatewayKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofGateway<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>>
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
        ? getGetApiNvmeofGatewayKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiNvmeofGatewayGroupKey() {
  return ['api', '/api/nvmeof/gateway/group'] as const
}

export function useGetApiNvmeofGatewayGroup<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiNvmeofGatewayGroupKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.group.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofGatewayGroup<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiNvmeofGatewayGroupKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.group.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.group.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiNvmeofGatewayIoStatsKey() {
  return ['api', '/api/nvmeof/gateway/io_stats', 'PUT'] as const
}

export function usePutApiNvmeofGatewayIoStats<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.io_stats.$put>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.nvmeof.gateway.io_stats.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofGatewayIoStatsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.nvmeof.gateway.io_stats.$put> },
      ) => parseResponse(client.api.nvmeof.gateway.io_stats.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiNvmeofGatewayListenerInfoNqnKey(
  args: InferRequestType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>,
) {
  return ['api', '/api/nvmeof/gateway/listener_info/:nqn', args] as const
}

export function useGetApiNvmeofGatewayListenerInfoNqn<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>>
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
        ? getGetApiNvmeofGatewayListenerInfoNqnKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.nvmeof.gateway.listener_info[':nqn'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofGatewayListenerInfoNqn<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>>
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
        ? getGetApiNvmeofGatewayListenerInfoNqnKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.gateway.listener_info)[':nqn']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.nvmeof.gateway.listener_info[':nqn'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiNvmeofGatewayLogLevelKey(
  args: InferRequestType<typeof client.api.nvmeof.gateway.log_level.$get>,
) {
  return ['api', '/api/nvmeof/gateway/log_level', args] as const
}

export function useGetApiNvmeofGatewayLogLevel<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.log_level.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>>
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
        ? getGetApiNvmeofGatewayLogLevelKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.log_level.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofGatewayLogLevel<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.log_level.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>>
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
        ? getGetApiNvmeofGatewayLogLevelKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.log_level.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiNvmeofGatewayLogLevelKey() {
  return ['api', '/api/nvmeof/gateway/log_level', 'PUT'] as const
}

export function usePutApiNvmeofGatewayLogLevel<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.log_level.$put>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.nvmeof.gateway.log_level.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofGatewayLogLevelKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.nvmeof.gateway.log_level.$put> },
      ) => parseResponse(client.api.nvmeof.gateway.log_level.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofGatewayRefreshNetworkKey() {
  return ['api', '/api/nvmeof/gateway/refresh_network', 'PUT'] as const
}

export function usePutApiNvmeofGatewayRefreshNetwork<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.nvmeof.gateway.refresh_network.$put>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.nvmeof.gateway.refresh_network.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofGatewayRefreshNetworkKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.nvmeof.gateway.refresh_network.$put> },
      ) => parseResponse(client.api.nvmeof.gateway.refresh_network.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiNvmeofGatewayStatsKey(
  args: InferRequestType<typeof client.api.nvmeof.gateway.stats.$get>,
) {
  return ['api', '/api/nvmeof/gateway/stats', args] as const
}

export function useGetApiNvmeofGatewayStats<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.stats.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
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
        ? getGetApiNvmeofGatewayStatsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.stats.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofGatewayStats<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.stats.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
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
        ? getGetApiNvmeofGatewayStatsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.stats.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.stats.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiNvmeofGatewayThreadStatsKey(
  args: InferRequestType<typeof client.api.nvmeof.gateway.thread_stats.$get>,
) {
  return ['api', '/api/nvmeof/gateway/thread_stats', args] as const
}

export function useGetApiNvmeofGatewayThreadStats<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.thread_stats.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.$get>>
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
        ? getGetApiNvmeofGatewayThreadStatsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.thread_stats.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofGatewayThreadStats<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.thread_stats.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.$get>>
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
        ? getGetApiNvmeofGatewayThreadStatsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.nvmeof.gateway.thread_stats.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.thread_stats.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiNvmeofGatewayVersionKey(
  args: InferRequestType<typeof client.api.nvmeof.gateway.version.$get>,
) {
  return ['api', '/api/nvmeof/gateway/version', args] as const
}

export function useGetApiNvmeofGatewayVersion<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.version.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>>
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
        ? getGetApiNvmeofGatewayVersionKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.version.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofGatewayVersion<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.gateway.version.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>>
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
        ? getGetApiNvmeofGatewayVersionKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.gateway.version.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.gateway.version.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiNvmeofSpdkLogLevelKey(
  args: InferRequestType<typeof client.api.nvmeof.spdk.log_level.$get>,
) {
  return ['api', '/api/nvmeof/spdk/log_level', args] as const
}

export function useGetApiNvmeofSpdkLogLevel<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.spdk.log_level.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>>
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
        ? getGetApiNvmeofSpdkLogLevelKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.spdk.log_level.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSpdkLogLevel<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.spdk.log_level.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>>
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
        ? getGetApiNvmeofSpdkLogLevelKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.spdk.log_level.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiNvmeofSpdkLogLevelKey() {
  return ['api', '/api/nvmeof/spdk/log_level', 'PUT'] as const
}

export function usePutApiNvmeofSpdkLogLevel<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.$put>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.nvmeof.spdk.log_level.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSpdkLogLevelKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.nvmeof.spdk.log_level.$put> },
      ) => parseResponse(client.api.nvmeof.spdk.log_level.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSpdkLogLevelDisableKey() {
  return ['api', '/api/nvmeof/spdk/log_level/disable', 'PUT'] as const
}

export function usePutApiNvmeofSpdkLogLevelDisable<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.nvmeof.spdk.log_level.disable.$put>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.nvmeof.spdk.log_level.disable.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSpdkLogLevelDisableKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.nvmeof.spdk.log_level.disable.$put> },
      ) => parseResponse(client.api.nvmeof.spdk.log_level.disable.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiNvmeofSubsystemKey(
  args: InferRequestType<typeof client.api.nvmeof.subsystem.$get>,
) {
  return ['api', '/api/nvmeof/subsystem', args] as const
}

export function useGetApiNvmeofSubsystem<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.subsystem.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>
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
        ? getGetApiNvmeofSubsystemKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.subsystem.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSubsystem<TError = unknown>(
  args: InferRequestType<typeof client.api.nvmeof.subsystem.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>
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
        ? getGetApiNvmeofSubsystemKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.subsystem.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiNvmeofSubsystemKey() {
  return ['api', '/api/nvmeof/subsystem', 'POST'] as const
}

export function usePostApiNvmeofSubsystem<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.nvmeof.subsystem.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.nvmeof.subsystem.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiNvmeofSubsystemKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.nvmeof.subsystem.$post> },
      ) => parseResponse(client.api.nvmeof.subsystem.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiNvmeofSubsystemNqnKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn', args] as const
}

export function useGetApiNvmeofSubsystemNqn<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>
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
        ? getGetApiNvmeofSubsystemNqnKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.subsystem[':nqn'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSubsystemNqn<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>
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
        ? getGetApiNvmeofSubsystemNqnKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.subsystem[':nqn'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiNvmeofSubsystemNqnKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn', 'DELETE'] as const
}

export function useDeleteApiNvmeofSubsystemNqn<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiNvmeofSubsystemNqnKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['$delete']> },
      ) => parseResponse(client.api.nvmeof.subsystem[':nqn'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnChangeKeyKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/change_key', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnChangeKey<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnChangeKeyKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['change_key']['$put']>
        },
      ) => parseResponse(client.api.nvmeof.subsystem[':nqn'].change_key.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiNvmeofSubsystemNqnConnectionKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/connection', args] as const
}

export function useGetApiNvmeofSubsystemNqnConnection<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>>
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
        ? getGetApiNvmeofSubsystemNqnConnectionKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.nvmeof.subsystem[':nqn'].connection.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSubsystemNqnConnection<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>>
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
        ? getGetApiNvmeofSubsystemNqnConnectionKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['connection']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.nvmeof.subsystem[':nqn'].connection.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiNvmeofSubsystemNqnHostKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/host', args] as const
}

export function useGetApiNvmeofSubsystemNqnHost<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>>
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
        ? getGetApiNvmeofSubsystemNqnHostKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.subsystem[':nqn'].host.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSubsystemNqnHost<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>>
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
        ? getGetApiNvmeofSubsystemNqnHostKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.nvmeof.subsystem[':nqn'].host.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiNvmeofSubsystemNqnHostKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host', 'POST'] as const
}

export function usePostApiNvmeofSubsystemNqnHost<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiNvmeofSubsystemNqnHostKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host']['$post']> },
      ) => parseResponse(client.api.nvmeof.subsystem[':nqn'].host.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiNvmeofSubsystemNqnHostHostNqnKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host/:host_nqn', 'DELETE'] as const
}

export function useDeleteApiNvmeofSubsystemNqnHostHostNqn<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiNvmeofSubsystemNqnHostHostNqnKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_controller_key']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnHostHostNqnChangeControllerKeyKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_controller_key']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].change_controller_key.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnHostHostNqnChangeKey<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_key']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnHostHostNqnChangeKeyKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['change_key']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].change_key.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnHostHostNqnDelControllerKey<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_controller_key']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnHostHostNqnDelControllerKeyKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_controller_key']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].del_controller_key.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnHostHostNqnDelKey<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_key']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnHostHostNqnDelKeyKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['host'][':host_nqn']['del_key']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].host[':host_nqn'].del_key.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiNvmeofSubsystemNqnListenerKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/listener', args] as const
}

export function useGetApiNvmeofSubsystemNqnListener<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>>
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
        ? getGetApiNvmeofSubsystemNqnListenerKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.nvmeof.subsystem[':nqn'].listener.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSubsystemNqnListener<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>>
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
        ? getGetApiNvmeofSubsystemNqnListenerKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.nvmeof.subsystem[':nqn'].listener.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiNvmeofSubsystemNqnListenerKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/listener', 'POST'] as const
}

export function usePostApiNvmeofSubsystemNqnListener<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiNvmeofSubsystemNqnListenerKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['listener']['$post']>
        },
      ) => parseResponse(client.api.nvmeof.subsystem[':nqn'].listener.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidKey() {
  return [
    'api',
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid',
    'DELETE',
  ] as const
}

export function useDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['listener'][':host_name'][':traddr'][':trsvcid']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcidKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['listener'][':host_name'][':traddr'][':trsvcid']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].listener[':host_name'][':traddr'][':trsvcid'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiNvmeofSubsystemNqnNamespaceKey(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace', args] as const
}

export function useGetApiNvmeofSubsystemNqnNamespace<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>>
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
        ? getGetApiNvmeofSubsystemNqnNamespaceKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.nvmeof.subsystem[':nqn'].namespace.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSubsystemNqnNamespace<TError = unknown>(
  args: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>>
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
        ? getGetApiNvmeofSubsystemNqnNamespaceKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.nvmeof.subsystem[':nqn'].namespace.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiNvmeofSubsystemNqnNamespaceKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace', 'POST'] as const
}

export function usePostApiNvmeofSubsystemNqnNamespace<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiNvmeofSubsystemNqnNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['$post']>
        },
      ) => parseResponse(client.api.nvmeof.subsystem[':nqn'].namespace.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiNvmeofSubsystemNqnNamespaceListHostsKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/list_hosts', args] as const
}

export function useGetApiNvmeofSubsystemNqnNamespaceListHosts<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiNvmeofSubsystemNqnNamespaceListHostsKey(args)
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
                (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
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
          client.api.nvmeof.subsystem[':nqn'].namespace.list_hosts.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSubsystemNqnNamespaceListHosts<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiNvmeofSubsystemNqnNamespaceListHostsKey(args)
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
                (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_hosts']['$get']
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
          client.api.nvmeof.subsystem[':nqn'].namespace.list_hosts.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetApiNvmeofSubsystemNqnNamespaceListLocationsKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/list_locations', args] as const
}

export function useGetApiNvmeofSubsystemNqnNamespaceListLocations<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiNvmeofSubsystemNqnNamespaceListLocationsKey(args)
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
                (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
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
          client.api.nvmeof.subsystem[':nqn'].namespace.list_locations.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSubsystemNqnNamespaceListLocations<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiNvmeofSubsystemNqnNamespaceListLocationsKey(args)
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
                (typeof client.api.nvmeof.subsystem)[':nqn']['namespace']['list_locations']['$get']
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
          client.api.nvmeof.subsystem[':nqn'].namespace.list_locations.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetApiNvmeofSubsystemNqnNamespaceNsidKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid', args] as const
}

export function useGetApiNvmeofSubsystemNqnNamespaceNsid<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']>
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
        ? getGetApiNvmeofSubsystemNqnNamespaceNsidKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSubsystemNqnNamespaceNsid<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']>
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
        ? getGetApiNvmeofSubsystemNqnNamespaceNsidKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiNvmeofSubsystemNqnNamespaceNsidKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid', 'DELETE'] as const
}

export function useDeleteApiNvmeofSubsystemNqnNamespaceNsid<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiNvmeofSubsystemNqnNamespaceNsidKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPatchApiNvmeofSubsystemNqnNamespaceNsidKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid', 'PATCH'] as const
}

export function usePatchApiNvmeofSubsystemNqnNamespaceNsid<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$patch']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiNvmeofSubsystemNqnNamespaceNsidKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['$patch']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].$patch(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidAddHost<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['add_host']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidAddHostKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['add_host']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].add_host.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupKey() {
  return [
    'api',
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group',
    'PUT',
  ] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_load_balancing_group']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroupKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_load_balancing_group']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].change_load_balancing_group.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidChangeLocation<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_location']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidChangeLocationKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_location']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].change_location.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_visibility']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidChangeVisibilityKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['change_visibility']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].change_visibility.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidDelHost<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['del_host']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidDelHostKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['del_host']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].del_host.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiNvmeofSubsystemNqnNamespaceNsidIoStatsKey(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
  >,
) {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats', args] as const
}

export function useGetApiNvmeofSubsystemNqnNamespaceNsidIoStats<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiNvmeofSubsystemNqnNamespaceNsidIoStatsKey(args)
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
                (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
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
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].io_stats.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNvmeofSubsystemNqnNamespaceNsidIoStats<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiNvmeofSubsystemNqnNamespaceNsidIoStatsKey(args)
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
                (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['io_stats']['$get']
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
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].io_stats.$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidRefreshSize<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['refresh_size']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidRefreshSizeKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['refresh_size']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].refresh_size.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidResizeKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidResize<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['resize']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidResizeKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['resize']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].resize.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_auto_resize']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidSetAutoResizeKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_auto_resize']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].set_auto_resize.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidSetQos<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_qos']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidSetQosKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_qos']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].set_qos.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_rbd_trash_image']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImageKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['set_rbd_trash_image']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].set_rbd_trash_image.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnNamespaceNsidUnpin<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['unpin']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnNamespaceNsidUnpinKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['namespace'][':nsid']['unpin']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].namespace[':nsid'].unpin.$put(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksKey() {
  return ['api', '/api/nvmeof/subsystem/:nqn/use_group_config_network_masks', 'PUT'] as const
}

export function usePutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.nvmeof.subsystem)[':nqn']['use_group_config_network_masks']['$put']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiNvmeofSubsystemNqnUseGroupConfigNetworkMasksKey()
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
            (typeof client.api.nvmeof.subsystem)[':nqn']['use_group_config_network_masks']['$put']
          >
        },
      ) =>
        parseResponse(
          client.api.nvmeof.subsystem[':nqn'].use_group_config_network_masks.$put(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiOsdKey(args: InferRequestType<typeof client.api.osd.$get>) {
  return ['api', '/api/osd', args] as const
}

export function useGetApiOsd<TError = unknown>(
  args: InferRequestType<typeof client.api.osd.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiOsdKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.api.osd.$get(args, clientOptions)), restSwrOptions),
  }
}

export function useImmutableGetApiOsd<TError = unknown>(
  args: InferRequestType<typeof client.api.osd.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiOsdKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.api.osd.$get(args, clientOptions)), restSwrOptions),
  }
}

export function getPostApiOsdKey() {
  return ['api', '/api/osd', 'POST'] as const
}

export function usePostApiOsd<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.api.osd.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOsdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.osd.$post> }) =>
        parseResponse(client.api.osd.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiOsdFlagsKey() {
  return ['api', '/api/osd/flags'] as const
}

export function useGetApiOsdFlags<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiOsdFlagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd.flags.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOsdFlags<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiOsdFlagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd.flags.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiOsdFlagsKey() {
  return ['api', '/api/osd/flags', 'PUT'] as const
}

export function usePutApiOsdFlags<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.$put>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.osd.flags.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiOsdFlagsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.osd.flags.$put> }) =>
        parseResponse(client.api.osd.flags.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiOsdFlagsIndividualKey() {
  return ['api', '/api/osd/flags/individual'] as const
}

export function useGetApiOsdFlagsIndividual<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOsdFlagsIndividualKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd.flags.individual.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOsdFlagsIndividual<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOsdFlagsIndividualKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd.flags.individual.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiOsdFlagsIndividualKey() {
  return ['api', '/api/osd/flags/individual', 'PUT'] as const
}

export function usePutApiOsdFlagsIndividual<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.flags.individual.$put>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.osd.flags.individual.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiOsdFlagsIndividualKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.osd.flags.individual.$put> },
      ) => parseResponse(client.api.osd.flags.individual.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiOsdSafeToDeleteKey(
  args: InferRequestType<typeof client.api.osd.safe_to_delete.$get>,
) {
  return ['api', '/api/osd/safe_to_delete', args] as const
}

export function useGetApiOsdSafeToDelete<TError = unknown>(
  args: InferRequestType<typeof client.api.osd.safe_to_delete.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>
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
        ? getGetApiOsdSafeToDeleteKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd.safe_to_delete.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOsdSafeToDelete<TError = unknown>(
  args: InferRequestType<typeof client.api.osd.safe_to_delete.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>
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
        ? getGetApiOsdSafeToDeleteKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_delete.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd.safe_to_delete.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiOsdSafeToDestroyKey(
  args: InferRequestType<typeof client.api.osd.safe_to_destroy.$get>,
) {
  return ['api', '/api/osd/safe_to_destroy', args] as const
}

export function useGetApiOsdSafeToDestroy<TError = unknown>(
  args: InferRequestType<typeof client.api.osd.safe_to_destroy.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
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
        ? getGetApiOsdSafeToDestroyKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd.safe_to_destroy.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOsdSafeToDestroy<TError = unknown>(
  args: InferRequestType<typeof client.api.osd.safe_to_destroy.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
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
        ? getGetApiOsdSafeToDestroyKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.safe_to_destroy.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd.safe_to_destroy.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiOsdSettingsKey() {
  return ['api', '/api/osd/settings'] as const
}

export function useGetApiOsdSettings<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiOsdSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd.settings.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOsdSettings<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiOsdSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.osd.settings.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd.settings.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiOsdSvcIdKey(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['$get']>,
) {
  return ['api', '/api/osd/:svc_id', args] as const
}

export function useGetApiOsdSvcId<TError = unknown>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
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
    enabled !== false ? (customKey === undefined ? getGetApiOsdSvcIdKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd[':svc_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOsdSvcId<TError = unknown>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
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
    enabled !== false ? (customKey === undefined ? getGetApiOsdSvcIdKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd[':svc_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiOsdSvcIdKey() {
  return ['api', '/api/osd/:svc_id', 'PUT'] as const
}

export function usePutApiOsdSvcId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$put']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.osd)[':svc_id']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiOsdSvcIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.osd)[':svc_id']['$put']> },
      ) => parseResponse(client.api.osd[':svc_id'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiOsdSvcIdKey() {
  return ['api', '/api/osd/:svc_id', 'DELETE'] as const
}

export function useDeleteApiOsdSvcId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['$delete']>>>
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.osd)[':svc_id']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiOsdSvcIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.osd)[':svc_id']['$delete']> },
      ) => parseResponse(client.api.osd[':svc_id'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiOsdSvcIdDestroyKey() {
  return ['api', '/api/osd/:svc_id/destroy', 'POST'] as const
}

export function usePostApiOsdSvcIdDestroy<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['destroy']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.osd)[':svc_id']['destroy']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOsdSvcIdDestroyKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.osd)[':svc_id']['destroy']['$post']> },
      ) => parseResponse(client.api.osd[':svc_id'].destroy.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiOsdSvcIdDevicesKey(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['devices']['$get']>,
) {
  return ['api', '/api/osd/:svc_id/devices', args] as const
}

export function useGetApiOsdSvcIdDevices<TError = unknown>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['devices']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>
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
        ? getGetApiOsdSvcIdDevicesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd[':svc_id'].devices.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOsdSvcIdDevices<TError = unknown>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['devices']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>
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
        ? getGetApiOsdSvcIdDevicesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['devices']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd[':svc_id'].devices.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiOsdSvcIdHistogramKey(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>,
) {
  return ['api', '/api/osd/:svc_id/histogram', args] as const
}

export function useGetApiOsdSvcIdHistogram<TError = unknown>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>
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
        ? getGetApiOsdSvcIdHistogramKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd[':svc_id'].histogram.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOsdSvcIdHistogram<TError = unknown>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>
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
        ? getGetApiOsdSvcIdHistogramKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['histogram']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd[':svc_id'].histogram.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiOsdSvcIdMarkKey() {
  return ['api', '/api/osd/:svc_id/mark', 'PUT'] as const
}

export function usePutApiOsdSvcIdMark<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['mark']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.osd)[':svc_id']['mark']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiOsdSvcIdMarkKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.osd)[':svc_id']['mark']['$put']> },
      ) => parseResponse(client.api.osd[':svc_id'].mark.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiOsdSvcIdPurgeKey() {
  return ['api', '/api/osd/:svc_id/purge', 'POST'] as const
}

export function usePostApiOsdSvcIdPurge<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['purge']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.osd)[':svc_id']['purge']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOsdSvcIdPurgeKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.osd)[':svc_id']['purge']['$post']> },
      ) => parseResponse(client.api.osd[':svc_id'].purge.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiOsdSvcIdReweightKey() {
  return ['api', '/api/osd/:svc_id/reweight', 'POST'] as const
}

export function usePostApiOsdSvcIdReweight<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['reweight']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.osd)[':svc_id']['reweight']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOsdSvcIdReweightKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.osd)[':svc_id']['reweight']['$post']> },
      ) => parseResponse(client.api.osd[':svc_id'].reweight.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiOsdSvcIdScrubKey() {
  return ['api', '/api/osd/:svc_id/scrub', 'POST'] as const
}

export function usePostApiOsdSvcIdScrub<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['scrub']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.osd)[':svc_id']['scrub']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOsdSvcIdScrubKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.osd)[':svc_id']['scrub']['$post']> },
      ) => parseResponse(client.api.osd[':svc_id'].scrub.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiOsdSvcIdSmartKey(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['smart']['$get']>,
) {
  return ['api', '/api/osd/:svc_id/smart', args] as const
}

export function useGetApiOsdSvcIdSmart<TError = unknown>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['smart']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>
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
        ? getGetApiOsdSvcIdSmartKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd[':svc_id'].smart.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOsdSvcIdSmart<TError = unknown>(
  args: InferRequestType<(typeof client.api.osd)[':svc_id']['smart']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>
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
        ? getGetApiOsdSvcIdSmartKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.osd)[':svc_id']['smart']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.osd[':svc_id'].smart.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPerfCountersKey() {
  return ['api', '/api/perf_counters'] as const
}

export function useGetApiPerfCounters<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPerfCountersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.perf_counters.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPerfCounters<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPerfCountersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.perf_counters.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.perf_counters.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPerfCountersMdsServiceIdKey(
  args: InferRequestType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/mds/:service_id', args] as const
}

export function useGetApiPerfCountersMdsServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>>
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
        ? getGetApiPerfCountersMdsServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.perf_counters.mds[':service_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPerfCountersMdsServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>>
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
        ? getGetApiPerfCountersMdsServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mds)[':service_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.perf_counters.mds[':service_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPerfCountersMgrServiceIdKey(
  args: InferRequestType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/mgr/:service_id', args] as const
}

export function useGetApiPerfCountersMgrServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>>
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
        ? getGetApiPerfCountersMgrServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.perf_counters.mgr[':service_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPerfCountersMgrServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>>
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
        ? getGetApiPerfCountersMgrServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mgr)[':service_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.perf_counters.mgr[':service_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPerfCountersMonServiceIdKey(
  args: InferRequestType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/mon/:service_id', args] as const
}

export function useGetApiPerfCountersMonServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>>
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
        ? getGetApiPerfCountersMonServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.perf_counters.mon[':service_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPerfCountersMonServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>>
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
        ? getGetApiPerfCountersMonServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.mon)[':service_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.perf_counters.mon[':service_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPerfCountersOsdServiceIdKey(
  args: InferRequestType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/osd/:service_id', args] as const
}

export function useGetApiPerfCountersOsdServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>>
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
        ? getGetApiPerfCountersOsdServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.perf_counters.osd[':service_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPerfCountersOsdServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>>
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
        ? getGetApiPerfCountersOsdServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.osd)[':service_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.perf_counters.osd[':service_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPerfCountersRbdMirrorServiceIdKey(
  args: InferRequestType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/rbd-mirror/:service_id', args] as const
}

export function useGetApiPerfCountersRbdMirrorServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>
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
        ? getGetApiPerfCountersRbdMirrorServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api.perf_counters['rbd-mirror'][':service_id'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPerfCountersRbdMirrorServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>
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
        ? getGetApiPerfCountersRbdMirrorServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.perf_counters)['rbd-mirror'][':service_id']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api.perf_counters['rbd-mirror'][':service_id'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetApiPerfCountersRgwServiceIdKey(
  args: InferRequestType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/rgw/:service_id', args] as const
}

export function useGetApiPerfCountersRgwServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>>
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
        ? getGetApiPerfCountersRgwServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.perf_counters.rgw[':service_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPerfCountersRgwServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>>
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
        ? getGetApiPerfCountersRgwServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.perf_counters.rgw)[':service_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.perf_counters.rgw[':service_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPerfCountersTcmuRunnerServiceIdKey(
  args: InferRequestType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>,
) {
  return ['api', '/api/perf_counters/tcmu-runner/:service_id', args] as const
}

export function useGetApiPerfCountersTcmuRunnerServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>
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
        ? getGetApiPerfCountersTcmuRunnerServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api.perf_counters['tcmu-runner'][':service_id'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPerfCountersTcmuRunnerServiceId<TError = unknown>(
  args: InferRequestType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>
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
        ? getGetApiPerfCountersTcmuRunnerServiceIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.api.perf_counters)['tcmu-runner'][':service_id']['$get']>
            >
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api.perf_counters['tcmu-runner'][':service_id'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetApiPoolKey(args: InferRequestType<typeof client.api.pool.$get>) {
  return ['api', '/api/pool', args] as const
}

export function useGetApiPool<TError = unknown>(
  args: InferRequestType<typeof client.api.pool.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPoolKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.api.pool.$get(args, clientOptions)), restSwrOptions),
  }
}

export function useImmutableGetApiPool<TError = unknown>(
  args: InferRequestType<typeof client.api.pool.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPoolKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.api.pool.$get(args, clientOptions)), restSwrOptions),
  }
}

export function getPostApiPoolKey() {
  return ['api', '/api/pool', 'POST'] as const
}

export function usePostApiPool<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.pool.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.api.pool.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPoolKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.pool.$post> }) =>
        parseResponse(client.api.pool.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiPoolPoolNameKey(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['$get']>,
) {
  return ['api', '/api/pool/:pool_name', args] as const
}

export function useGetApiPoolPoolName<TError = unknown>(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>>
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
        ? getGetApiPoolPoolNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.pool[':pool_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPoolPoolName<TError = unknown>(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>>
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
        ? getGetApiPoolPoolNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.pool[':pool_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiPoolPoolNameKey() {
  return ['api', '/api/pool/:pool_name', 'PUT'] as const
}

export function usePutApiPoolPoolName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$put']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.pool)[':pool_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPoolPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.pool)[':pool_name']['$put']> },
      ) => parseResponse(client.api.pool[':pool_name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPoolPoolNameKey() {
  return ['api', '/api/pool/:pool_name', 'DELETE'] as const
}

export function useDeleteApiPoolPoolName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.pool)[':pool_name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPoolPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.pool)[':pool_name']['$delete']> },
      ) => parseResponse(client.api.pool[':pool_name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiPoolPoolNameConfigurationKey(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>,
) {
  return ['api', '/api/pool/:pool_name/configuration', args] as const
}

export function useGetApiPoolPoolNameConfiguration<TError = unknown>(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>>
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
        ? getGetApiPoolPoolNameConfigurationKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.pool[':pool_name'].configuration.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPoolPoolNameConfiguration<TError = unknown>(
  args: InferRequestType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>>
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
        ? getGetApiPoolPoolNameConfigurationKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['configuration']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.pool[':pool_name'].configuration.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiPoolPoolNameMigrateKey() {
  return ['api', '/api/pool/:pool_name/migrate', 'POST'] as const
}

export function usePostApiPoolPoolNameMigrate<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.pool)[':pool_name']['migrate']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.pool)[':pool_name']['migrate']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPoolPoolNameMigrateKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.pool)[':pool_name']['migrate']['$post']> },
      ) => parseResponse(client.api.pool[':pool_name'].migrate.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiPrometheusKey(args: InferRequestType<typeof client.api.prometheus.$get>) {
  return ['api', '/api/prometheus', args] as const
}

export function useGetApiPrometheus<TError = unknown>(
  args: InferRequestType<typeof client.api.prometheus.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPrometheusKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPrometheus<TError = unknown>(
  args: InferRequestType<typeof client.api.prometheus.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPrometheusKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPrometheusAlertgroupKey(
  args: InferRequestType<typeof client.api.prometheus.alertgroup.$get>,
) {
  return ['api', '/api/prometheus/alertgroup', args] as const
}

export function useGetApiPrometheusAlertgroup<TError = unknown>(
  args: InferRequestType<typeof client.api.prometheus.alertgroup.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>>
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
        ? getGetApiPrometheusAlertgroupKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.alertgroup.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPrometheusAlertgroup<TError = unknown>(
  args: InferRequestType<typeof client.api.prometheus.alertgroup.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>>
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
        ? getGetApiPrometheusAlertgroupKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.alertgroup.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.alertgroup.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPrometheusDataKey() {
  return ['api', '/api/prometheus/data'] as const
}

export function useGetApiPrometheusData<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPrometheusDataKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.data.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPrometheusData<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPrometheusDataKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.data.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.data.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPrometheusNotificationsKey() {
  return ['api', '/api/prometheus/notifications'] as const
}

export function useGetApiPrometheusNotifications<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPrometheusNotificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.notifications.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPrometheusNotifications<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPrometheusNotificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.notifications.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.notifications.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiPrometheusPrometheusQueryDataKey() {
  return ['api', '/api/prometheus/prometheus_query_data'] as const
}

export function useGetApiPrometheusPrometheusQueryData<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPrometheusPrometheusQueryDataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.prometheus.prometheus_query_data.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPrometheusPrometheusQueryData<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPrometheusPrometheusQueryDataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.prometheus.prometheus_query_data.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.prometheus.prometheus_query_data.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiPrometheusRemoveRemoteWriteKey() {
  return ['api', '/api/prometheus/remove_remote_write', 'PUT'] as const
}

export function usePutApiPrometheusRemoveRemoteWrite<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.prometheus.remove_remote_write.$put>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.prometheus.remove_remote_write.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPrometheusRemoveRemoteWriteKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.prometheus.remove_remote_write.$put> },
      ) => parseResponse(client.api.prometheus.remove_remote_write.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiPrometheusRulesKey() {
  return ['api', '/api/prometheus/rules'] as const
}

export function useGetApiPrometheusRules<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPrometheusRulesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.rules.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPrometheusRules<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPrometheusRulesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.rules.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.rules.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiPrometheusSetRemoteWriteKey() {
  return ['api', '/api/prometheus/set_remote_write', 'PUT'] as const
}

export function usePutApiPrometheusSetRemoteWrite<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.prometheus.set_remote_write.$put>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.prometheus.set_remote_write.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPrometheusSetRemoteWriteKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.prometheus.set_remote_write.$put> },
      ) => parseResponse(client.api.prometheus.set_remote_write.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiPrometheusSilenceKey() {
  return ['api', '/api/prometheus/silence', 'POST'] as const
}

export function usePostApiPrometheusSilence<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silence.$post>>>
      >
    >,
    TError,
    Key,
    undefined
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPrometheusSilenceKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.api.prometheus.silence.$post(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPrometheusSilenceSIdKey() {
  return ['api', '/api/prometheus/silence/:s_id', 'DELETE'] as const
}

export function useDeleteApiPrometheusSilenceSId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.prometheus.silence)[':s_id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.prometheus.silence)[':s_id']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPrometheusSilenceSIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.prometheus.silence)[':s_id']['$delete']> },
      ) => parseResponse(client.api.prometheus.silence[':s_id'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiPrometheusSilencesKey() {
  return ['api', '/api/prometheus/silences'] as const
}

export function useGetApiPrometheusSilences<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPrometheusSilencesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.silences.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPrometheusSilences<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPrometheusSilencesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.prometheus.silences.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.prometheus.silences.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwAccountsKey(
  args: InferRequestType<typeof client.api.rgw.accounts.$get>,
) {
  return ['api', '/api/rgw/accounts', args] as const
}

export function useGetApiRgwAccounts<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.accounts.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwAccountsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.accounts.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwAccounts<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.accounts.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwAccountsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.accounts.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiRgwAccountsKey() {
  return ['api', '/api/rgw/accounts', 'POST'] as const
}

export function usePostApiRgwAccounts<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.accounts.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwAccountsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.rgw.accounts.$post> }) =>
        parseResponse(client.api.rgw.accounts.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwAccountsExistsKey(
  args: InferRequestType<typeof client.api.rgw.accounts.exists.$get>,
) {
  return ['api', '/api/rgw/accounts/exists', args] as const
}

export function useGetApiRgwAccountsExists<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.accounts.exists.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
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
        ? getGetApiRgwAccountsExistsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.accounts.exists.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwAccountsExists<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.accounts.exists.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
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
        ? getGetApiRgwAccountsExistsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.accounts.exists.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.accounts.exists.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwAccountsAccountIdKey(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$get']>,
) {
  return ['api', '/api/rgw/accounts/:account_id', args] as const
}

export function useGetApiRgwAccountsAccountId<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>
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
        ? getGetApiRgwAccountsAccountIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.accounts[':account_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwAccountsAccountId<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>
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
        ? getGetApiRgwAccountsAccountIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.accounts[':account_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwAccountsAccountIdKey() {
  return ['api', '/api/rgw/accounts/:account_id', 'PUT'] as const
}

export function usePutApiRgwAccountsAccountId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$put']> },
      ) => parseResponse(client.api.rgw.accounts[':account_id'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwAccountsAccountIdKey() {
  return ['api', '/api/rgw/accounts/:account_id', 'DELETE'] as const
}

export function useDeleteApiRgwAccountsAccountId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['$delete']> },
      ) => parseResponse(client.api.rgw.accounts[':account_id'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiRgwAccountsAccountIdQuotaKey() {
  return ['api', '/api/rgw/accounts/:account_id/quota', 'PUT'] as const
}

export function usePutApiRgwAccountsAccountIdQuota<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwAccountsAccountIdQuotaKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['quota']['$put']>
        },
      ) => parseResponse(client.api.rgw.accounts[':account_id'].quota.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiRgwAccountsAccountIdQuotaStatusKey() {
  return ['api', '/api/rgw/accounts/:account_id/quota/status', 'PUT'] as const
}

export function usePutApiRgwAccountsAccountIdQuotaStatus<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['quota']['status']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwAccountsAccountIdQuotaStatusKey()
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
            (typeof client.api.rgw.accounts)[':account_id']['quota']['status']['$put']
          >
        },
      ) =>
        parseResponse(client.api.rgw.accounts[':account_id'].quota.status.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwAccountsAccountIdRolesKey(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>,
) {
  return ['api', '/api/rgw/accounts/:account_id/roles', args] as const
}

export function useGetApiRgwAccountsAccountIdRoles<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>>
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
        ? getGetApiRgwAccountsAccountIdRolesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.accounts[':account_id'].roles.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwAccountsAccountIdRoles<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>>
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
        ? getGetApiRgwAccountsAccountIdRolesKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.accounts[':account_id'].roles.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwAccountsAccountIdRolesKey() {
  return ['api', '/api/rgw/accounts/:account_id/roles', 'PUT'] as const
}

export function usePutApiRgwAccountsAccountIdRoles<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwAccountsAccountIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$put']>
        },
      ) => parseResponse(client.api.rgw.accounts[':account_id'].roles.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiRgwAccountsAccountIdRolesKey() {
  return ['api', '/api/rgw/accounts/:account_id/roles', 'POST'] as const
}

export function usePostApiRgwAccountsAccountIdRoles<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwAccountsAccountIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.rgw.accounts)[':account_id']['roles']['$post']>
        },
      ) => parseResponse(client.api.rgw.accounts[':account_id'].roles.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwAccountsAccountIdRolesRoleNameKey(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
  >,
) {
  return ['api', '/api/rgw/accounts/:account_id/roles/:role_name', args] as const
}

export function useGetApiRgwAccountsAccountIdRolesRoleName<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiRgwAccountsAccountIdRolesRoleNameKey(args)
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
                (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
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
          client.api.rgw.accounts[':account_id'].roles[':role_name'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwAccountsAccountIdRolesRoleName<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiRgwAccountsAccountIdRolesRoleNameKey(args)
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
                (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$get']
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
          client.api.rgw.accounts[':account_id'].roles[':role_name'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiRgwAccountsAccountIdRolesRoleNameKey() {
  return ['api', '/api/rgw/accounts/:account_id/roles/:role_name', 'DELETE'] as const
}

export function useDeleteApiRgwAccountsAccountIdRolesRoleName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwAccountsAccountIdRolesRoleNameKey()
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
            (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.rgw.accounts[':account_id'].roles[':role_name'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwAccountsAccountIdRolesRoleNamePolicyKey(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
  >,
) {
  return ['api', '/api/rgw/accounts/:account_id/roles/:role_name/policy', args] as const
}

export function useGetApiRgwAccountsAccountIdRolesRoleNamePolicy<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiRgwAccountsAccountIdRolesRoleNamePolicyKey(args)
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
                (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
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
          client.api.rgw.accounts[':account_id'].roles[':role_name'].policy.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwAccountsAccountIdRolesRoleNamePolicy<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiRgwAccountsAccountIdRolesRoleNamePolicyKey(args)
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
                (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$get']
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
          client.api.rgw.accounts[':account_id'].roles[':role_name'].policy.$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getPostApiRgwAccountsAccountIdRolesRoleNamePolicyKey() {
  return ['api', '/api/rgw/accounts/:account_id/roles/:role_name/policy', 'POST'] as const
}

export function usePostApiRgwAccountsAccountIdRolesRoleNamePolicy<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$post']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwAccountsAccountIdRolesRoleNamePolicyKey()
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
            (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy']['$post']
          >
        },
      ) =>
        parseResponse(
          client.api.rgw.accounts[':account_id'].roles[':role_name'].policy.$post(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameKey(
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

export function useGetApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameKey(args)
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
                (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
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
          client.api.rgw.accounts[':account_id'].roles[':role_name'].policy[':policy_name'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameKey(args)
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
                (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$get']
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
          client.api.rgw.accounts[':account_id'].roles[':role_name'].policy[':policy_name'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameKey() {
  return [
    'api',
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    'DELETE',
  ] as const
}

export function useDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyNameKey()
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
            (typeof client.api.rgw.accounts)[':account_id']['roles'][':role_name']['policy'][':policy_name']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.rgw.accounts[':account_id'].roles[':role_name'].policy[':policy_name'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwBucketKey(args: InferRequestType<typeof client.api.rgw.bucket.$get>) {
  return ['api', '/api/rgw/bucket', args] as const
}

export function useGetApiRgwBucket<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwBucketKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwBucket<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwBucketKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiRgwBucketKey() {
  return ['api', '/api/rgw/bucket', 'POST'] as const
}

export function usePostApiRgwBucket<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.bucket.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwBucketKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.rgw.bucket.$post> }) =>
        parseResponse(client.api.rgw.bucket.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwBucketDeleteEncryptionKey() {
  return ['api', '/api/rgw/bucket/deleteEncryption', 'DELETE'] as const
}

export function useDeleteApiRgwBucketDeleteEncryption<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.bucket.deleteEncryption.$delete>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.bucket.deleteEncryption.$delete>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwBucketDeleteEncryptionKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.rgw.bucket.deleteEncryption.$delete> },
      ) => parseResponse(client.api.rgw.bucket.deleteEncryption.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwBucketGetEncryptionKey(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryption.$get>,
) {
  return ['api', '/api/rgw/bucket/getEncryption', args] as const
}

export function useGetApiRgwBucketGetEncryption<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryption.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>>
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
        ? getGetApiRgwBucketGetEncryptionKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket.getEncryption.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwBucketGetEncryption<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryption.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>>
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
        ? getGetApiRgwBucketGetEncryptionKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryption.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket.getEncryption.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwBucketGetEncryptionConfigKey(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>,
) {
  return ['api', '/api/rgw/bucket/getEncryptionConfig', args] as const
}

export function useGetApiRgwBucketGetEncryptionConfig<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>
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
        ? getGetApiRgwBucketGetEncryptionConfigKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.bucket.getEncryptionConfig.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwBucketGetEncryptionConfig<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>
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
        ? getGetApiRgwBucketGetEncryptionConfigKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.bucket.getEncryptionConfig.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.bucket.getEncryptionConfig.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwBucketLifecycleKey(
  args: InferRequestType<typeof client.api.rgw.bucket.lifecycle.$get>,
) {
  return ['api', '/api/rgw/bucket/lifecycle', args] as const
}

export function useGetApiRgwBucketLifecycle<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.lifecycle.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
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
        ? getGetApiRgwBucketLifecycleKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket.lifecycle.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwBucketLifecycle<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.lifecycle.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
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
        ? getGetApiRgwBucketLifecycleKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket.lifecycle.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwBucketLifecycleKey() {
  return ['api', '/api/rgw/bucket/lifecycle', 'PUT'] as const
}

export function usePutApiRgwBucketLifecycle<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.lifecycle.$put>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.bucket.lifecycle.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwBucketLifecycleKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.rgw.bucket.lifecycle.$put> },
      ) => parseResponse(client.api.rgw.bucket.lifecycle.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwBucketNotificationKey(
  args: InferRequestType<typeof client.api.rgw.bucket.notification.$get>,
) {
  return ['api', '/api/rgw/bucket/notification', args] as const
}

export function useGetApiRgwBucketNotification<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.notification.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>>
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
        ? getGetApiRgwBucketNotificationKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket.notification.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwBucketNotification<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.notification.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>>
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
        ? getGetApiRgwBucketNotificationKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket.notification.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwBucketNotificationKey() {
  return ['api', '/api/rgw/bucket/notification', 'PUT'] as const
}

export function usePutApiRgwBucketNotification<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$put>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.bucket.notification.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwBucketNotificationKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.rgw.bucket.notification.$put> },
      ) => parseResponse(client.api.rgw.bucket.notification.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwBucketNotificationKey() {
  return ['api', '/api/rgw/bucket/notification', 'DELETE'] as const
}

export function useDeleteApiRgwBucketNotification<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.bucket.notification.$delete>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.bucket.notification.$delete>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwBucketNotificationKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.rgw.bucket.notification.$delete> },
      ) => parseResponse(client.api.rgw.bucket.notification.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwBucketRatelimitKey(
  args: InferRequestType<typeof client.api.rgw.bucket.ratelimit.$get>,
) {
  return ['api', '/api/rgw/bucket/ratelimit', args] as const
}

export function useGetApiRgwBucketRatelimit<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.ratelimit.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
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
        ? getGetApiRgwBucketRatelimitKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket.ratelimit.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwBucketRatelimit<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.bucket.ratelimit.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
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
        ? getGetApiRgwBucketRatelimitKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.bucket.ratelimit.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket.ratelimit.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwBucketSetEncryptionConfigKey() {
  return ['api', '/api/rgw/bucket/setEncryptionConfig', 'PUT'] as const
}

export function usePutApiRgwBucketSetEncryptionConfig<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.bucket.setEncryptionConfig.$put>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.bucket.setEncryptionConfig.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwBucketSetEncryptionConfigKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.rgw.bucket.setEncryptionConfig.$put> },
      ) => parseResponse(client.api.rgw.bucket.setEncryptionConfig.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwBucketBucketKey(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$get']>,
) {
  return ['api', '/api/rgw/bucket/:bucket', args] as const
}

export function useGetApiRgwBucketBucket<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>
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
        ? getGetApiRgwBucketBucketKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket[':bucket'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwBucketBucket<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>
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
        ? getGetApiRgwBucketBucketKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket[':bucket'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwBucketBucketKey() {
  return ['api', '/api/rgw/bucket/:bucket', 'PUT'] as const
}

export function usePutApiRgwBucketBucket<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$put']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwBucketBucketKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$put']> },
      ) => parseResponse(client.api.rgw.bucket[':bucket'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwBucketBucketKey() {
  return ['api', '/api/rgw/bucket/:bucket', 'DELETE'] as const
}

export function useDeleteApiRgwBucketBucket<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.bucket)[':bucket']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwBucketBucketKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.bucket)[':bucket']['$delete']> },
      ) => parseResponse(client.api.rgw.bucket[':bucket'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwBucketUidRatelimitKey(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>,
) {
  return ['api', '/api/rgw/bucket/:uid/ratelimit', args] as const
}

export function useGetApiRgwBucketUidRatelimit<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>>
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
        ? getGetApiRgwBucketUidRatelimitKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket[':uid'].ratelimit.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwBucketUidRatelimit<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>>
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
        ? getGetApiRgwBucketUidRatelimitKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.bucket[':uid'].ratelimit.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwBucketUidRatelimitKey() {
  return ['api', '/api/rgw/bucket/:uid/ratelimit', 'PUT'] as const
}

export function usePutApiRgwBucketUidRatelimit<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwBucketUidRatelimitKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.rgw.bucket)[':uid']['ratelimit']['$put']> },
      ) => parseResponse(client.api.rgw.bucket[':uid'].ratelimit.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwDaemonKey() {
  return ['api', '/api/rgw/daemon'] as const
}

export function useGetApiRgwDaemon<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwDaemonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.daemon.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwDaemon<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwDaemonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.daemon.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.daemon.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwDaemonSetMultisiteConfigKey() {
  return ['api', '/api/rgw/daemon/set_multisite_config', 'PUT'] as const
}

export function usePutApiRgwDaemonSetMultisiteConfig<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.daemon.set_multisite_config.$put>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.daemon.set_multisite_config.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwDaemonSetMultisiteConfigKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.rgw.daemon.set_multisite_config.$put> },
      ) => parseResponse(client.api.rgw.daemon.set_multisite_config.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwDaemonSvcIdKey(
  args: InferRequestType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>,
) {
  return ['api', '/api/rgw/daemon/:svc_id', args] as const
}

export function useGetApiRgwDaemonSvcId<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>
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
        ? getGetApiRgwDaemonSvcIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.daemon[':svc_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwDaemonSvcId<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>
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
        ? getGetApiRgwDaemonSvcIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.daemon)[':svc_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.daemon[':svc_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwMultisiteSyncFlowKey() {
  return ['api', '/api/rgw/multisite/sync-flow', 'PUT'] as const
}

export function usePutApiRgwMultisiteSyncFlow<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-flow']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.multisite)['sync-flow']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwMultisiteSyncFlowKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.multisite)['sync-flow']['$put']> },
      ) => parseResponse(client.api.rgw.multisite['sync-flow'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdKey() {
  return ['api', '/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id', 'DELETE'] as const
}

export function useDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.rgw.multisite)['sync-flow'][':flow_id'][':flow_type'][':group_id']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupIdKey()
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
            (typeof client.api.rgw.multisite)['sync-flow'][':flow_id'][':flow_type'][':group_id']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.rgw.multisite['sync-flow'][':flow_id'][':flow_type'][':group_id'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getPutApiRgwMultisiteSyncPipeKey() {
  return ['api', '/api/rgw/multisite/sync-pipe', 'PUT'] as const
}

export function usePutApiRgwMultisiteSyncPipe<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-pipe']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.multisite)['sync-pipe']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwMultisiteSyncPipeKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.multisite)['sync-pipe']['$put']> },
      ) => parseResponse(client.api.rgw.multisite['sync-pipe'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdKey() {
  return ['api', '/api/rgw/multisite/sync-pipe/:group_id/:pipe_id', 'DELETE'] as const
}

export function useDeleteApiRgwMultisiteSyncPipeGroupIdPipeId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.rgw.multisite)['sync-pipe'][':group_id'][':pipe_id']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwMultisiteSyncPipeGroupIdPipeIdKey()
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
            (typeof client.api.rgw.multisite)['sync-pipe'][':group_id'][':pipe_id']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.rgw.multisite['sync-pipe'][':group_id'][':pipe_id'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwMultisiteSyncPolicyKey(
  args: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>,
) {
  return ['api', '/api/rgw/multisite/sync-policy', args] as const
}

export function useGetApiRgwMultisiteSyncPolicy<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>>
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
        ? getGetApiRgwMultisiteSyncPolicyKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.multisite['sync-policy'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwMultisiteSyncPolicy<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>>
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
        ? getGetApiRgwMultisiteSyncPolicyKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.multisite['sync-policy'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwMultisiteSyncPolicyGroupKey() {
  return ['api', '/api/rgw/multisite/sync-policy-group', 'PUT'] as const
}

export function usePutApiRgwMultisiteSyncPolicyGroup<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwMultisiteSyncPolicyGroupKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$put']>
        },
      ) => parseResponse(client.api.rgw.multisite['sync-policy-group'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiRgwMultisiteSyncPolicyGroupKey() {
  return ['api', '/api/rgw/multisite/sync-policy-group', 'POST'] as const
}

export function usePostApiRgwMultisiteSyncPolicyGroup<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwMultisiteSyncPolicyGroupKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group']['$post']>
        },
      ) => parseResponse(client.api.rgw.multisite['sync-policy-group'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwMultisiteSyncPolicyGroupGroupIdKey(
  args: InferRequestType<
    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
  >,
) {
  return ['api', '/api/rgw/multisite/sync-policy-group/:group_id', args] as const
}

export function useGetApiRgwMultisiteSyncPolicyGroupGroupId<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiRgwMultisiteSyncPolicyGroupGroupIdKey(args)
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
                (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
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
          client.api.rgw.multisite['sync-policy-group'][':group_id'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwMultisiteSyncPolicyGroupGroupId<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiRgwMultisiteSyncPolicyGroupGroupIdKey(args)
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
                (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$get']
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
          client.api.rgw.multisite['sync-policy-group'][':group_id'].$get(args, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdKey() {
  return ['api', '/api/rgw/multisite/sync-policy-group/:group_id', 'DELETE'] as const
}

export function useDeleteApiRgwMultisiteSyncPolicyGroupGroupId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwMultisiteSyncPolicyGroupGroupIdKey()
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
            (typeof client.api.rgw.multisite)['sync-policy-group'][':group_id']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.rgw.multisite['sync-policy-group'][':group_id'].$delete(arg, clientOptions),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwMultisiteSyncStatusKey(
  args: InferRequestType<typeof client.api.rgw.multisite.sync_status.$get>,
) {
  return ['api', '/api/rgw/multisite/sync_status', args] as const
}

export function useGetApiRgwMultisiteSyncStatus<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.multisite.sync_status.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>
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
        ? getGetApiRgwMultisiteSyncStatusKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.multisite.sync_status.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwMultisiteSyncStatus<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.multisite.sync_status.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>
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
        ? getGetApiRgwMultisiteSyncStatusKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.multisite.sync_status.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.multisite.sync_status.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwRealmKey(args: InferRequestType<typeof client.api.rgw.realm.$get>) {
  return ['api', '/api/rgw/realm', args] as const
}

export function useGetApiRgwRealm<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.realm.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwRealmKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.realm.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwRealm<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.realm.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwRealmKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.realm.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiRgwRealmKey() {
  return ['api', '/api/rgw/realm', 'POST'] as const
}

export function usePostApiRgwRealm<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.realm.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwRealmKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.rgw.realm.$post> }) =>
        parseResponse(client.api.rgw.realm.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwRealmGetAllRealmsInfoKey() {
  return ['api', '/api/rgw/realm/get_all_realms_info'] as const
}

export function useGetApiRgwRealmGetAllRealmsInfo<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRgwRealmGetAllRealmsInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.realm.get_all_realms_info.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwRealmGetAllRealmsInfo<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRgwRealmGetAllRealmsInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.realm.get_all_realms_info.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.realm.get_all_realms_info.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwRealmGetRealmTokensKey() {
  return ['api', '/api/rgw/realm/get_realm_tokens'] as const
}

export function useGetApiRgwRealmGetRealmTokens<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRgwRealmGetRealmTokensKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.realm.get_realm_tokens.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwRealmGetRealmTokens<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRgwRealmGetRealmTokensKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.realm.get_realm_tokens.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.realm.get_realm_tokens.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiRgwRealmImportRealmTokenKey() {
  return ['api', '/api/rgw/realm/import_realm_token', 'POST'] as const
}

export function usePostApiRgwRealmImportRealmToken<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.realm.import_realm_token.$post>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.realm.import_realm_token.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwRealmImportRealmTokenKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.rgw.realm.import_realm_token.$post> },
      ) => parseResponse(client.api.rgw.realm.import_realm_token.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwRealmRealmNameKey(
  args: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$get']>,
) {
  return ['api', '/api/rgw/realm/:realm_name', args] as const
}

export function useGetApiRgwRealmRealmName<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>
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
        ? getGetApiRgwRealmRealmNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.realm[':realm_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwRealmRealmName<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>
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
        ? getGetApiRgwRealmRealmNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.realm[':realm_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwRealmRealmNameKey() {
  return ['api', '/api/rgw/realm/:realm_name', 'PUT'] as const
}

export function usePutApiRgwRealmRealmName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwRealmRealmNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$put']> },
      ) => parseResponse(client.api.rgw.realm[':realm_name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwRealmRealmNameKey() {
  return ['api', '/api/rgw/realm/:realm_name', 'DELETE'] as const
}

export function useDeleteApiRgwRealmRealmName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.realm)[':realm_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwRealmRealmNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.realm)[':realm_name']['$delete']> },
      ) => parseResponse(client.api.rgw.realm[':realm_name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwSiteKey(args: InferRequestType<typeof client.api.rgw.site.$get>) {
  return ['api', '/api/rgw/site', args] as const
}

export function useGetApiRgwSite<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.site.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwSiteKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.site.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwSite<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.site.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwSiteKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.site.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.site.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwTopicKey() {
  return ['api', '/api/rgw/topic'] as const
}

export function useGetApiRgwTopic<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwTopicKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.topic.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwTopic<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwTopicKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.topic.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiRgwTopicKey() {
  return ['api', '/api/rgw/topic', 'POST'] as const
}

export function usePostApiRgwTopic<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.topic.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.topic.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwTopicKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.rgw.topic.$post> }) =>
        parseResponse(client.api.rgw.topic.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwTopicKeyKey(
  args: InferRequestType<(typeof client.api.rgw.topic)[':key']['$get']>,
) {
  return ['api', '/api/rgw/topic/:key', args] as const
}

export function useGetApiRgwTopicKey<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.topic)[':key']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>>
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
    enabled !== false ? (customKey === undefined ? getGetApiRgwTopicKeyKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.topic[':key'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwTopicKey<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.topic)[':key']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>>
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
    enabled !== false ? (customKey === undefined ? getGetApiRgwTopicKeyKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.topic[':key'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiRgwTopicKeyKey() {
  return ['api', '/api/rgw/topic/:key', 'DELETE'] as const
}

export function useDeleteApiRgwTopicKey<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.topic)[':key']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.topic)[':key']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwTopicKeyKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.topic)[':key']['$delete']> },
      ) => parseResponse(client.api.rgw.topic[':key'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwUserKey(args: InferRequestType<typeof client.api.rgw.user.$get>) {
  return ['api', '/api/rgw/user', args] as const
}

export function useGetApiRgwUser<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.user.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwUserKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwUser<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.user.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwUserKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiRgwUserKey() {
  return ['api', '/api/rgw/user', 'POST'] as const
}

export function usePostApiRgwUser<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.user.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwUserKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.rgw.user.$post> }) =>
        parseResponse(client.api.rgw.user.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwUserGetEmailsKey(
  args: InferRequestType<typeof client.api.rgw.user.get_emails.$get>,
) {
  return ['api', '/api/rgw/user/get_emails', args] as const
}

export function useGetApiRgwUserGetEmails<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.user.get_emails.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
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
        ? getGetApiRgwUserGetEmailsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user.get_emails.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwUserGetEmails<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.user.get_emails.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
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
        ? getGetApiRgwUserGetEmailsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.get_emails.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user.get_emails.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwUserRatelimitKey(
  args: InferRequestType<typeof client.api.rgw.user.ratelimit.$get>,
) {
  return ['api', '/api/rgw/user/ratelimit', args] as const
}

export function useGetApiRgwUserRatelimit<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.user.ratelimit.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>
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
        ? getGetApiRgwUserRatelimitKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user.ratelimit.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwUserRatelimit<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.user.ratelimit.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>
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
        ? getGetApiRgwUserRatelimitKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.user.ratelimit.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user.ratelimit.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwUserUidKey(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['$get']>,
) {
  return ['api', '/api/rgw/user/:uid', args] as const
}

export function useGetApiRgwUserUid<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>>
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
    enabled !== false ? (customKey === undefined ? getGetApiRgwUserUidKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user[':uid'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwUserUid<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>>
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
    enabled !== false ? (customKey === undefined ? getGetApiRgwUserUidKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user[':uid'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwUserUidKey() {
  return ['api', '/api/rgw/user/:uid', 'PUT'] as const
}

export function usePutApiRgwUserUid<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$put']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwUserUidKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.user)[':uid']['$put']> },
      ) => parseResponse(client.api.rgw.user[':uid'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwUserUidKey() {
  return ['api', '/api/rgw/user/:uid', 'DELETE'] as const
}

export function useDeleteApiRgwUserUid<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['$delete']>>>
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwUserUidKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.user)[':uid']['$delete']> },
      ) => parseResponse(client.api.rgw.user[':uid'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiRgwUserUidCapabilityKey() {
  return ['api', '/api/rgw/user/:uid/capability', 'POST'] as const
}

export function usePostApiRgwUserUidCapability<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['capability']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwUserUidCapabilityKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$post']> },
      ) => parseResponse(client.api.rgw.user[':uid'].capability.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwUserUidCapabilityKey() {
  return ['api', '/api/rgw/user/:uid/capability', 'DELETE'] as const
}

export function useDeleteApiRgwUserUidCapability<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['capability']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwUserUidCapabilityKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.rgw.user)[':uid']['capability']['$delete']> },
      ) => parseResponse(client.api.rgw.user[':uid'].capability.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiRgwUserUidKeyKey() {
  return ['api', '/api/rgw/user/:uid/key', 'POST'] as const
}

export function usePostApiRgwUserUidKey<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['key']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwUserUidKeyKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$post']> },
      ) => parseResponse(client.api.rgw.user[':uid'].key.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwUserUidKeyKey() {
  return ['api', '/api/rgw/user/:uid/key', 'DELETE'] as const
}

export function useDeleteApiRgwUserUidKey<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['key']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwUserUidKeyKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.user)[':uid']['key']['$delete']> },
      ) => parseResponse(client.api.rgw.user[':uid'].key.$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwUserUidQuotaKey(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>,
) {
  return ['api', '/api/rgw/user/:uid/quota', args] as const
}

export function useGetApiRgwUserUidQuota<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>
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
        ? getGetApiRgwUserUidQuotaKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user[':uid'].quota.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwUserUidQuota<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>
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
        ? getGetApiRgwUserUidQuotaKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user[':uid'].quota.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwUserUidQuotaKey() {
  return ['api', '/api/rgw/user/:uid/quota', 'PUT'] as const
}

export function usePutApiRgwUserUidQuota<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['quota']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwUserUidQuotaKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.user)[':uid']['quota']['$put']> },
      ) => parseResponse(client.api.rgw.user[':uid'].quota.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwUserUidRatelimitKey(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>,
) {
  return ['api', '/api/rgw/user/:uid/ratelimit', args] as const
}

export function useGetApiRgwUserUidRatelimit<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>>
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
        ? getGetApiRgwUserUidRatelimitKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user[':uid'].ratelimit.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwUserUidRatelimit<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>>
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
        ? getGetApiRgwUserUidRatelimitKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.user[':uid'].ratelimit.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwUserUidRatelimitKey() {
  return ['api', '/api/rgw/user/:uid/ratelimit', 'PUT'] as const
}

export function usePutApiRgwUserUidRatelimit<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwUserUidRatelimitKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.rgw.user)[':uid']['ratelimit']['$put']> },
      ) => parseResponse(client.api.rgw.user[':uid'].ratelimit.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiRgwUserUidSubuserKey() {
  return ['api', '/api/rgw/user/:uid/subuser', 'POST'] as const
}

export function usePostApiRgwUserUidSubuser<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.user)[':uid']['subuser']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['subuser']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwUserUidSubuserKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.rgw.user)[':uid']['subuser']['$post']> },
      ) => parseResponse(client.api.rgw.user[':uid'].subuser.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwUserUidSubuserSubuserKey() {
  return ['api', '/api/rgw/user/:uid/subuser/:subuser', 'DELETE'] as const
}

export function useDeleteApiRgwUserUidSubuserSubuser<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.rgw.user)[':uid']['subuser'][':subuser']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwUserUidSubuserSubuserKey()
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
            (typeof client.api.rgw.user)[':uid']['subuser'][':subuser']['$delete']
          >
        },
      ) =>
        parseResponse(client.api.rgw.user[':uid'].subuser[':subuser'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwZoneKey() {
  return ['api', '/api/rgw/zone'] as const
}

export function useGetApiRgwZone<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwZoneKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.zone.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwZone<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwZoneKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.zone.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiRgwZoneKey() {
  return ['api', '/api/rgw/zone', 'POST'] as const
}

export function usePostApiRgwZone<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.zone.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwZoneKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.rgw.zone.$post> }) =>
        parseResponse(client.api.rgw.zone.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiRgwZoneCreateSystemUserKey() {
  return ['api', '/api/rgw/zone/create_system_user', 'PUT'] as const
}

export function usePutApiRgwZoneCreateSystemUser<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.zone.create_system_user.$put>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.zone.create_system_user.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwZoneCreateSystemUserKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.rgw.zone.create_system_user.$put> },
      ) => parseResponse(client.api.rgw.zone.create_system_user.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwZoneGetAllZonesInfoKey() {
  return ['api', '/api/rgw/zone/get_all_zones_info'] as const
}

export function useGetApiRgwZoneGetAllZonesInfo<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRgwZoneGetAllZonesInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.zone.get_all_zones_info.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwZoneGetAllZonesInfo<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRgwZoneGetAllZonesInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.zone.get_all_zones_info.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.zone.get_all_zones_info.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwZoneGetPoolNamesKey() {
  return ['api', '/api/rgw/zone/get_pool_names'] as const
}

export function useGetApiRgwZoneGetPoolNames<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRgwZoneGetPoolNamesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.zone.get_pool_names.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwZoneGetPoolNames<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRgwZoneGetPoolNamesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_pool_names.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.zone.get_pool_names.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwZoneGetUserListKey(
  args: InferRequestType<typeof client.api.rgw.zone.get_user_list.$get>,
) {
  return ['api', '/api/rgw/zone/get_user_list', args] as const
}

export function useGetApiRgwZoneGetUserList<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.zone.get_user_list.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>>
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
        ? getGetApiRgwZoneGetUserListKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.zone.get_user_list.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwZoneGetUserList<TError = unknown>(
  args: InferRequestType<typeof client.api.rgw.zone.get_user_list.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>>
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
        ? getGetApiRgwZoneGetUserListKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zone.get_user_list.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.zone.get_user_list.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwZoneStorageClassKey() {
  return ['api', '/api/rgw/zone/storage-class', 'PUT'] as const
}

export function usePutApiRgwZoneStorageClass<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwZoneStorageClassKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$put']> },
      ) => parseResponse(client.api.rgw.zone['storage-class'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiRgwZoneStorageClassKey() {
  return ['api', '/api/rgw/zone/storage-class', 'POST'] as const
}

export function usePostApiRgwZoneStorageClass<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zone)['storage-class']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwZoneStorageClassKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.zone)['storage-class']['$post']> },
      ) => parseResponse(client.api.rgw.zone['storage-class'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwZoneZoneNameKey(
  args: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$get']>,
) {
  return ['api', '/api/rgw/zone/:zone_name', args] as const
}

export function useGetApiRgwZoneZoneName<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>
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
        ? getGetApiRgwZoneZoneNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.zone[':zone_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwZoneZoneName<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>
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
        ? getGetApiRgwZoneZoneNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.zone[':zone_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwZoneZoneNameKey() {
  return ['api', '/api/rgw/zone/:zone_name', 'PUT'] as const
}

export function usePutApiRgwZoneZoneName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwZoneZoneNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$put']> },
      ) => parseResponse(client.api.rgw.zone[':zone_name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwZoneZoneNameKey() {
  return ['api', '/api/rgw/zone/:zone_name', 'DELETE'] as const
}

export function useDeleteApiRgwZoneZoneName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zone)[':zone_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwZoneZoneNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.rgw.zone)[':zone_name']['$delete']> },
      ) => parseResponse(client.api.rgw.zone[':zone_name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwZonegroupKey() {
  return ['api', '/api/rgw/zonegroup'] as const
}

export function useGetApiRgwZonegroup<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwZonegroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.zonegroup.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwZonegroup<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRgwZonegroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.rgw.zonegroup.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiRgwZonegroupKey() {
  return ['api', '/api/rgw/zonegroup', 'POST'] as const
}

export function usePostApiRgwZonegroup<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.rgw.zonegroup.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.rgw.zonegroup.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwZonegroupKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.rgw.zonegroup.$post> }) =>
        parseResponse(client.api.rgw.zonegroup.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwZonegroupGetAllZonegroupsInfoKey() {
  return ['api', '/api/rgw/zonegroup/get_all_zonegroups_info'] as const
}

export function useGetApiRgwZonegroupGetAllZonegroupsInfo<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRgwZonegroupGetAllZonegroupsInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api.rgw.zonegroup.get_all_zonegroups_info.$get(undefined, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwZonegroupGetAllZonegroupsInfo<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiRgwZonegroupGetAllZonegroupsInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<typeof client.api.rgw.zonegroup.get_all_zonegroups_info.$get>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(
          client.api.rgw.zonegroup.get_all_zonegroups_info.$get(undefined, clientOptions),
        ),
      restSwrOptions,
    ),
  }
}

export function getGetApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdKey(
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

export function useGetApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId<TError = unknown>(
  args: InferRequestType<
    (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdKey(args)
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
                (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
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
          client.api.rgw.zonegroup.get_placement_target_by_placement_id[':placement_id'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId<
  TError = unknown,
>(
  args: InferRequestType<
    (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
  >,
  options?: {
    swr?: SWRConfiguration<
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
        ? getGetApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementIdKey(args)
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
                (typeof client.api.rgw.zonegroup.get_placement_target_by_placement_id)[':placement_id']['$get']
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
          client.api.rgw.zonegroup.get_placement_target_by_placement_id[':placement_id'].$get(
            args,
            clientOptions,
          ),
        ),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwZonegroupStorageClassKey() {
  return ['api', '/api/rgw/zonegroup/storage-class', 'PUT'] as const
}

export function usePutApiRgwZonegroupStorageClass<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwZonegroupStorageClassKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$put']> },
      ) => parseResponse(client.api.rgw.zonegroup['storage-class'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiRgwZonegroupStorageClassKey() {
  return ['api', '/api/rgw/zonegroup/storage-class', 'POST'] as const
}

export function usePostApiRgwZonegroupStorageClass<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRgwZonegroupStorageClassKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.rgw.zonegroup)['storage-class']['$post']> },
      ) => parseResponse(client.api.rgw.zonegroup['storage-class'].$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassKey() {
  return ['api', '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class', 'DELETE'] as const
}

export function useDeleteApiRgwZonegroupStorageClassPlacementIdStorageClass<
  TError = unknown,
>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<
      (typeof client.api.rgw.zonegroup)['storage-class'][':placement_id'][':storage_class']['$delete']
    >
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwZonegroupStorageClassPlacementIdStorageClassKey()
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
            (typeof client.api.rgw.zonegroup)['storage-class'][':placement_id'][':storage_class']['$delete']
          >
        },
      ) =>
        parseResponse(
          client.api.rgw.zonegroup['storage-class'][':placement_id'][':storage_class'].$delete(
            arg,
            clientOptions,
          ),
        ),
      restMutationOptions,
    ),
  }
}

export function getGetApiRgwZonegroupZonegroupNameKey(
  args: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>,
) {
  return ['api', '/api/rgw/zonegroup/:zonegroup_name', args] as const
}

export function useGetApiRgwZonegroupZonegroupName<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>>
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
        ? getGetApiRgwZonegroupZonegroupNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.zonegroup[':zonegroup_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRgwZonegroupZonegroupName<TError = unknown>(
  args: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>>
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
        ? getGetApiRgwZonegroupZonegroupNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.rgw.zonegroup[':zonegroup_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRgwZonegroupZonegroupNameKey() {
  return ['api', '/api/rgw/zonegroup/:zonegroup_name', 'PUT'] as const
}

export function usePutApiRgwZonegroupZonegroupName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRgwZonegroupZonegroupNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$put']> },
      ) => parseResponse(client.api.rgw.zonegroup[':zonegroup_name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRgwZonegroupZonegroupNameKey() {
  return ['api', '/api/rgw/zonegroup/:zonegroup_name', 'DELETE'] as const
}

export function useDeleteApiRgwZonegroupZonegroupName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRgwZonegroupZonegroupNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.rgw.zonegroup)[':zonegroup_name']['$delete']>
        },
      ) => parseResponse(client.api.rgw.zonegroup[':zonegroup_name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRoleKey() {
  return ['api', '/api/role'] as const
}

export function useGetApiRole<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRoleKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.role.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRole<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiRoleKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.role.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiRoleKey() {
  return ['api', '/api/role', 'POST'] as const
}

export function usePostApiRole<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.role.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.api.role.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRoleKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.role.$post> }) =>
        parseResponse(client.api.role.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiRoleNameKey(
  args: InferRequestType<(typeof client.api.role)[':name']['$get']>,
) {
  return ['api', '/api/role/:name', args] as const
}

export function useGetApiRoleName<TError = unknown>(
  args: InferRequestType<(typeof client.api.role)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>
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
    enabled !== false ? (customKey === undefined ? getGetApiRoleNameKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.role[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiRoleName<TError = unknown>(
  args: InferRequestType<(typeof client.api.role)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>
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
    enabled !== false ? (customKey === undefined ? getGetApiRoleNameKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.role[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiRoleNameKey() {
  return ['api', '/api/role/:name', 'PUT'] as const
}

export function usePutApiRoleName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$put']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.role)[':name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiRoleNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.role)[':name']['$put']> },
      ) => parseResponse(client.api.role[':name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiRoleNameKey() {
  return ['api', '/api/role/:name', 'DELETE'] as const
}

export function useDeleteApiRoleName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.role)[':name']['$delete']>>>
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.role)[':name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiRoleNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.role)[':name']['$delete']> },
      ) => parseResponse(client.api.role[':name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiRoleNameCloneKey() {
  return ['api', '/api/role/:name/clone', 'POST'] as const
}

export function usePostApiRoleNameClone<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.role)[':name']['clone']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.role)[':name']['clone']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiRoleNameCloneKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.role)[':name']['clone']['$post']> },
      ) => parseResponse(client.api.role[':name'].clone.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiServiceKey(args: InferRequestType<typeof client.api.service.$get>) {
  return ['api', '/api/service', args] as const
}

export function useGetApiService<TError = unknown>(
  args: InferRequestType<typeof client.api.service.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiServiceKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.service.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiService<TError = unknown>(
  args: InferRequestType<typeof client.api.service.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiServiceKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.service.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiServiceKey() {
  return ['api', '/api/service', 'POST'] as const
}

export function usePostApiService<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.service.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.api.service.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiServiceKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.service.$post> }) =>
        parseResponse(client.api.service.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiServiceCertificateKey(
  args: InferRequestType<typeof client.api.service.certificate.$get>,
) {
  return ['api', '/api/service/certificate', args] as const
}

export function useGetApiServiceCertificate<TError = unknown>(
  args: InferRequestType<typeof client.api.service.certificate.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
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
        ? getGetApiServiceCertificateKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.service.certificate.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServiceCertificate<TError = unknown>(
  args: InferRequestType<typeof client.api.service.certificate.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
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
        ? getGetApiServiceCertificateKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.service.certificate.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.service.certificate.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiServiceCertificateRootCaKey() {
  return ['api', '/api/service/certificate/root-ca'] as const
}

export function useGetApiServiceCertificateRootCa<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServiceCertificateRootCaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.service.certificate['root-ca'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServiceCertificateRootCa<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
        >
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServiceCertificateRootCaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service.certificate)['root-ca']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.service.certificate['root-ca'].$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiServiceCertificateServiceNameKey(
  args: InferRequestType<(typeof client.api.service.certificate)[':service_name']['$get']>,
) {
  return ['api', '/api/service/certificate/:service_name', args] as const
}

export function useGetApiServiceCertificateServiceName<TError = unknown>(
  args: InferRequestType<(typeof client.api.service.certificate)[':service_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service.certificate)[':service_name']['$get']>>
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
        ? getGetApiServiceCertificateServiceNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service.certificate)[':service_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.service.certificate[':service_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServiceCertificateServiceName<TError = unknown>(
  args: InferRequestType<(typeof client.api.service.certificate)[':service_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service.certificate)[':service_name']['$get']>>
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
        ? getGetApiServiceCertificateServiceNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service.certificate)[':service_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.service.certificate[':service_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiServiceKnownTypesKey() {
  return ['api', '/api/service/known_types'] as const
}

export function useGetApiServiceKnownTypes<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServiceKnownTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.service.known_types.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServiceKnownTypes<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
      >
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServiceKnownTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.service.known_types.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.service.known_types.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiServiceServiceNameKey(
  args: InferRequestType<(typeof client.api.service)[':service_name']['$get']>,
) {
  return ['api', '/api/service/:service_name', args] as const
}

export function useGetApiServiceServiceName<TError = unknown>(
  args: InferRequestType<(typeof client.api.service)[':service_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service)[':service_name']['$get']>>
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
        ? getGetApiServiceServiceNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service)[':service_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.service[':service_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServiceServiceName<TError = unknown>(
  args: InferRequestType<(typeof client.api.service)[':service_name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service)[':service_name']['$get']>>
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
        ? getGetApiServiceServiceNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service)[':service_name']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.service[':service_name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiServiceServiceNameKey() {
  return ['api', '/api/service/:service_name', 'PUT'] as const
}

export function usePutApiServiceServiceName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.service)[':service_name']['$put']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.service)[':service_name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiServiceServiceNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.service)[':service_name']['$put']> },
      ) => parseResponse(client.api.service[':service_name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiServiceServiceNameKey() {
  return ['api', '/api/service/:service_name', 'DELETE'] as const
}

export function useDeleteApiServiceServiceName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service)[':service_name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.service)[':service_name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiServiceServiceNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.service)[':service_name']['$delete']> },
      ) => parseResponse(client.api.service[':service_name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiServiceServiceNameDaemonsKey(
  args: InferRequestType<(typeof client.api.service)[':service_name']['daemons']['$get']>,
) {
  return ['api', '/api/service/:service_name/daemons', args] as const
}

export function useGetApiServiceServiceNameDaemons<TError = unknown>(
  args: InferRequestType<(typeof client.api.service)[':service_name']['daemons']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service)[':service_name']['daemons']['$get']>>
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
        ? getGetApiServiceServiceNameDaemonsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service)[':service_name']['daemons']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.service[':service_name'].daemons.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServiceServiceNameDaemons<TError = unknown>(
  args: InferRequestType<(typeof client.api.service)[':service_name']['daemons']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service)[':service_name']['daemons']['$get']>>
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
        ? getGetApiServiceServiceNameDaemonsKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.service)[':service_name']['daemons']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.service[':service_name'].daemons.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiSettingsKey(args: InferRequestType<typeof client.api.settings.$get>) {
  return ['api', '/api/settings', args] as const
}

export function useGetApiSettings<TError = unknown>(
  args: InferRequestType<typeof client.api.settings.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSettingsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.settings.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSettings<TError = unknown>(
  args: InferRequestType<typeof client.api.settings.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSettingsKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.settings.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiSettingsKey() {
  return ['api', '/api/settings', 'PUT'] as const
}

export function usePutApiSettings<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.settings.$put>>>>>,
    TError,
    Key,
    undefined
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiSettingsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async () => parseResponse(client.api.settings.$put(undefined, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiSettingsNameKey(
  args: InferRequestType<(typeof client.api.settings)[':name']['$get']>,
) {
  return ['api', '/api/settings/:name', args] as const
}

export function useGetApiSettingsName<TError = unknown>(
  args: InferRequestType<(typeof client.api.settings)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>>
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
        ? getGetApiSettingsNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.settings[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSettingsName<TError = unknown>(
  args: InferRequestType<(typeof client.api.settings)[':name']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>>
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
        ? getGetApiSettingsNameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.settings[':name'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiSettingsNameKey() {
  return ['api', '/api/settings/:name', 'PUT'] as const
}

export function usePutApiSettingsName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.settings)[':name']['$put']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.settings)[':name']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiSettingsNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.settings)[':name']['$put']> },
      ) => parseResponse(client.api.settings[':name'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiSettingsNameKey() {
  return ['api', '/api/settings/:name', 'DELETE'] as const
}

export function useDeleteApiSettingsName<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.settings)[':name']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.settings)[':name']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiSettingsNameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.settings)[':name']['$delete']> },
      ) => parseResponse(client.api.settings[':name'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiSmbClusterKey() {
  return ['api', '/api/smb/cluster'] as const
}

export function useGetApiSmbCluster<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSmbClusterKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.cluster.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSmbCluster<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSmbClusterKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.cluster.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiSmbClusterKey() {
  return ['api', '/api/smb/cluster', 'POST'] as const
}

export function usePostApiSmbCluster<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.cluster.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.smb.cluster.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSmbClusterKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.smb.cluster.$post> }) =>
        parseResponse(client.api.smb.cluster.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiSmbClusterClusterIdKey(
  args: InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>,
) {
  return ['api', '/api/smb/cluster/:cluster_id', args] as const
}

export function useGetApiSmbClusterClusterId<TError = unknown>(
  args: InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>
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
        ? getGetApiSmbClusterClusterIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.cluster[':cluster_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSmbClusterClusterId<TError = unknown>(
  args: InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>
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
        ? getGetApiSmbClusterClusterIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.cluster[':cluster_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiSmbClusterClusterIdKey() {
  return ['api', '/api/smb/cluster/:cluster_id', 'DELETE'] as const
}

export function useDeleteApiSmbClusterClusterId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.cluster)[':cluster_id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiSmbClusterClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: { arg: InferRequestType<(typeof client.api.smb.cluster)[':cluster_id']['$delete']> },
      ) => parseResponse(client.api.smb.cluster[':cluster_id'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiSmbJoinauthKey() {
  return ['api', '/api/smb/joinauth'] as const
}

export function useGetApiSmbJoinauth<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSmbJoinauthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.joinauth.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSmbJoinauth<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSmbJoinauthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.joinauth.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiSmbJoinauthKey() {
  return ['api', '/api/smb/joinauth', 'POST'] as const
}

export function usePostApiSmbJoinauth<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.joinauth.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.smb.joinauth.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSmbJoinauthKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.smb.joinauth.$post> }) =>
        parseResponse(client.api.smb.joinauth.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiSmbJoinauthAuthIdKey(
  args: InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>,
) {
  return ['api', '/api/smb/joinauth/:auth_id', args] as const
}

export function useGetApiSmbJoinauthAuthId<TError = unknown>(
  args: InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>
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
        ? getGetApiSmbJoinauthAuthIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.joinauth[':auth_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSmbJoinauthAuthId<TError = unknown>(
  args: InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>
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
        ? getGetApiSmbJoinauthAuthIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.joinauth[':auth_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiSmbJoinauthAuthIdKey() {
  return ['api', '/api/smb/joinauth/:auth_id', 'DELETE'] as const
}

export function useDeleteApiSmbJoinauthAuthId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.joinauth)[':auth_id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiSmbJoinauthAuthIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.smb.joinauth)[':auth_id']['$delete']> },
      ) => parseResponse(client.api.smb.joinauth[':auth_id'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiSmbShareKey(args: InferRequestType<typeof client.api.smb.share.$get>) {
  return ['api', '/api/smb/share', args] as const
}

export function useGetApiSmbShare<TError = unknown>(
  args: InferRequestType<typeof client.api.smb.share.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSmbShareKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.share.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSmbShare<TError = unknown>(
  args: InferRequestType<typeof client.api.smb.share.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
      >,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSmbShareKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.share.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiSmbShareKey() {
  return ['api', '/api/smb/share', 'POST'] as const
}

export function usePostApiSmbShare<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.smb.share.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSmbShareKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.smb.share.$post> }) =>
        parseResponse(client.api.smb.share.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPutApiSmbShareQosKey() {
  return ['api', '/api/smb/share/qos', 'PUT'] as const
}

export function usePutApiSmbShareQos<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.share.qos.$put>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.smb.share.qos.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiSmbShareQosKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.smb.share.qos.$put> }) =>
        parseResponse(client.api.smb.share.qos.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiSmbShareClusterIdShareIdKey(
  args: InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>,
) {
  return ['api', '/api/smb/share/:cluster_id/:share_id', args] as const
}

export function useGetApiSmbShareClusterIdShareId<TError = unknown>(
  args: InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>>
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
        ? getGetApiSmbShareClusterIdShareIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.smb.share[':cluster_id'][':share_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSmbShareClusterIdShareId<TError = unknown>(
  args: InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>>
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
        ? getGetApiSmbShareClusterIdShareIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.smb.share[':cluster_id'][':share_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiSmbShareClusterIdShareIdKey() {
  return ['api', '/api/smb/share/:cluster_id/:share_id', 'DELETE'] as const
}

export function useDeleteApiSmbShareClusterIdShareId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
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
    Key,
    InferRequestType<(typeof client.api.smb.share)[':cluster_id'][':share_id']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiSmbShareClusterIdShareIdKey()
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
            (typeof client.api.smb.share)[':cluster_id'][':share_id']['$delete']
          >
        },
      ) =>
        parseResponse(client.api.smb.share[':cluster_id'][':share_id'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiSmbUsersgroupsKey() {
  return ['api', '/api/smb/usersgroups'] as const
}

export function useGetApiSmbUsersgroups<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSmbUsersgroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.usersgroups.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSmbUsersgroups<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>>
    >,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSmbUsersgroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.smb.usersgroups.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiSmbUsersgroupsKey() {
  return ['api', '/api/smb/usersgroups', 'POST'] as const
}

export function usePostApiSmbUsersgroups<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.smb.usersgroups.$post>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.smb.usersgroups.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSmbUsersgroupsKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.smb.usersgroups.$post> }) =>
        parseResponse(client.api.smb.usersgroups.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiSmbUsersgroupsUsersGroupsIdKey(
  args: InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>,
) {
  return ['api', '/api/smb/usersgroups/:users_groups_id', args] as const
}

export function useGetApiSmbUsersgroupsUsersGroupsId<TError = unknown>(
  args: InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>>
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
        ? getGetApiSmbUsersgroupsUsersGroupsIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.smb.usersgroups[':users_groups_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSmbUsersgroupsUsersGroupsId<TError = unknown>(
  args: InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>>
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
        ? getGetApiSmbUsersgroupsUsersGroupsIdKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$get']>>
          >
        >
      >,
      TError
    >(
      swrKey,
      async () =>
        parseResponse(client.api.smb.usersgroups[':users_groups_id'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getDeleteApiSmbUsersgroupsUsersGroupsIdKey() {
  return ['api', '/api/smb/usersgroups/:users_groups_id', 'DELETE'] as const
}

export function useDeleteApiSmbUsersgroupsUsersGroupsId<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiSmbUsersgroupsUsersGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.smb.usersgroups)[':users_groups_id']['$delete']>
        },
      ) =>
        parseResponse(client.api.smb.usersgroups[':users_groups_id'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiSummaryKey() {
  return ['api', '/api/summary'] as const
}

export function useGetApiSummary<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.summary.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSummary<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.summary.$get>>>>
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.summary.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiTaskKey(args: InferRequestType<typeof client.api.task.$get>) {
  return ['api', '/api/task', args] as const
}

export function useGetApiTask<TError = unknown>(
  args: InferRequestType<typeof client.api.task.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiTaskKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.api.task.$get(args, clientOptions)), restSwrOptions),
  }
}

export function useImmutableGetApiTask<TError = unknown>(
  args: InferRequestType<typeof client.api.task.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>>,
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: ClientRequestOptions
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiTaskKey(args) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.task.$get>>>>>,
      TError
    >(swrKey, async () => parseResponse(client.api.task.$get(args, clientOptions)), restSwrOptions),
  }
}

export function getPutApiTelemetryKey() {
  return ['api', '/api/telemetry', 'PUT'] as const
}

export function usePutApiTelemetry<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.$put>>>>
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.telemetry.$put>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiTelemetryKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.telemetry.$put> }) =>
        parseResponse(client.api.telemetry.$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiTelemetryReportKey(
  args: InferRequestType<typeof client.api.telemetry.report.$get>,
) {
  return ['api', '/api/telemetry/report', args] as const
}

export function useGetApiTelemetryReport<TError = unknown>(
  args: InferRequestType<typeof client.api.telemetry.report.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>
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
        ? getGetApiTelemetryReportKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.telemetry.report.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTelemetryReport<TError = unknown>(
  args: InferRequestType<typeof client.api.telemetry.report.$get>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>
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
        ? getGetApiTelemetryReportKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<typeof client.api.telemetry.report.$get>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.telemetry.report.$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getGetApiUserKey() {
  return ['api', '/api/user'] as const
}

export function useGetApiUser<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.user.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUser<TError = unknown>(options?: {
  swr?: SWRConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>>,
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: ClientRequestOptions
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$get>>>>>,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.user.$get(undefined, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPostApiUserKey() {
  return ['api', '/api/user', 'POST'] as const
}

export function usePostApiUser<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.api.user.$post>>>>>,
    TError,
    Key,
    InferRequestType<typeof client.api.user.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (_: Key, { arg }: { arg: InferRequestType<typeof client.api.user.$post> }) =>
        parseResponse(client.api.user.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiUserValidatePasswordKey() {
  return ['api', '/api/user/validate_password', 'POST'] as const
}

export function usePostApiUserValidatePassword<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.api.user.validate_password.$post>>>
      >
    >,
    TError,
    Key,
    InferRequestType<typeof client.api.user.validate_password.$post>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserValidatePasswordKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<typeof client.api.user.validate_password.$post> },
      ) => parseResponse(client.api.user.validate_password.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getGetApiUserUsernameKey(
  args: InferRequestType<(typeof client.api.user)[':username']['$get']>,
) {
  return ['api', '/api/user/:username', args] as const
}

export function useGetApiUserUsername<TError = unknown>(
  args: InferRequestType<(typeof client.api.user)[':username']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>>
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
        ? getGetApiUserUsernameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.user[':username'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiUserUsername<TError = unknown>(
  args: InferRequestType<(typeof client.api.user)[':username']['$get']>,
  options?: {
    swr?: SWRConfiguration<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>>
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
        ? getGetApiUserUsernameKey(args)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Awaited<
        ReturnType<
          typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$get']>>>
        >
      >,
      TError
    >(
      swrKey,
      async () => parseResponse(client.api.user[':username'].$get(args, clientOptions)),
      restSwrOptions,
    ),
  }
}

export function getPutApiUserUsernameKey() {
  return ['api', '/api/user/:username', 'PUT'] as const
}

export function usePutApiUserUsername<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.api.user)[':username']['$put']>>>
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.user)[':username']['$put']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiUserUsernameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.user)[':username']['$put']> },
      ) => parseResponse(client.api.user[':username'].$put(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getDeleteApiUserUsernameKey() {
  return ['api', '/api/user/:username', 'DELETE'] as const
}

export function useDeleteApiUserUsername<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.api.user)[':username']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    Key,
    InferRequestType<(typeof client.api.user)[':username']['$delete']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiUserUsernameKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        { arg }: { arg: InferRequestType<(typeof client.api.user)[':username']['$delete']> },
      ) => parseResponse(client.api.user[':username'].$delete(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}

export function getPostApiUserUsernameChangePasswordKey() {
  return ['api', '/api/user/:username/change_password', 'POST'] as const
}

export function usePostApiUserUsernameChangePassword<TError = unknown>(options?: {
  mutation?: SWRMutationConfiguration<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.api.user)[':username']['change_password']['$post']>>
        >
      >
    >,
    TError,
    Key,
    InferRequestType<(typeof client.api.user)[':username']['change_password']['$post']>
  > & { swrKey?: Key; throwOnError?: boolean }
  options?: ClientRequestOptions
}) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUserUsernameChangePasswordKey()
  return {
    swrKey,
    ...useSWRMutation(
      swrKey,
      async (
        _: Key,
        {
          arg,
        }: {
          arg: InferRequestType<(typeof client.api.user)[':username']['change_password']['$post']>
        },
      ) => parseResponse(client.api.user[':username'].change_password.$post(arg, clientOptions)),
      restMutationOptions,
    ),
  }
}
