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

export function getAdminKey() {
  return ['admin'] as const
}

export function getAdminsKey() {
  return ['admins'] as const
}

export function getApikeysKey() {
  return ['apikeys'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getDefenderKey() {
  return ['defender'] as const
}

export function getDumpdataKey() {
  return ['dumpdata'] as const
}

export function getEventactionsKey() {
  return ['eventactions'] as const
}

export function getEventrulesKey() {
  return ['eventrules'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFoldersKey() {
  return ['folders'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getHealthzKey() {
  return ['healthz'] as const
}

export function getIplistsKey() {
  return ['iplists'] as const
}

export function getLoaddataKey() {
  return ['loaddata'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getQuotasKey() {
  return ['quotas'] as const
}

export function getRetentionKey() {
  return ['retention'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getSharesKey() {
  return ['shares'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getTokenKey() {
  return ['token'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getHealthzQueryKey() {
  return ['healthz', '/healthz'] as const
}

export function getHealthzQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthz.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthz.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getHealthzQueryKey>
  >({
    queryKey: getHealthzQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.healthz.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createHealthz<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthz.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthz.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getHealthzQueryKey>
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
    return { ...getHealthzQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSharesIdQueryKey(args: InferRequestType<(typeof client.shares)[':id']['$get']>) {
  return ['shares', '/shares/:id', args] as const
}

export function getSharesIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<(typeof client.shares)[':id']['$get']>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getSharesIdQueryKey>
  >({
    queryKey: getSharesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.shares[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createSharesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.shares)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getSharesIdQueryKey>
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
    return { ...getSharesIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostSharesIdMutationKey() {
  return ['shares', '/shares/:id', 'POST'] as const
}

export function getPostSharesIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$post']>>>>
    >,
    TError,
    InferRequestType<(typeof client.shares)[':id']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostSharesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.shares)[':id']['$post']>) {
      return parseResponse(client.shares[':id'].$post(args, options))
    },
  })
}

export function createPostSharesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$post']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.shares)[':id']['$post']>,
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
    const mutationDefaults = getPostSharesIdMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSharesIdFilesQueryKey(
  args: InferRequestType<(typeof client.shares)[':id']['files']['$get']>,
) {
  return ['shares', '/shares/:id/files', args] as const
}

export function getSharesIdFilesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['files']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.shares)[':id']['files']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['files']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSharesIdFilesQueryKey>
  >({
    queryKey: getSharesIdFilesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.shares[':id'].files.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createSharesIdFiles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['files']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.shares)[':id']['files']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.shares)[':id']['files']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getSharesIdFilesQueryKey>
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
    return { ...getSharesIdFilesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getSharesIdDirsQueryKey(
  args: InferRequestType<(typeof client.shares)[':id']['dirs']['$get']>,
) {
  return ['shares', '/shares/:id/dirs', args] as const
}

export function getSharesIdDirsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['dirs']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.shares)[':id']['dirs']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['dirs']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSharesIdDirsQueryKey>
  >({
    queryKey: getSharesIdDirsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.shares[':id'].dirs.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createSharesIdDirs<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['dirs']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.shares)[':id']['dirs']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.shares)[':id']['dirs']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getSharesIdDirsQueryKey>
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
    return { ...getSharesIdDirsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostSharesIdFileNameMutationKey() {
  return ['shares', '/shares/:id/:fileName', 'POST'] as const
}

export function getPostSharesIdFileNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.shares)[':id'][':fileName']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.shares)[':id'][':fileName']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostSharesIdFileNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.shares)[':id'][':fileName']['$post']>) {
      return parseResponse(client.shares[':id'][':fileName'].$post(args, options))
    },
  })
}

export function createPostSharesIdFileName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.shares)[':id'][':fileName']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.shares)[':id'][':fileName']['$post']>,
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
    const mutationDefaults = getPostSharesIdFileNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTokenQueryKey(args: InferRequestType<typeof client.token.$get>) {
  const { header: _, ...keyArgs } = args
  return ['token', '/token', keyArgs] as const
}

export function getTokenQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.token.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.token.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.token.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getTokenQueryKey>
  >({
    queryKey: getTokenQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.token.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createToken<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.token.$get>>>>>,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.token.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.token.$get>>>>>,
          TError,
          TData,
          ReturnType<typeof getTokenQueryKey>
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
    return { ...getTokenQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getLogoutQueryKey() {
  return ['logout', '/logout'] as const
}

export function getLogoutQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.logout.$get>>>>>,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.logout.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getLogoutQueryKey>
  >({
    queryKey: getLogoutQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.logout.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createLogout<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.logout.$get>>>>>,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.logout.$get>>>>>,
          TError,
          TData,
          ReturnType<typeof getLogoutQueryKey>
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
    return { ...getLogoutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserTokenQueryKey(args: InferRequestType<typeof client.user.token.$get>) {
  const { header: _, ...keyArgs } = args
  return ['user', '/user/token', keyArgs] as const
}

export function getUserTokenQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.token.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.user.token.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.token.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserTokenQueryKey>
  >({
    queryKey: getUserTokenQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.user.token.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createUserToken<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.token.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.user.token.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.token.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getUserTokenQueryKey>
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
    return { ...getUserTokenQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getUserLogoutQueryKey() {
  return ['user', '/user/logout'] as const
}

export function getUserLogoutQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.logout.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.logout.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserLogoutQueryKey>
  >({
    queryKey: getUserLogoutQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.user.logout.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createUserLogout<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.logout.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.logout.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getUserLogoutQueryKey>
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
    return { ...getUserLogoutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.version.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.version.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.version.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createVersion<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.version.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.version.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getVersionQueryKey>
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
    return { ...getVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminChangepwdMutationKey() {
  return ['admin', '/admin/changepwd', 'PUT'] as const
}

export function getPutAdminChangepwdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.changepwd.$put>>>>
    >,
    TError,
    InferRequestType<typeof client.admin.changepwd.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutAdminChangepwdMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.admin.changepwd.$put>) {
      return parseResponse(client.admin.changepwd.$put(args, options))
    },
  })
}

export function createPutAdminChangepwd<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.changepwd.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.admin.changepwd.$put>,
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
    const mutationDefaults = getPutAdminChangepwdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminProfileQueryKey() {
  return ['admin', '/admin/profile'] as const
}

export function getAdminProfileQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getAdminProfileQueryKey>
  >({
    queryKey: getAdminProfileQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.admin.profile.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createAdminProfile<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getAdminProfileQueryKey>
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
    return { ...getAdminProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminProfileMutationKey() {
  return ['admin', '/admin/profile', 'PUT'] as const
}

export function getPutAdminProfileMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$put>>>>
    >,
    TError,
    InferRequestType<typeof client.admin.profile.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutAdminProfileMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.admin.profile.$put>) {
      return parseResponse(client.admin.profile.$put(args, options))
    },
  })
}

export function createPutAdminProfile<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.admin.profile.$put>,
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
    const mutationDefaults = getPutAdminProfileMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdmin2faRecoverycodesQueryKey() {
  return ['admin', '/admin/2fa/recoverycodes'] as const
}

export function getAdmin2faRecoverycodesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAdmin2faRecoverycodesQueryKey>
  >({
    queryKey: getAdmin2faRecoverycodesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.admin['2fa'].recoverycodes.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createAdmin2faRecoverycodes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['$get']>>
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
                Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getAdmin2faRecoverycodesQueryKey>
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
    return { ...getAdmin2faRecoverycodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdmin2faRecoverycodesMutationKey() {
  return ['admin', '/admin/2fa/recoverycodes', 'POST'] as const
}

export function getPostAdmin2faRecoverycodesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['$post']>>
        >
      >
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPostAdmin2faRecoverycodesMutationKey(),
    async mutationFn() {
      return parseResponse(client.admin['2fa'].recoverycodes.$post(undefined, options))
    },
  })
}

export function createPostAdmin2faRecoverycodes<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['$post']>>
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
    const mutationDefaults = getPostAdmin2faRecoverycodesMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminTotpConfigsQueryKey() {
  return ['admin', '/admin/totp/configs'] as const
}

export function getAdminTotpConfigsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.configs.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.configs.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getAdminTotpConfigsQueryKey>
  >({
    queryKey: getAdminTotpConfigsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.admin.totp.configs.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createAdminTotpConfigs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.configs.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.configs.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getAdminTotpConfigsQueryKey>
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
    return { ...getAdminTotpConfigsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminTotpGenerateMutationKey() {
  return ['admin', '/admin/totp/generate', 'POST'] as const
}

export function getPostAdminTotpGenerateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.generate.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.admin.totp.generate.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAdminTotpGenerateMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.admin.totp.generate.$post>) {
      return parseResponse(client.admin.totp.generate.$post(args, options))
    },
  })
}

export function createPostAdminTotpGenerate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.generate.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.admin.totp.generate.$post>,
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
    const mutationDefaults = getPostAdminTotpGenerateMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminTotpValidateMutationKey() {
  return ['admin', '/admin/totp/validate', 'POST'] as const
}

export function getPostAdminTotpValidateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.validate.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.admin.totp.validate.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAdminTotpValidateMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.admin.totp.validate.$post>) {
      return parseResponse(client.admin.totp.validate.$post(args, options))
    },
  })
}

export function createPostAdminTotpValidate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.validate.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.admin.totp.validate.$post>,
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
    const mutationDefaults = getPostAdminTotpValidateMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminTotpSaveMutationKey() {
  return ['admin', '/admin/totp/save', 'POST'] as const
}

export function getPostAdminTotpSaveMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.save.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.admin.totp.save.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAdminTotpSaveMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.admin.totp.save.$post>) {
      return parseResponse(client.admin.totp.save.$post(args, options))
    },
  })
}

export function createPostAdminTotpSave<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.save.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.admin.totp.save.$post>,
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
    const mutationDefaults = getPostAdminTotpSaveMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConnectionsQueryKey() {
  return ['connections', '/connections'] as const
}

export function getConnectionsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.connections.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.connections.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getConnectionsQueryKey>
  >({
    queryKey: getConnectionsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.connections.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createConnections<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.connections.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.connections.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getConnectionsQueryKey>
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
    return { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteConnectionsConnectionIDMutationKey() {
  return ['connections', '/connections/:connectionID', 'DELETE'] as const
}

export function getDeleteConnectionsConnectionIDMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.connections)[':connectionID']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.connections)[':connectionID']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsConnectionIDMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.connections)[':connectionID']['$delete']>,
    ) {
      return parseResponse(client.connections[':connectionID'].$delete(args, options))
    },
  })
}

export function createDeleteConnectionsConnectionID<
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
                Awaited<ReturnType<(typeof client.connections)[':connectionID']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.connections)[':connectionID']['$delete']>,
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
    const mutationDefaults = getDeleteConnectionsConnectionIDMutationOptions<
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

export function getIplistsTypeQueryKey(
  args: InferRequestType<(typeof client.iplists)[':type']['$get']>,
) {
  return ['iplists', '/iplists/:type', args] as const
}

export function getIplistsTypeQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.iplists)[':type']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getIplistsTypeQueryKey>
  >({
    queryKey: getIplistsTypeQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.iplists[':type'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createIplistsType<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.iplists)[':type']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getIplistsTypeQueryKey>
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
    return { ...getIplistsTypeQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostIplistsTypeMutationKey() {
  return ['iplists', '/iplists/:type', 'POST'] as const
}

export function getPostIplistsTypeMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.iplists)[':type']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostIplistsTypeMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.iplists)[':type']['$post']>) {
      return parseResponse(client.iplists[':type'].$post(args, options))
    },
  })
}

export function createPostIplistsType<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$post']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.iplists)[':type']['$post']>,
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
    const mutationDefaults = getPostIplistsTypeMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIplistsTypeIpornetQueryKey(
  args: InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$get']>,
) {
  return ['iplists', '/iplists/:type/:ipornet', args] as const
}

export function getIplistsTypeIpornetQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getIplistsTypeIpornetQueryKey>
  >({
    queryKey: getIplistsTypeIpornetQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.iplists[':type'][':ipornet'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createIplistsTypeIpornet<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getIplistsTypeIpornetQueryKey>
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
    return { ...getIplistsTypeIpornetQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPutIplistsTypeIpornetMutationKey() {
  return ['iplists', '/iplists/:type/:ipornet', 'PUT'] as const
}

export function getPutIplistsTypeIpornetMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutIplistsTypeIpornetMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$put']>) {
      return parseResponse(client.iplists[':type'][':ipornet'].$put(args, options))
    },
  })
}

export function createPutIplistsTypeIpornet<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$put']>,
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
    const mutationDefaults = getPutIplistsTypeIpornetMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteIplistsTypeIpornetMutationKey() {
  return ['iplists', '/iplists/:type/:ipornet', 'DELETE'] as const
}

export function getDeleteIplistsTypeIpornetMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$delete']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteIplistsTypeIpornetMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$delete']>,
    ) {
      return parseResponse(client.iplists[':type'][':ipornet'].$delete(args, options))
    },
  })
}

export function createDeleteIplistsTypeIpornet<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$delete']>,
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
    const mutationDefaults = getDeleteIplistsTypeIpornetMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDefenderHostsQueryKey() {
  return ['defender', '/defender/hosts'] as const
}

export function getDefenderHostsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.defender.hosts.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.defender.hosts.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getDefenderHostsQueryKey>
  >({
    queryKey: getDefenderHostsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.defender.hosts.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createDefenderHosts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.defender.hosts.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.defender.hosts.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getDefenderHostsQueryKey>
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
    return { ...getDefenderHostsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDefenderHostsIdQueryKey(
  args: InferRequestType<(typeof client.defender.hosts)[':id']['$get']>,
) {
  return ['defender', '/defender/hosts/:id', args] as const
}

export function getDefenderHostsIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.defender.hosts)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.defender.hosts)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.defender.hosts)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getDefenderHostsIdQueryKey>
  >({
    queryKey: getDefenderHostsIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.defender.hosts[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createDefenderHostsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.defender.hosts)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.defender.hosts)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.defender.hosts)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getDefenderHostsIdQueryKey>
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
    return { ...getDefenderHostsIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteDefenderHostsIdMutationKey() {
  return ['defender', '/defender/hosts/:id', 'DELETE'] as const
}

export function getDeleteDefenderHostsIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.defender.hosts)[':id']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.defender.hosts)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteDefenderHostsIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.defender.hosts)[':id']['$delete']>) {
      return parseResponse(client.defender.hosts[':id'].$delete(args, options))
    },
  })
}

export function createDeleteDefenderHostsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.defender.hosts)[':id']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.defender.hosts)[':id']['$delete']>,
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
    const mutationDefaults = getDeleteDefenderHostsIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRetentionUsersChecksQueryKey() {
  return ['retention', '/retention/users/checks'] as const
}

export function getRetentionUsersChecksQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.retention.users.checks.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.retention.users.checks.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRetentionUsersChecksQueryKey>
  >({
    queryKey: getRetentionUsersChecksQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.retention.users.checks.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createRetentionUsersChecks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.retention.users.checks.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.retention.users.checks.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getRetentionUsersChecksQueryKey>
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
    return { ...getRetentionUsersChecksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getQuotasUsersScansQueryKey() {
  return ['quotas', '/quotas/users/scans'] as const
}

export function getQuotasUsersScansQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.quotas.users.scans.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.quotas.users.scans.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getQuotasUsersScansQueryKey>
  >({
    queryKey: getQuotasUsersScansQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.quotas.users.scans.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createQuotasUsersScans<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.quotas.users.scans.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.quotas.users.scans.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getQuotasUsersScansQueryKey>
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
    return { ...getQuotasUsersScansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostQuotasUsersUsernameScanMutationKey() {
  return ['quotas', '/quotas/users/:username/scan', 'POST'] as const
}

export function getPostQuotasUsersUsernameScanMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.quotas.users)[':username']['scan']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.quotas.users)[':username']['scan']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostQuotasUsersUsernameScanMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.quotas.users)[':username']['scan']['$post']>,
    ) {
      return parseResponse(client.quotas.users[':username'].scan.$post(args, options))
    },
  })
}

export function createPostQuotasUsersUsernameScan<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.quotas.users)[':username']['scan']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.quotas.users)[':username']['scan']['$post']>,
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
    const mutationDefaults = getPostQuotasUsersUsernameScanMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutQuotasUsersUsernameUsageMutationKey() {
  return ['quotas', '/quotas/users/:username/usage', 'PUT'] as const
}

export function getPutQuotasUsersUsernameUsageMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.quotas.users)[':username']['usage']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.quotas.users)[':username']['usage']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutQuotasUsersUsernameUsageMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.quotas.users)[':username']['usage']['$put']>,
    ) {
      return parseResponse(client.quotas.users[':username'].usage.$put(args, options))
    },
  })
}

export function createPutQuotasUsersUsernameUsage<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.quotas.users)[':username']['usage']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.quotas.users)[':username']['usage']['$put']>,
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
    const mutationDefaults = getPutQuotasUsersUsernameUsageMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutQuotasUsersUsernameTransferUsageMutationKey() {
  return ['quotas', '/quotas/users/:username/transfer-usage', 'PUT'] as const
}

export function getPutQuotasUsersUsernameTransferUsageMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.quotas.users)[':username']['transfer-usage']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.quotas.users)[':username']['transfer-usage']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutQuotasUsersUsernameTransferUsageMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.quotas.users)[':username']['transfer-usage']['$put']>,
    ) {
      return parseResponse(client.quotas.users[':username']['transfer-usage'].$put(args, options))
    },
  })
}

export function createPutQuotasUsersUsernameTransferUsage<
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
                  ReturnType<(typeof client.quotas.users)[':username']['transfer-usage']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.quotas.users)[':username']['transfer-usage']['$put']>,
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
    const mutationDefaults = getPutQuotasUsersUsernameTransferUsageMutationOptions<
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

export function getQuotasFoldersScansQueryKey() {
  return ['quotas', '/quotas/folders/scans'] as const
}

export function getQuotasFoldersScansQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.quotas.folders.scans.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.quotas.folders.scans.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getQuotasFoldersScansQueryKey>
  >({
    queryKey: getQuotasFoldersScansQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.quotas.folders.scans.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createQuotasFoldersScans<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.quotas.folders.scans.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.quotas.folders.scans.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getQuotasFoldersScansQueryKey>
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
    return { ...getQuotasFoldersScansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostQuotasFoldersNameScanMutationKey() {
  return ['quotas', '/quotas/folders/:name/scan', 'POST'] as const
}

export function getPostQuotasFoldersNameScanMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.quotas.folders)[':name']['scan']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.quotas.folders)[':name']['scan']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostQuotasFoldersNameScanMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.quotas.folders)[':name']['scan']['$post']>,
    ) {
      return parseResponse(client.quotas.folders[':name'].scan.$post(args, options))
    },
  })
}

export function createPostQuotasFoldersNameScan<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.quotas.folders)[':name']['scan']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.quotas.folders)[':name']['scan']['$post']>,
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
    const mutationDefaults = getPostQuotasFoldersNameScanMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutQuotasFoldersNameUsageMutationKey() {
  return ['quotas', '/quotas/folders/:name/usage', 'PUT'] as const
}

export function getPutQuotasFoldersNameUsageMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.quotas.folders)[':name']['usage']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.quotas.folders)[':name']['usage']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutQuotasFoldersNameUsageMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.quotas.folders)[':name']['usage']['$put']>,
    ) {
      return parseResponse(client.quotas.folders[':name'].usage.$put(args, options))
    },
  })
}

export function createPutQuotasFoldersNameUsage<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.quotas.folders)[':name']['usage']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.quotas.folders)[':name']['usage']['$put']>,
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
    const mutationDefaults = getPutQuotasFoldersNameUsageMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersQueryKey(args: InferRequestType<typeof client.folders.$get>) {
  return ['folders', '/folders', args] as const
}

export function getFoldersQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.folders.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getFoldersQueryKey>
  >({
    queryKey: getFoldersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.folders.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createFolders<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.folders.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getFoldersQueryKey>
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
    return { ...getFoldersQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostFoldersMutationKey() {
  return ['folders', '/folders', 'POST'] as const
}

export function getPostFoldersMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$post>>>>>,
    TError,
    InferRequestType<typeof client.folders.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostFoldersMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.folders.$post>) {
      return parseResponse(client.folders.$post(args, options))
    },
  })
}

export function createPostFolders<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.folders.$post>,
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
    const mutationDefaults = getPostFoldersMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersNameQueryKey(
  args: InferRequestType<(typeof client.folders)[':name']['$get']>,
) {
  return ['folders', '/folders/:name', args] as const
}

export function getFoldersNameQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.folders)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getFoldersNameQueryKey>
  >({
    queryKey: getFoldersNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.folders[':name'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createFoldersName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.folders)[':name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getFoldersNameQueryKey>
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
    return { ...getFoldersNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPutFoldersNameMutationKey() {
  return ['folders', '/folders/:name', 'PUT'] as const
}

export function getPutFoldersNameMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.folders)[':name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutFoldersNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.folders)[':name']['$put']>) {
      return parseResponse(client.folders[':name'].$put(args, options))
    },
  })
}

export function createPutFoldersName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.folders)[':name']['$put']>,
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
    const mutationDefaults = getPutFoldersNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFoldersNameMutationKey() {
  return ['folders', '/folders/:name', 'DELETE'] as const
}

export function getDeleteFoldersNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.folders)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.folders)[':name']['$delete']>) {
      return parseResponse(client.folders[':name'].$delete(args, options))
    },
  })
}

export function createDeleteFoldersName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$delete']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.folders)[':name']['$delete']>,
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
    const mutationDefaults = getDeleteFoldersNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsQueryKey(args: InferRequestType<typeof client.groups.$get>) {
  return ['groups', '/groups', args] as const
}

export function getGroupsQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.groups.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.groups.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createGroups<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$get>>>>>,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.groups.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$get>>>>>,
          TError,
          TData,
          ReturnType<typeof getGroupsQueryKey>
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
    return { ...getGroupsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$post>>>>>,
    TError,
    InferRequestType<typeof client.groups.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.groups.$post>) {
      return parseResponse(client.groups.$post(args, options))
    },
  })
}

export function createPostGroups<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.groups.$post>,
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
    const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsNameQueryKey(
  args: InferRequestType<(typeof client.groups)[':name']['$get']>,
) {
  return ['groups', '/groups/:name', args] as const
}

export function getGroupsNameQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<(typeof client.groups)[':name']['$get']>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getGroupsNameQueryKey>
  >({
    queryKey: getGroupsNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.groups[':name'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createGroupsName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.groups)[':name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getGroupsNameQueryKey>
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
    return { ...getGroupsNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPutGroupsNameMutationKey() {
  return ['groups', '/groups/:name', 'PUT'] as const
}

export function getPutGroupsNameMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$put']>>>>
    >,
    TError,
    InferRequestType<(typeof client.groups)[':name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutGroupsNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.groups)[':name']['$put']>) {
      return parseResponse(client.groups[':name'].$put(args, options))
    },
  })
}

export function createPutGroupsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.groups)[':name']['$put']>,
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
    const mutationDefaults = getPutGroupsNameMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGroupsNameMutationKey() {
  return ['groups', '/groups/:name', 'DELETE'] as const
}

export function getDeleteGroupsNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.groups)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.groups)[':name']['$delete']>) {
      return parseResponse(client.groups[':name'].$delete(args, options))
    },
  })
}

export function createDeleteGroupsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$delete']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.groups)[':name']['$delete']>,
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
    const mutationDefaults = getDeleteGroupsNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRolesQueryKey(args: InferRequestType<typeof client.roles.$get>) {
  return ['roles', '/roles', args] as const
}

export function getRolesQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.roles.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getRolesQueryKey>
  >({
    queryKey: getRolesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.roles.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createRoles<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$get>>>>>,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.roles.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$get>>>>>,
          TError,
          TData,
          ReturnType<typeof getRolesQueryKey>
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
    return { ...getRolesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRolesMutationKey() {
  return ['roles', '/roles', 'POST'] as const
}

export function getPostRolesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$post>>>>>,
    TError,
    InferRequestType<typeof client.roles.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostRolesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.roles.$post>) {
      return parseResponse(client.roles.$post(args, options))
    },
  })
}

export function createPostRoles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$post>>>>>,
          TError,
          InferRequestType<typeof client.roles.$post>,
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
    const mutationDefaults = getPostRolesMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRolesNameQueryKey(
  args: InferRequestType<(typeof client.roles)[':name']['$get']>,
) {
  return ['roles', '/roles/:name', args] as const
}

export function getRolesNameQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<(typeof client.roles)[':name']['$get']>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getRolesNameQueryKey>
  >({
    queryKey: getRolesNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.roles[':name'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createRolesName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.roles)[':name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getRolesNameQueryKey>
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
    return { ...getRolesNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPutRolesNameMutationKey() {
  return ['roles', '/roles/:name', 'PUT'] as const
}

export function getPutRolesNameMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$put']>>>>
    >,
    TError,
    InferRequestType<(typeof client.roles)[':name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutRolesNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.roles)[':name']['$put']>) {
      return parseResponse(client.roles[':name'].$put(args, options))
    },
  })
}

export function createPutRolesName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.roles)[':name']['$put']>,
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
    const mutationDefaults = getPutRolesNameMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRolesNameMutationKey() {
  return ['roles', '/roles/:name', 'DELETE'] as const
}

export function getDeleteRolesNameMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.roles)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteRolesNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.roles)[':name']['$delete']>) {
      return parseResponse(client.roles[':name'].$delete(args, options))
    },
  })
}

export function createDeleteRolesName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$delete']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.roles)[':name']['$delete']>,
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
    const mutationDefaults = getDeleteRolesNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventactionsQueryKey(args: InferRequestType<typeof client.eventactions.$get>) {
  return ['eventactions', '/eventactions', args] as const
}

export function getEventactionsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.eventactions.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getEventactionsQueryKey>
  >({
    queryKey: getEventactionsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.eventactions.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createEventactions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.eventactions.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getEventactionsQueryKey>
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
    return { ...getEventactionsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostEventactionsMutationKey() {
  return ['eventactions', '/eventactions', 'POST'] as const
}

export function getPostEventactionsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.eventactions.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEventactionsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.eventactions.$post>) {
      return parseResponse(client.eventactions.$post(args, options))
    },
  })
}

export function createPostEventactions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.eventactions.$post>,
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
    const mutationDefaults = getPostEventactionsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventactionsNameQueryKey(
  args: InferRequestType<(typeof client.eventactions)[':name']['$get']>,
) {
  return ['eventactions', '/eventactions/:name', args] as const
}

export function getEventactionsNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.eventactions)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.eventactions)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.eventactions)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEventactionsNameQueryKey>
  >({
    queryKey: getEventactionsNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.eventactions[':name'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createEventactionsName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.eventactions)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.eventactions)[':name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.eventactions)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getEventactionsNameQueryKey>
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
    return { ...getEventactionsNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPutEventactionsNameMutationKey() {
  return ['eventactions', '/eventactions/:name', 'PUT'] as const
}

export function getPutEventactionsNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.eventactions)[':name']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.eventactions)[':name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutEventactionsNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.eventactions)[':name']['$put']>) {
      return parseResponse(client.eventactions[':name'].$put(args, options))
    },
  })
}

export function createPutEventactionsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.eventactions)[':name']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.eventactions)[':name']['$put']>,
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
    const mutationDefaults = getPutEventactionsNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEventactionsNameMutationKey() {
  return ['eventactions', '/eventactions/:name', 'DELETE'] as const
}

export function getDeleteEventactionsNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.eventactions)[':name']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.eventactions)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteEventactionsNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.eventactions)[':name']['$delete']>) {
      return parseResponse(client.eventactions[':name'].$delete(args, options))
    },
  })
}

export function createDeleteEventactionsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.eventactions)[':name']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.eventactions)[':name']['$delete']>,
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
    const mutationDefaults = getDeleteEventactionsNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventrulesQueryKey(args: InferRequestType<typeof client.eventrules.$get>) {
  return ['eventrules', '/eventrules', args] as const
}

export function getEventrulesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.eventrules.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getEventrulesQueryKey>
  >({
    queryKey: getEventrulesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.eventrules.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createEventrules<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.eventrules.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getEventrulesQueryKey>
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
    return { ...getEventrulesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostEventrulesMutationKey() {
  return ['eventrules', '/eventrules', 'POST'] as const
}

export function getPostEventrulesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$post>>>>>,
    TError,
    InferRequestType<typeof client.eventrules.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostEventrulesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.eventrules.$post>) {
      return parseResponse(client.eventrules.$post(args, options))
    },
  })
}

export function createPostEventrules<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.eventrules.$post>,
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
    const mutationDefaults = getPostEventrulesMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventrulesNameQueryKey(
  args: InferRequestType<(typeof client.eventrules)[':name']['$get']>,
) {
  return ['eventrules', '/eventrules/:name', args] as const
}

export function getEventrulesNameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.eventrules)[':name']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEventrulesNameQueryKey>
  >({
    queryKey: getEventrulesNameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.eventrules[':name'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createEventrulesName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.eventrules)[':name']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getEventrulesNameQueryKey>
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
    return { ...getEventrulesNameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPutEventrulesNameMutationKey() {
  return ['eventrules', '/eventrules/:name', 'PUT'] as const
}

export function getPutEventrulesNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.eventrules)[':name']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutEventrulesNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.eventrules)[':name']['$put']>) {
      return parseResponse(client.eventrules[':name'].$put(args, options))
    },
  })
}

export function createPutEventrulesName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.eventrules)[':name']['$put']>,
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
    const mutationDefaults = getPutEventrulesNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEventrulesNameMutationKey() {
  return ['eventrules', '/eventrules/:name', 'DELETE'] as const
}

export function getDeleteEventrulesNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.eventrules)[':name']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteEventrulesNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.eventrules)[':name']['$delete']>) {
      return parseResponse(client.eventrules[':name'].$delete(args, options))
    },
  })
}

export function createDeleteEventrulesName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.eventrules)[':name']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.eventrules)[':name']['$delete']>,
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
    const mutationDefaults = getDeleteEventrulesNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEventrulesRunNameMutationKey() {
  return ['eventrules', '/eventrules/run/:name', 'POST'] as const
}

export function getPostEventrulesRunNameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules.run)[':name']['$post']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.eventrules.run)[':name']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostEventrulesRunNameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.eventrules.run)[':name']['$post']>) {
      return parseResponse(client.eventrules.run[':name'].$post(args, options))
    },
  })
}

export function createPostEventrulesRunName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.eventrules.run)[':name']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.eventrules.run)[':name']['$post']>,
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
    const mutationDefaults = getPostEventrulesRunNameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventsFsQueryKey(args: InferRequestType<typeof client.events.fs.$get>) {
  return ['events', '/events/fs', args] as const
}

export function getEventsFsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.fs.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.events.fs.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.fs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getEventsFsQueryKey>
  >({
    queryKey: getEventsFsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.events.fs.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createEventsFs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.fs.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.events.fs.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.fs.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getEventsFsQueryKey>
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
    return { ...getEventsFsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getEventsProviderQueryKey(
  args: InferRequestType<typeof client.events.provider.$get>,
) {
  return ['events', '/events/provider', args] as const
}

export function getEventsProviderQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.provider.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.events.provider.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.provider.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getEventsProviderQueryKey>
  >({
    queryKey: getEventsProviderQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.events.provider.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createEventsProvider<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.provider.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.events.provider.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.events.provider.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getEventsProviderQueryKey>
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
    return { ...getEventsProviderQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getEventsLogsQueryKey(args: InferRequestType<typeof client.events.logs.$get>) {
  return ['events', '/events/logs', args] as const
}

export function getEventsLogsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.logs.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.events.logs.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.logs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getEventsLogsQueryKey>
  >({
    queryKey: getEventsLogsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.events.logs.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createEventsLogs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.logs.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.events.logs.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.logs.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getEventsLogsQueryKey>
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
    return { ...getEventsLogsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getApikeysQueryKey(args: InferRequestType<typeof client.apikeys.$get>) {
  return ['apikeys', '/apikeys', args] as const
}

export function getApikeysQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.apikeys.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApikeysQueryKey>
  >({
    queryKey: getApikeysQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.apikeys.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApikeys<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.apikeys.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getApikeysQueryKey>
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
    return { ...getApikeysQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostApikeysMutationKey() {
  return ['apikeys', '/apikeys', 'POST'] as const
}

export function getPostApikeysMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$post>>>>>,
    TError,
    InferRequestType<typeof client.apikeys.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostApikeysMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.apikeys.$post>) {
      return parseResponse(client.apikeys.$post(args, options))
    },
  })
}

export function createPostApikeys<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.apikeys.$post>,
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
    const mutationDefaults = getPostApikeysMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApikeysIdQueryKey(
  args: InferRequestType<(typeof client.apikeys)[':id']['$get']>,
) {
  return ['apikeys', '/apikeys/:id', args] as const
}

export function getApikeysIdQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<(typeof client.apikeys)[':id']['$get']>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApikeysIdQueryKey>
  >({
    queryKey: getApikeysIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.apikeys[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createApikeysId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.apikeys)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getApikeysIdQueryKey>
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
    return { ...getApikeysIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApikeysIdMutationKey() {
  return ['apikeys', '/apikeys/:id', 'PUT'] as const
}

export function getPutApikeysIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$put']>>>>
    >,
    TError,
    InferRequestType<(typeof client.apikeys)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutApikeysIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.apikeys)[':id']['$put']>) {
      return parseResponse(client.apikeys[':id'].$put(args, options))
    },
  })
}

export function createPutApikeysId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.apikeys)[':id']['$put']>,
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
    const mutationDefaults = getPutApikeysIdMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApikeysIdMutationKey() {
  return ['apikeys', '/apikeys/:id', 'DELETE'] as const
}

export function getDeleteApikeysIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.apikeys)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteApikeysIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.apikeys)[':id']['$delete']>) {
      return parseResponse(client.apikeys[':id'].$delete(args, options))
    },
  })
}

export function createDeleteApikeysId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$delete']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.apikeys)[':id']['$delete']>,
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
    const mutationDefaults = getDeleteApikeysIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminsQueryKey(args: InferRequestType<typeof client.admins.$get>) {
  return ['admins', '/admins', args] as const
}

export function getAdminsQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.admins.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getAdminsQueryKey>
  >({
    queryKey: getAdminsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.admins.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createAdmins<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$get>>>>>,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.admins.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$get>>>>>,
          TError,
          TData,
          ReturnType<typeof getAdminsQueryKey>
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
    return { ...getAdminsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminsMutationKey() {
  return ['admins', '/admins', 'POST'] as const
}

export function getPostAdminsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$post>>>>>,
    TError,
    InferRequestType<typeof client.admins.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAdminsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.admins.$post>) {
      return parseResponse(client.admins.$post(args, options))
    },
  })
}

export function createPostAdmins<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.admins.$post>,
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
    const mutationDefaults = getPostAdminsMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminsUsernameQueryKey(
  args: InferRequestType<(typeof client.admins)[':username']['$get']>,
) {
  return ['admins', '/admins/:username', args] as const
}

export function getAdminsUsernameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.admins)[':username']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAdminsUsernameQueryKey>
  >({
    queryKey: getAdminsUsernameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.admins[':username'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createAdminsUsername<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.admins)[':username']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getAdminsUsernameQueryKey>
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
    return { ...getAdminsUsernameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminsUsernameMutationKey() {
  return ['admins', '/admins/:username', 'PUT'] as const
}

export function getPutAdminsUsernameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.admins)[':username']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutAdminsUsernameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.admins)[':username']['$put']>) {
      return parseResponse(client.admins[':username'].$put(args, options))
    },
  })
}

export function createPutAdminsUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.admins)[':username']['$put']>,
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
    const mutationDefaults = getPutAdminsUsernameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminsUsernameMutationKey() {
  return ['admins', '/admins/:username', 'DELETE'] as const
}

export function getDeleteAdminsUsernameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.admins)[':username']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminsUsernameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.admins)[':username']['$delete']>) {
      return parseResponse(client.admins[':username'].$delete(args, options))
    },
  })
}

export function createDeleteAdminsUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.admins)[':username']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.admins)[':username']['$delete']>,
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
    const mutationDefaults = getDeleteAdminsUsernameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAdminsUsername2faDisableMutationKey() {
  return ['admins', '/admins/:username/2fa/disable', 'PUT'] as const
}

export function getPutAdminsUsername2faDisableMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.admins)[':username']['2fa']['disable']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.admins)[':username']['2fa']['disable']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutAdminsUsername2faDisableMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.admins)[':username']['2fa']['disable']['$put']>,
    ) {
      return parseResponse(client.admins[':username']['2fa'].disable.$put(args, options))
    },
  })
}

export function createPutAdminsUsername2faDisable<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.admins)[':username']['2fa']['disable']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.admins)[':username']['2fa']['disable']['$put']>,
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
    const mutationDefaults = getPutAdminsUsername2faDisableMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminsUsernameForgotPasswordMutationKey() {
  return ['admins', '/admins/:username/forgot-password', 'POST'] as const
}

export function getPostAdminsUsernameForgotPasswordMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.admins)[':username']['forgot-password']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.admins)[':username']['forgot-password']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostAdminsUsernameForgotPasswordMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.admins)[':username']['forgot-password']['$post']>,
    ) {
      return parseResponse(client.admins[':username']['forgot-password'].$post(args, options))
    },
  })
}

export function createPostAdminsUsernameForgotPassword<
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
                Awaited<ReturnType<(typeof client.admins)[':username']['forgot-password']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.admins)[':username']['forgot-password']['$post']>,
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
    const mutationDefaults = getPostAdminsUsernameForgotPasswordMutationOptions<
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

export function getPostAdminsUsernameResetPasswordMutationKey() {
  return ['admins', '/admins/:username/reset-password', 'POST'] as const
}

export function getPostAdminsUsernameResetPasswordMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.admins)[':username']['reset-password']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.admins)[':username']['reset-password']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostAdminsUsernameResetPasswordMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.admins)[':username']['reset-password']['$post']>,
    ) {
      return parseResponse(client.admins[':username']['reset-password'].$post(args, options))
    },
  })
}

export function createPostAdminsUsernameResetPassword<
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
                Awaited<ReturnType<(typeof client.admins)[':username']['reset-password']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.admins)[':username']['reset-password']['$post']>,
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
    const mutationDefaults = getPostAdminsUsernameResetPasswordMutationOptions<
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

export function getUsersQueryKey(args: InferRequestType<typeof client.users.$get>) {
  return ['users', '/users', args] as const
}

export function getUsersQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$get>>>>>,
  TError = DefaultError,
>(args: InferRequestType<typeof client.users.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.users.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createUsers<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$get>>>>>,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.users.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$get>>>>>,
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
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
    return { ...getUsersQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$post>>>>>,
    TError,
    InferRequestType<typeof client.users.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.users.$post>) {
      return parseResponse(client.users.$post(args, options))
    },
  })
}

export function createPostUsers<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$post>>>>>,
          TError,
          InferRequestType<typeof client.users.$post>,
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
    const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUsernameQueryKey(
  args: InferRequestType<(typeof client.users)[':username']['$get']>,
) {
  return ['users', '/users/:username', args] as const
}

export function getUsersUsernameQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.users)[':username']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getUsersUsernameQueryKey>
  >({
    queryKey: getUsersUsernameQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.users[':username'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createUsersUsername<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.users)[':username']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getUsersUsernameQueryKey>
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
    return { ...getUsersUsernameQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPutUsersUsernameMutationKey() {
  return ['users', '/users/:username', 'PUT'] as const
}

export function getPutUsersUsernameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.users)[':username']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutUsersUsernameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.users)[':username']['$put']>) {
      return parseResponse(client.users[':username'].$put(args, options))
    },
  })
}

export function createPutUsersUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.users)[':username']['$put']>,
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
    const mutationDefaults = getPutUsersUsernameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUsernameMutationKey() {
  return ['users', '/users/:username', 'DELETE'] as const
}

export function getDeleteUsersUsernameMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.users)[':username']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUsernameMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.users)[':username']['$delete']>) {
      return parseResponse(client.users[':username'].$delete(args, options))
    },
  })
}

export function createDeleteUsersUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.users)[':username']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.users)[':username']['$delete']>,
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
    const mutationDefaults = getDeleteUsersUsernameMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutUsersUsername2faDisableMutationKey() {
  return ['users', '/users/:username/2fa/disable', 'PUT'] as const
}

export function getPutUsersUsername2faDisableMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.users)[':username']['2fa']['disable']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.users)[':username']['2fa']['disable']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutUsersUsername2faDisableMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.users)[':username']['2fa']['disable']['$put']>,
    ) {
      return parseResponse(client.users[':username']['2fa'].disable.$put(args, options))
    },
  })
}

export function createPutUsersUsername2faDisable<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.users)[':username']['2fa']['disable']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.users)[':username']['2fa']['disable']['$put']>,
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
    const mutationDefaults = getPutUsersUsername2faDisableMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersUsernameForgotPasswordMutationKey() {
  return ['users', '/users/:username/forgot-password', 'POST'] as const
}

export function getPostUsersUsernameForgotPasswordMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.users)[':username']['forgot-password']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.users)[':username']['forgot-password']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostUsersUsernameForgotPasswordMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.users)[':username']['forgot-password']['$post']>,
    ) {
      return parseResponse(client.users[':username']['forgot-password'].$post(args, options))
    },
  })
}

export function createPostUsersUsernameForgotPassword<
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
                Awaited<ReturnType<(typeof client.users)[':username']['forgot-password']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.users)[':username']['forgot-password']['$post']>,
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
    const mutationDefaults = getPostUsersUsernameForgotPasswordMutationOptions<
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

export function getPostUsersUsernameResetPasswordMutationKey() {
  return ['users', '/users/:username/reset-password', 'POST'] as const
}

export function getPostUsersUsernameResetPasswordMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.users)[':username']['reset-password']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.users)[':username']['reset-password']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostUsersUsernameResetPasswordMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.users)[':username']['reset-password']['$post']>,
    ) {
      return parseResponse(client.users[':username']['reset-password'].$post(args, options))
    },
  })
}

export function createPostUsersUsernameResetPassword<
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
                Awaited<ReturnType<(typeof client.users)[':username']['reset-password']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.users)[':username']['reset-password']['$post']>,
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
    const mutationDefaults = getPostUsersUsernameResetPasswordMutationOptions<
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

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.status.$get>>>>>,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.status.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.status.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createStatus<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.status.$get>>>>>,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.status.$get>>>>>,
          TError,
          TData,
          ReturnType<typeof getStatusQueryKey>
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
    return { ...getStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDumpdataQueryKey(args: InferRequestType<typeof client.dumpdata.$get>) {
  return ['dumpdata', '/dumpdata', args] as const
}

export function getDumpdataQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.dumpdata.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.dumpdata.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.dumpdata.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getDumpdataQueryKey>
  >({
    queryKey: getDumpdataQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.dumpdata.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createDumpdata<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.dumpdata.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.dumpdata.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.dumpdata.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getDumpdataQueryKey>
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
    return { ...getDumpdataQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getLoaddataQueryKey(args: InferRequestType<typeof client.loaddata.$get>) {
  return ['loaddata', '/loaddata', args] as const
}

export function getLoaddataQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.loaddata.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getLoaddataQueryKey>
  >({
    queryKey: getLoaddataQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.loaddata.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createLoaddata<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.loaddata.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getLoaddataQueryKey>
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
    return { ...getLoaddataQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostLoaddataMutationKey() {
  return ['loaddata', '/loaddata', 'POST'] as const
}

export function getPostLoaddataMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$post>>>>>,
    TError,
    InferRequestType<typeof client.loaddata.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostLoaddataMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.loaddata.$post>) {
      return parseResponse(client.loaddata.$post(args, options))
    },
  })
}

export function createPostLoaddata<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.loaddata.$post>,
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
    const mutationDefaults = getPostLoaddataMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutUserChangepwdMutationKey() {
  return ['user', '/user/changepwd', 'PUT'] as const
}

export function getPutUserChangepwdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.changepwd.$put>>>>
    >,
    TError,
    InferRequestType<typeof client.user.changepwd.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutUserChangepwdMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.changepwd.$put>) {
      return parseResponse(client.user.changepwd.$put(args, options))
    },
  })
}

export function createPutUserChangepwd<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.changepwd.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.user.changepwd.$put>,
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
    const mutationDefaults = getPutUserChangepwdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserProfileQueryKey() {
  return ['user', '/user/profile'] as const
}

export function getUserProfileQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserProfileQueryKey>
  >({
    queryKey: getUserProfileQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.user.profile.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createUserProfile<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getUserProfileQueryKey>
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
    return { ...getUserProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutUserProfileMutationKey() {
  return ['user', '/user/profile', 'PUT'] as const
}

export function getPutUserProfileMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$put>>>>>,
    TError,
    InferRequestType<typeof client.user.profile.$put>,
    TOnMutateResult
  >({
    mutationKey: getPutUserProfileMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.profile.$put>) {
      return parseResponse(client.user.profile.$put(args, options))
    },
  })
}

export function createPutUserProfile<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.user.profile.$put>,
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
    const mutationDefaults = getPutUserProfileMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUser2faRecoverycodesQueryKey() {
  return ['user', '/user/2fa/recoverycodes'] as const
}

export function getUser2faRecoverycodesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getUser2faRecoverycodesQueryKey>
  >({
    queryKey: getUser2faRecoverycodesQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.user['2fa'].recoverycodes.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createUser2faRecoverycodes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['$get']>>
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
                Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['$get']>>
              >
            >
          >,
          TError,
          TData,
          ReturnType<typeof getUser2faRecoverycodesQueryKey>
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
    return { ...getUser2faRecoverycodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUser2faRecoverycodesMutationKey() {
  return ['user', '/user/2fa/recoverycodes', 'POST'] as const
}

export function getPostUser2faRecoverycodesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['$post']>>
        >
      >
    >,
    TError,
    void,
    TOnMutateResult
  >({
    mutationKey: getPostUser2faRecoverycodesMutationKey(),
    async mutationFn() {
      return parseResponse(client.user['2fa'].recoverycodes.$post(undefined, options))
    },
  })
}

export function createPostUser2faRecoverycodes<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['$post']>>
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
    const mutationDefaults = getPostUser2faRecoverycodesMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserTotpConfigsQueryKey() {
  return ['user', '/user/totp/configs'] as const
}

export function getUserTotpConfigsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.configs.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.configs.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getUserTotpConfigsQueryKey>
  >({
    queryKey: getUserTotpConfigsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.user.totp.configs.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function createUserTotpConfigs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.configs.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.configs.$get>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getUserTotpConfigsQueryKey>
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
    return { ...getUserTotpConfigsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserTotpGenerateMutationKey() {
  return ['user', '/user/totp/generate', 'POST'] as const
}

export function getPostUserTotpGenerateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.generate.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.user.totp.generate.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostUserTotpGenerateMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.totp.generate.$post>) {
      return parseResponse(client.user.totp.generate.$post(args, options))
    },
  })
}

export function createPostUserTotpGenerate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.generate.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.totp.generate.$post>,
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
    const mutationDefaults = getPostUserTotpGenerateMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserTotpValidateMutationKey() {
  return ['user', '/user/totp/validate', 'POST'] as const
}

export function getPostUserTotpValidateMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.validate.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.user.totp.validate.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostUserTotpValidateMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.totp.validate.$post>) {
      return parseResponse(client.user.totp.validate.$post(args, options))
    },
  })
}

export function createPostUserTotpValidate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.validate.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.totp.validate.$post>,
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
    const mutationDefaults = getPostUserTotpValidateMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserTotpSaveMutationKey() {
  return ['user', '/user/totp/save', 'POST'] as const
}

export function getPostUserTotpSaveMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.save.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.user.totp.save.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostUserTotpSaveMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.totp.save.$post>) {
      return parseResponse(client.user.totp.save.$post(args, options))
    },
  })
}

export function createPostUserTotpSave<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.save.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.totp.save.$post>,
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
    const mutationDefaults = getPostUserTotpSaveMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserSharesQueryKey(args: InferRequestType<typeof client.user.shares.$get>) {
  return ['user', '/user/shares', args] as const
}

export function getUserSharesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.user.shares.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserSharesQueryKey>
  >({
    queryKey: getUserSharesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.user.shares.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createUserShares<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.user.shares.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getUserSharesQueryKey>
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
    return { ...getUserSharesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostUserSharesMutationKey() {
  return ['user', '/user/shares', 'POST'] as const
}

export function getPostUserSharesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$post>>>>>,
    TError,
    InferRequestType<typeof client.user.shares.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostUserSharesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.shares.$post>) {
      return parseResponse(client.user.shares.$post(args, options))
    },
  })
}

export function createPostUserShares<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.user.shares.$post>,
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
    const mutationDefaults = getPostUserSharesMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserSharesIdQueryKey(
  args: InferRequestType<(typeof client.user.shares)[':id']['$get']>,
) {
  return ['user', '/user/shares/:id', args] as const
}

export function getUserSharesIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.user.shares)[':id']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getUserSharesIdQueryKey>
  >({
    queryKey: getUserSharesIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.user.shares[':id'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createUserSharesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<(typeof client.user.shares)[':id']['$get']>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          ReturnType<typeof getUserSharesIdQueryKey>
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
    return { ...getUserSharesIdQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPutUserSharesIdMutationKey() {
  return ['user', '/user/shares/:id', 'PUT'] as const
}

export function getPutUserSharesIdMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$put']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.user.shares)[':id']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutUserSharesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.user.shares)[':id']['$put']>) {
      return parseResponse(client.user.shares[':id'].$put(args, options))
    },
  })
}

export function createPutUserSharesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.user.shares)[':id']['$put']>,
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
    const mutationDefaults = getPutUserSharesIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserSharesIdMutationKey() {
  return ['user', '/user/shares/:id', 'DELETE'] as const
}

export function getDeleteUserSharesIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$delete']>>>
      >
    >,
    TError,
    InferRequestType<(typeof client.user.shares)[':id']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteUserSharesIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.user.shares)[':id']['$delete']>) {
      return parseResponse(client.user.shares[':id'].$delete(args, options))
    },
  })
}

export function createDeleteUserSharesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.user.shares)[':id']['$delete']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.user.shares)[':id']['$delete']>,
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
    const mutationDefaults = getDeleteUserSharesIdMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserFileActionsCopyMutationKey() {
  return ['user', '/user/file-actions/copy', 'POST'] as const
}

export function getPostUserFileActionsCopyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.user)['file-actions']['copy']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.user)['file-actions']['copy']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostUserFileActionsCopyMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.user)['file-actions']['copy']['$post']>,
    ) {
      return parseResponse(client.user['file-actions'].copy.$post(args, options))
    },
  })
}

export function createPostUserFileActionsCopy<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.user)['file-actions']['copy']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.user)['file-actions']['copy']['$post']>,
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
    const mutationDefaults = getPostUserFileActionsCopyMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserFileActionsMoveMutationKey() {
  return ['user', '/user/file-actions/move', 'POST'] as const
}

export function getPostUserFileActionsMoveMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.user)['file-actions']['move']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.user)['file-actions']['move']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostUserFileActionsMoveMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.user)['file-actions']['move']['$post']>,
    ) {
      return parseResponse(client.user['file-actions'].move.$post(args, options))
    },
  })
}

export function createPostUserFileActionsMove<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.user)['file-actions']['move']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.user)['file-actions']['move']['$post']>,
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
    const mutationDefaults = getPostUserFileActionsMoveMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserDirsQueryKey(args: InferRequestType<typeof client.user.dirs.$get>) {
  return ['user', '/user/dirs', args] as const
}

export function getUserDirsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.user.dirs.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserDirsQueryKey>
  >({
    queryKey: getUserDirsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.user.dirs.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createUserDirs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.user.dirs.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getUserDirsQueryKey>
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
    return { ...getUserDirsQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostUserDirsMutationKey() {
  return ['user', '/user/dirs', 'POST'] as const
}

export function getPostUserDirsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$post>>>>>,
    TError,
    InferRequestType<typeof client.user.dirs.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostUserDirsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.dirs.$post>) {
      return parseResponse(client.user.dirs.$post(args, options))
    },
  })
}

export function createPostUserDirs<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.user.dirs.$post>,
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
    const mutationDefaults = getPostUserDirsMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserDirsMutationKey() {
  return ['user', '/user/dirs', 'DELETE'] as const
}

export function getDeleteUserDirsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$delete>>>>>,
    TError,
    InferRequestType<typeof client.user.dirs.$delete>,
    TOnMutateResult
  >({
    mutationKey: getDeleteUserDirsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.dirs.$delete>) {
      return parseResponse(client.user.dirs.$delete(args, options))
    },
  })
}

export function createDeleteUserDirs<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$delete>>>>
          >,
          TError,
          InferRequestType<typeof client.user.dirs.$delete>,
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
    const mutationDefaults = getDeleteUserDirsMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUserDirsMutationKey() {
  return ['user', '/user/dirs', 'PATCH'] as const
}

export function getPatchUserDirsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$patch>>>>>,
    TError,
    InferRequestType<typeof client.user.dirs.$patch>,
    TOnMutateResult
  >({
    mutationKey: getPatchUserDirsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.dirs.$patch>) {
      return parseResponse(client.user.dirs.$patch(args, options))
    },
  })
}

export function createPatchUserDirs<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$patch>>>>
          >,
          TError,
          InferRequestType<typeof client.user.dirs.$patch>,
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
    const mutationDefaults = getPatchUserDirsMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserFilesQueryKey(args: InferRequestType<typeof client.user.files.$get>) {
  return ['user', '/user/files', args] as const
}

export function getUserFilesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.user.files.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserFilesQueryKey>
  >({
    queryKey: getUserFilesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.user.files.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function createUserFiles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$get>>>>
  >,
  TError = DefaultError,
>(
  args: () => InferRequestType<typeof client.user.files.$get>,
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$get>>>>
          >,
          TError,
          TData,
          ReturnType<typeof getUserFilesQueryKey>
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
    return { ...getUserFilesQueryOptions<TData, TError>(args(), clientOptions), ...query }
  }, queryClient)
}

export function getPostUserFilesMutationKey() {
  return ['user', '/user/files', 'POST'] as const
}

export function getPostUserFilesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$post>>>>>,
    TError,
    InferRequestType<typeof client.user.files.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostUserFilesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.files.$post>) {
      return parseResponse(client.user.files.$post(args, options))
    },
  })
}

export function createPostUserFiles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.user.files.$post>,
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
    const mutationDefaults = getPostUserFilesMutationOptions<TError, TOnMutateResult>(clientOptions)
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserFilesMutationKey() {
  return ['user', '/user/files', 'DELETE'] as const
}

export function getDeleteUserFilesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$delete>>>>
    >,
    TError,
    InferRequestType<typeof client.user.files.$delete>,
    TOnMutateResult
  >({
    mutationKey: getDeleteUserFilesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.files.$delete>) {
      return parseResponse(client.user.files.$delete(args, options))
    },
  })
}

export function createDeleteUserFiles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$delete>>>>
          >,
          TError,
          InferRequestType<typeof client.user.files.$delete>,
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
    const mutationDefaults = getDeleteUserFilesMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUserFilesMutationKey() {
  return ['user', '/user/files', 'PATCH'] as const
}

export function getPatchUserFilesMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$patch>>>>>,
    TError,
    InferRequestType<typeof client.user.files.$patch>,
    TOnMutateResult
  >({
    mutationKey: getPatchUserFilesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.files.$patch>) {
      return parseResponse(client.user.files.$patch(args, options))
    },
  })
}

export function createPatchUserFiles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$patch>>>>
          >,
          TError,
          InferRequestType<typeof client.user.files.$patch>,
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
    const mutationDefaults = getPatchUserFilesMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserFilesUploadMutationKey() {
  return ['user', '/user/files/upload', 'POST'] as const
}

export function getPostUserFilesUploadMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.upload.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.user.files.upload.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostUserFilesUploadMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.files.upload.$post>) {
      return parseResponse(client.user.files.upload.$post(args, options))
    },
  })
}

export function createPostUserFilesUpload<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.files.upload.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.files.upload.$post>,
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
    const mutationDefaults = getPostUserFilesUploadMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUserFilesMetadataMutationKey() {
  return ['user', '/user/files/metadata', 'PATCH'] as const
}

export function getPatchUserFilesMetadataMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.user.files.metadata.$patch>>>
      >
    >,
    TError,
    InferRequestType<typeof client.user.files.metadata.$patch>,
    TOnMutateResult
  >({
    mutationKey: getPatchUserFilesMetadataMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.files.metadata.$patch>) {
      return parseResponse(client.user.files.metadata.$patch(args, options))
    },
  })
}

export function createPatchUserFilesMetadata<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.files.metadata.$patch>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.files.metadata.$patch>,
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
    const mutationDefaults = getPatchUserFilesMetadataMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserStreamzipMutationKey() {
  return ['user', '/user/streamzip', 'POST'] as const
}

export function getPostUserStreamzipMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.streamzip.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.user.streamzip.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostUserStreamzipMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.user.streamzip.$post>) {
      return parseResponse(client.user.streamzip.$post(args, options))
    },
  })
}

export function createPostUserStreamzip<TError = DefaultError, TOnMutateResult = unknown>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.streamzip.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.streamzip.$post>,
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
    const mutationDefaults = getPostUserStreamzipMutationOptions<TError, TOnMutateResult>(
      clientOptions,
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
