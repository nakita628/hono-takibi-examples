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

export function getHealthzQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getHealthzQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.healthz.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useHealthz<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthz.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthz.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthz.$get>>>>
          >,
          ReturnType<typeof getHealthzQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthz.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getHealthzQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getHealthzQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.healthz.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getSharesIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.shares)[':id']['$get']>>,
) {
  return ['shares', '/shares/:id', toValue(args)] as const
}

export function getSharesIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.shares)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getSharesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.shares[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useSharesId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.shares)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getSharesIdQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getSharesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getSharesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.shares[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostSharesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['$post']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.shares)[':id']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSharesIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSharesIdFilesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.shares)[':id']['files']['$get']>>,
) {
  return ['shares', '/shares/:id/files', toValue(args)] as const
}

export function getSharesIdFilesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.shares)[':id']['files']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getSharesIdFilesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.shares[':id'].files.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useSharesIdFiles<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['files']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.shares)[':id']['files']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.shares)[':id']['files']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.shares)[':id']['files']['$get']>>
              >
            >
          >,
          ReturnType<typeof getSharesIdFilesQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['files']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSharesIdFilesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getSharesIdFilesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.shares[':id'].files.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getSharesIdDirsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.shares)[':id']['dirs']['$get']>>,
) {
  return ['shares', '/shares/:id/dirs', toValue(args)] as const
}

export function getSharesIdDirsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.shares)[':id']['dirs']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getSharesIdDirsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.shares[':id'].dirs.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useSharesIdDirs<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['dirs']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.shares)[':id']['dirs']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.shares)[':id']['dirs']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.shares)[':id']['dirs']['$get']>>
              >
            >
          >,
          ReturnType<typeof getSharesIdDirsQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.shares)[':id']['dirs']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getSharesIdDirsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getSharesIdDirsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.shares[':id'].dirs.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostSharesIdFileName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSharesIdFileNameMutationOptions<TError, TOnMutateResult>(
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

export function getTokenQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.token.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['token', '/token', keyArgs] as const
}

export function getTokenQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.token.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getTokenQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.token.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useToken<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.token.$get>>>>>,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.token.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.token.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.token.$get>>>>>,
          ReturnType<typeof getTokenQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.token.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getTokenQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getTokenQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.token.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getLogoutQueryKey() {
  return ['logout', '/logout'] as const
}

export function getLogoutQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getLogoutQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.logout.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useLogout<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.logout.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.logout.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.logout.$get>>>>>,
          ReturnType<typeof getLogoutQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.logout.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getLogoutQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getLogoutQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.logout.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getUserTokenQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.token.$get>>,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['user', '/user/token', keyArgs] as const
}

export function getUserTokenQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.token.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getUserTokenQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.user.token.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useUserToken<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.token.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.token.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.token.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.token.$get>>>>
          >,
          ReturnType<typeof getUserTokenQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.token.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserTokenQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getUserTokenQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.user.token.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getUserLogoutQueryKey() {
  return ['user', '/user/logout'] as const
}

export function getUserLogoutQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getUserLogoutQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.user.logout.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useUserLogout<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.logout.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.logout.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.logout.$get>>>>
          >,
          ReturnType<typeof getUserLogoutQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.logout.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserLogoutQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getUserLogoutQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.user.logout.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getVersionQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.version.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useVersion<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.version.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.version.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.version.$get>>>>
          >,
          ReturnType<typeof getVersionQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.version.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getVersionQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.version.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutAdminChangepwd<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.changepwd.$put>>>
            >
          >,
          TError,
          InferRequestType<typeof client.admin.changepwd.$put>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutAdminChangepwdMutationOptions<TError, TOnMutateResult>(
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

export function getAdminProfileQueryKey() {
  return ['admin', '/admin/profile'] as const
}

export function getAdminProfileQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getAdminProfileQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.admin.profile.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useAdminProfile<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$get>>>>
          >,
          ReturnType<typeof getAdminProfileQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getAdminProfileQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getAdminProfileQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.admin.profile.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutAdminProfile<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.profile.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.admin.profile.$put>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutAdminProfileMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdmin2faRecoverycodesQueryKey() {
  return ['admin', '/admin/2fa/recoverycodes'] as const
}

export function getAdmin2faRecoverycodesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getAdmin2faRecoverycodesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.admin['2fa'].recoverycodes.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAdmin2faRecoverycodes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['$get']>>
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
                Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['$get']>>
              >
            >
          >,
          ReturnType<typeof getAdmin2faRecoverycodesQueryKey>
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
          Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAdmin2faRecoverycodesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getAdmin2faRecoverycodesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.admin['2fa'].recoverycodes.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostAdmin2faRecoverycodes<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAdmin2faRecoverycodesMutationOptions<TError, TOnMutateResult>(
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

export function getAdminTotpConfigsQueryKey() {
  return ['admin', '/admin/totp/configs'] as const
}

export function getAdminTotpConfigsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getAdminTotpConfigsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.admin.totp.configs.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAdminTotpConfigs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.configs.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.configs.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.configs.$get>>>
            >
          >,
          ReturnType<typeof getAdminTotpConfigsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.configs.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getAdminTotpConfigsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getAdminTotpConfigsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.admin.totp.configs.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostAdminTotpGenerate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.generate.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.admin.totp.generate.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAdminTotpGenerateMutationOptions<TError, TOnMutateResult>(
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

export function usePostAdminTotpValidate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.validate.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.admin.totp.validate.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAdminTotpValidateMutationOptions<TError, TOnMutateResult>(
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

export function usePostAdminTotpSave<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.admin.totp.save.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.admin.totp.save.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAdminTotpSaveMutationOptions<TError, TOnMutateResult>(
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

export function getConnectionsQueryKey() {
  return ['connections', '/connections'] as const
}

export function getConnectionsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getConnectionsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.connections.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useConnections<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.connections.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.connections.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.connections.$get>>>>
          >,
          ReturnType<typeof getConnectionsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.connections.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getConnectionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getConnectionsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.connections.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function useDeleteConnectionsConnectionID<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteConnectionsConnectionIDMutationOptions<TError, TOnMutateResult>(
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

export function getIplistsTypeQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.iplists)[':type']['$get']>>,
) {
  return ['iplists', '/iplists/:type', toValue(args)] as const
}

export function getIplistsTypeQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.iplists)[':type']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getIplistsTypeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.iplists[':type'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useIplistsType<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.iplists)[':type']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$get']>>>
            >
          >,
          ReturnType<typeof getIplistsTypeQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getIplistsTypeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getIplistsTypeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.iplists[':type'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostIplistsType<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.iplists)[':type']['$post']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.iplists)[':type']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostIplistsTypeMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIplistsTypeIpornetQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$get']>>,
) {
  return ['iplists', '/iplists/:type/:ipornet', toValue(args)] as const
}

export function getIplistsTypeIpornetQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getIplistsTypeIpornetQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.iplists[':type'][':ipornet'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useIplistsTypeIpornet<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.iplists)[':type'][':ipornet']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$get']>>
              >
            >
          >,
          ReturnType<typeof getIplistsTypeIpornetQueryKey>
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
          Awaited<ReturnType<(typeof client.iplists)[':type'][':ipornet']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getIplistsTypeIpornetQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getIplistsTypeIpornetQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.iplists[':type'][':ipornet'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutIplistsTypeIpornet<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutIplistsTypeIpornetMutationOptions<TError, TOnMutateResult>(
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

export function useDeleteIplistsTypeIpornet<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteIplistsTypeIpornetMutationOptions<TError, TOnMutateResult>(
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

export function getDefenderHostsQueryKey() {
  return ['defender', '/defender/hosts'] as const
}

export function getDefenderHostsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getDefenderHostsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.defender.hosts.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useDefenderHosts<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.defender.hosts.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.defender.hosts.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.defender.hosts.$get>>>>
          >,
          ReturnType<typeof getDefenderHostsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.defender.hosts.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getDefenderHostsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getDefenderHostsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.defender.hosts.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDefenderHostsIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.defender.hosts)[':id']['$get']>>,
) {
  return ['defender', '/defender/hosts/:id', toValue(args)] as const
}

export function getDefenderHostsIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.defender.hosts)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getDefenderHostsIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.defender.hosts[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useDefenderHostsId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.defender.hosts)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.defender.hosts)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.defender.hosts)[':id']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.defender.hosts)[':id']['$get']>>
              >
            >
          >,
          ReturnType<typeof getDefenderHostsIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.defender.hosts)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getDefenderHostsIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getDefenderHostsIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.defender.hosts[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function useDeleteDefenderHostsId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteDefenderHostsIdMutationOptions<TError, TOnMutateResult>(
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

export function getRetentionUsersChecksQueryKey() {
  return ['retention', '/retention/users/checks'] as const
}

export function getRetentionUsersChecksQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getRetentionUsersChecksQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.retention.users.checks.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRetentionUsersChecks<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.retention.users.checks.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.retention.users.checks.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.retention.users.checks.$get>>>
            >
          >,
          ReturnType<typeof getRetentionUsersChecksQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<typeof client.retention.users.checks.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRetentionUsersChecksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getRetentionUsersChecksQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.retention.users.checks.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getQuotasUsersScansQueryKey() {
  return ['quotas', '/quotas/users/scans'] as const
}

export function getQuotasUsersScansQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getQuotasUsersScansQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.quotas.users.scans.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useQuotasUsersScans<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.quotas.users.scans.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.quotas.users.scans.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.quotas.users.scans.$get>>>
            >
          >,
          ReturnType<typeof getQuotasUsersScansQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.quotas.users.scans.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getQuotasUsersScansQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getQuotasUsersScansQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.quotas.users.scans.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostQuotasUsersUsernameScan<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostQuotasUsersUsernameScanMutationOptions<TError, TOnMutateResult>(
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

export function usePutQuotasUsersUsernameUsage<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutQuotasUsersUsernameUsageMutationOptions<TError, TOnMutateResult>(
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

export function usePutQuotasUsersUsernameTransferUsage<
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
                  ReturnType<(typeof client.quotas.users)[':username']['transfer-usage']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.quotas.users)[':username']['transfer-usage']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutQuotasUsersUsernameTransferUsageMutationOptions<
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

export function getQuotasFoldersScansQueryKey() {
  return ['quotas', '/quotas/folders/scans'] as const
}

export function getQuotasFoldersScansQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getQuotasFoldersScansQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.quotas.folders.scans.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useQuotasFoldersScans<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.quotas.folders.scans.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.quotas.folders.scans.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.quotas.folders.scans.$get>>>
            >
          >,
          ReturnType<typeof getQuotasFoldersScansQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.quotas.folders.scans.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getQuotasFoldersScansQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getQuotasFoldersScansQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.quotas.folders.scans.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostQuotasFoldersNameScan<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostQuotasFoldersNameScanMutationOptions<TError, TOnMutateResult>(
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

export function usePutQuotasFoldersNameUsage<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutQuotasFoldersNameUsageMutationOptions<TError, TOnMutateResult>(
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

export function getFoldersQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.folders.$get>>,
) {
  return ['folders', '/folders', toValue(args)] as const
}

export function getFoldersQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.folders.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getFoldersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.folders.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useFolders<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.folders.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$get>>>>
          >,
          ReturnType<typeof getFoldersQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getFoldersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getFoldersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.folders.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostFolders<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.folders.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.folders.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostFoldersMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFoldersNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.folders)[':name']['$get']>>,
) {
  return ['folders', '/folders/:name', toValue(args)] as const
}

export function getFoldersNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.folders)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getFoldersNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.folders[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useFoldersName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.folders)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$get']>>>
            >
          >,
          ReturnType<typeof getFoldersNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getFoldersNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getFoldersNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.folders[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutFoldersName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.folders)[':name']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutFoldersNameMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteFoldersName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.folders)[':name']['$delete']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.folders)[':name']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteFoldersNameMutationOptions<TError, TOnMutateResult>(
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

export function getGroupsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.groups.$get>>,
) {
  return ['groups', '/groups', toValue(args)] as const
}

export function getGroupsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.groups.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getGroupsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.groups.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useGroups<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$get>>>>>,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.groups.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$get>>>>>,
          ReturnType<typeof getGroupsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.groups.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostGroups<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.groups.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.groups.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.groups)[':name']['$get']>>,
) {
  return ['groups', '/groups/:name', toValue(args)] as const
}

export function getGroupsNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.groups)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getGroupsNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.groups[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useGroupsName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.groups)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$get']>>>
            >
          >,
          ReturnType<typeof getGroupsNameQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getGroupsNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.groups[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutGroupsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.groups)[':name']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutGroupsNameMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteGroupsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.groups)[':name']['$delete']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.groups)[':name']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteGroupsNameMutationOptions<TError, TOnMutateResult>(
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

export function getRolesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.roles.$get>>,
) {
  return ['roles', '/roles', toValue(args)] as const
}

export function getRolesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.roles.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRolesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.roles.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useRoles<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$get>>>>>,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.roles.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$get>>>>>,
          ReturnType<typeof getRolesQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getRolesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRolesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.roles.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostRoles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.roles.$post>>>>>,
          TError,
          InferRequestType<typeof client.roles.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostRolesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRolesNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.roles)[':name']['$get']>>,
) {
  return ['roles', '/roles/:name', toValue(args)] as const
}

export function getRolesNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.roles)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRolesNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.roles[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRolesName<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.roles)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$get']>>>
            >
          >,
          ReturnType<typeof getRolesNameQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getRolesNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRolesNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.roles[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutRolesName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.roles)[':name']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutRolesNameMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteRolesName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.roles)[':name']['$delete']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.roles)[':name']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteRolesNameMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventactionsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.eventactions.$get>>,
) {
  return ['eventactions', '/eventactions', toValue(args)] as const
}

export function getEventactionsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.eventactions.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEventactionsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.eventactions.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useEventactions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.eventactions.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$get>>>>
          >,
          ReturnType<typeof getEventactionsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getEventactionsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEventactionsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.eventactions.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostEventactions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventactions.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.eventactions.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEventactionsMutationOptions<TError, TOnMutateResult>(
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

export function getEventactionsNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.eventactions)[':name']['$get']>>,
) {
  return ['eventactions', '/eventactions/:name', toValue(args)] as const
}

export function getEventactionsNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.eventactions)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEventactionsNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.eventactions[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useEventactionsName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.eventactions)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.eventactions)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.eventactions)[':name']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.eventactions)[':name']['$get']>>
              >
            >
          >,
          ReturnType<typeof getEventactionsNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.eventactions)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEventactionsNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEventactionsNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.eventactions[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutEventactionsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutEventactionsNameMutationOptions<TError, TOnMutateResult>(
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

export function useDeleteEventactionsName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteEventactionsNameMutationOptions<TError, TOnMutateResult>(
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

export function getEventrulesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.eventrules.$get>>,
) {
  return ['eventrules', '/eventrules', toValue(args)] as const
}

export function getEventrulesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.eventrules.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEventrulesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.eventrules.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useEventrules<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.eventrules.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$get>>>>
          >,
          ReturnType<typeof getEventrulesQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getEventrulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEventrulesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.eventrules.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostEventrules<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.eventrules.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.eventrules.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEventrulesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventrulesNameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.eventrules)[':name']['$get']>>,
) {
  return ['eventrules', '/eventrules/:name', toValue(args)] as const
}

export function getEventrulesNameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.eventrules)[':name']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEventrulesNameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.eventrules[':name'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useEventrulesName<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.eventrules)[':name']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$get']>>>
            >
          >,
          ReturnType<typeof getEventrulesNameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getEventrulesNameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEventrulesNameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.eventrules[':name'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutEventrulesName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.eventrules)[':name']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.eventrules)[':name']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutEventrulesNameMutationOptions<TError, TOnMutateResult>(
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

export function useDeleteEventrulesName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteEventrulesNameMutationOptions<TError, TOnMutateResult>(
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

export function usePostEventrulesRunName<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostEventrulesRunNameMutationOptions<TError, TOnMutateResult>(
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

export function getEventsFsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.events.fs.$get>>,
) {
  return ['events', '/events/fs', toValue(args)] as const
}

export function getEventsFsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.events.fs.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEventsFsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.events.fs.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useEventsFs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.fs.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.events.fs.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.fs.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.fs.$get>>>>
          >,
          ReturnType<typeof getEventsFsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.fs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getEventsFsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsFsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.events.fs.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getEventsProviderQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.events.provider.$get>>,
) {
  return ['events', '/events/provider', toValue(args)] as const
}

export function getEventsProviderQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.events.provider.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEventsProviderQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.events.provider.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useEventsProvider<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.provider.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.events.provider.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.events.provider.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.events.provider.$get>>>
            >
          >,
          ReturnType<typeof getEventsProviderQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.provider.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getEventsProviderQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsProviderQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.events.provider.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getEventsLogsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.events.logs.$get>>,
) {
  return ['events', '/events/logs', toValue(args)] as const
}

export function getEventsLogsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.events.logs.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getEventsLogsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.events.logs.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useEventsLogs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.logs.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.events.logs.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.logs.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.logs.$get>>>>
          >,
          ReturnType<typeof getEventsLogsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.events.logs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getEventsLogsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsLogsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.events.logs.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getApikeysQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.apikeys.$get>>,
) {
  return ['apikeys', '/apikeys', toValue(args)] as const
}

export function getApikeysQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.apikeys.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApikeysQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.apikeys.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useApikeys<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.apikeys.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$get>>>>
          >,
          ReturnType<typeof getApikeysQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getApikeysQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApikeysQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.apikeys.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostApikeys<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.apikeys.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.apikeys.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostApikeysMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApikeysIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.apikeys)[':id']['$get']>>,
) {
  return ['apikeys', '/apikeys/:id', toValue(args)] as const
}

export function getApikeysIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.apikeys)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getApikeysIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.apikeys[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useApikeysId<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$get']>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.apikeys)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getApikeysIdQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$get']>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getApikeysIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getApikeysIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.apikeys[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutApikeysId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.apikeys)[':id']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutApikeysIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApikeysId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.apikeys)[':id']['$delete']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.apikeys)[':id']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteApikeysIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.admins.$get>>,
) {
  return ['admins', '/admins', toValue(args)] as const
}

export function getAdminsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.admins.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAdminsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.admins.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useAdmins<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$get>>>>>,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.admins.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$get>>>>>,
          ReturnType<typeof getAdminsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getAdminsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.admins.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostAdmins<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.admins.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.admins.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAdminsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminsUsernameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.admins)[':username']['$get']>>,
) {
  return ['admins', '/admins/:username', toValue(args)] as const
}

export function getAdminsUsernameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.admins)[':username']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAdminsUsernameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.admins[':username'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAdminsUsername<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.admins)[':username']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$get']>>>
            >
          >,
          ReturnType<typeof getAdminsUsernameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAdminsUsernameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminsUsernameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.admins[':username'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutAdminsUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.admins)[':username']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.admins)[':username']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutAdminsUsernameMutationOptions<TError, TOnMutateResult>(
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

export function useDeleteAdminsUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteAdminsUsernameMutationOptions<TError, TOnMutateResult>(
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

export function usePutAdminsUsername2faDisable<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutAdminsUsername2faDisableMutationOptions<TError, TOnMutateResult>(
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

export function usePostAdminsUsernameForgotPassword<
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
                Awaited<ReturnType<(typeof client.admins)[':username']['forgot-password']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.admins)[':username']['forgot-password']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAdminsUsernameForgotPasswordMutationOptions<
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

export function usePostAdminsUsernameResetPassword<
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
                Awaited<ReturnType<(typeof client.admins)[':username']['reset-password']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.admins)[':username']['reset-password']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAdminsUsernameResetPasswordMutationOptions<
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

export function getUsersQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.users.$get>>,
) {
  return ['users', '/users', toValue(args)] as const
}

export function getUsersQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.users.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getUsersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.users.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useUsers<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$get>>>>>,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.users.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$get>>>>>,
          ReturnType<typeof getUsersQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.users.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostUsers<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.users.$post>>>>>,
          TError,
          InferRequestType<typeof client.users.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUsernameQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.users)[':username']['$get']>>,
) {
  return ['users', '/users/:username', toValue(args)] as const
}

export function getUsersUsernameQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.users)[':username']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getUsersUsernameQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.users[':username'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useUsersUsername<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.users)[':username']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$get']>>>
            >
          >,
          ReturnType<typeof getUsersUsernameQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getUsersUsernameQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.users[':username'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutUsersUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.users)[':username']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.users)[':username']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutUsersUsernameMutationOptions<TError, TOnMutateResult>(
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

export function useDeleteUsersUsername<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteUsersUsernameMutationOptions<TError, TOnMutateResult>(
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

export function usePutUsersUsername2faDisable<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutUsersUsername2faDisableMutationOptions<TError, TOnMutateResult>(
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

export function usePostUsersUsernameForgotPassword<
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
                Awaited<ReturnType<(typeof client.users)[':username']['forgot-password']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.users)[':username']['forgot-password']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUsersUsernameForgotPasswordMutationOptions<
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

export function usePostUsersUsernameResetPassword<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUsersUsernameResetPasswordMutationOptions<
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

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getStatusQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.status.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useStatus<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.status.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.status.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.status.$get>>>>>,
          ReturnType<typeof getStatusQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.status.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getStatusQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.status.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDumpdataQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.dumpdata.$get>>,
) {
  return ['dumpdata', '/dumpdata', toValue(args)] as const
}

export function getDumpdataQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.dumpdata.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getDumpdataQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.dumpdata.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useDumpdata<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.dumpdata.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.dumpdata.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.dumpdata.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.dumpdata.$get>>>>
          >,
          ReturnType<typeof getDumpdataQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.dumpdata.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getDumpdataQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getDumpdataQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.dumpdata.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getLoaddataQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.loaddata.$get>>,
) {
  return ['loaddata', '/loaddata', toValue(args)] as const
}

export function getLoaddataQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.loaddata.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getLoaddataQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.loaddata.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useLoaddata<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.loaddata.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$get>>>>
          >,
          ReturnType<typeof getLoaddataQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getLoaddataQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getLoaddataQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.loaddata.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostLoaddata<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.loaddata.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.loaddata.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostLoaddataMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutUserChangepwd<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.changepwd.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.user.changepwd.$put>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutUserChangepwdMutationOptions<TError, TOnMutateResult>(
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

export function getUserProfileQueryKey() {
  return ['user', '/user/profile'] as const
}

export function getUserProfileQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getUserProfileQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.user.profile.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useUserProfile<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$get>>>>
          >,
          ReturnType<typeof getUserProfileQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserProfileQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getUserProfileQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.user.profile.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutUserProfile<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.profile.$put>>>>
          >,
          TError,
          InferRequestType<typeof client.user.profile.$put>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutUserProfileMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUser2faRecoverycodesQueryKey() {
  return ['user', '/user/2fa/recoverycodes'] as const
}

export function getUser2faRecoverycodesQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getUser2faRecoverycodesQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.user['2fa'].recoverycodes.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useUser2faRecoverycodes<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['$get']>>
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
                Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['$get']>>
              >
            >
          >,
          ReturnType<typeof getUser2faRecoverycodesQueryKey>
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
          Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getUser2faRecoverycodesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getUser2faRecoverycodesQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.user['2fa'].recoverycodes.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostUser2faRecoverycodes<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUser2faRecoverycodesMutationOptions<TError, TOnMutateResult>(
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

export function getUserTotpConfigsQueryKey() {
  return ['user', '/user/totp/configs'] as const
}

export function getUserTotpConfigsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getUserTotpConfigsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.user.totp.configs.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useUserTotpConfigs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.configs.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.configs.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.configs.$get>>>
            >
          >,
          ReturnType<typeof getUserTotpConfigsQueryKey>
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.configs.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getUserTotpConfigsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getUserTotpConfigsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.user.totp.configs.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostUserTotpGenerate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.generate.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.totp.generate.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUserTotpGenerateMutationOptions<TError, TOnMutateResult>(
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

export function usePostUserTotpValidate<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.validate.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.totp.validate.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUserTotpValidateMutationOptions<TError, TOnMutateResult>(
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

export function usePostUserTotpSave<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.totp.save.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.totp.save.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUserTotpSaveMutationOptions<TError, TOnMutateResult>(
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

export function getUserSharesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.shares.$get>>,
) {
  return ['user', '/user/shares', toValue(args)] as const
}

export function getUserSharesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.shares.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getUserSharesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.user.shares.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useUserShares<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.shares.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$get>>>>
          >,
          ReturnType<typeof getUserSharesQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserSharesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getUserSharesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.user.shares.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostUserShares<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.shares.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.user.shares.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUserSharesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserSharesIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.user.shares)[':id']['$get']>>,
) {
  return ['user', '/user/shares/:id', toValue(args)] as const
}

export function getUserSharesIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.user.shares)[':id']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getUserSharesIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.user.shares[':id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useUserSharesId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.user.shares)[':id']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$get']>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$get']>>>
            >
          >,
          ReturnType<typeof getUserSharesIdQueryKey>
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getUserSharesIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getUserSharesIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.user.shares[':id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePutUserSharesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<(typeof client.user.shares)[':id']['$put']>>>
            >
          >,
          TError,
          InferRequestType<(typeof client.user.shares)[':id']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutUserSharesIdMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteUserSharesId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteUserSharesIdMutationOptions<TError, TOnMutateResult>(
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

export function usePostUserFileActionsCopy<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUserFileActionsCopyMutationOptions<TError, TOnMutateResult>(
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

export function usePostUserFileActionsMove<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUserFileActionsMoveMutationOptions<TError, TOnMutateResult>(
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

export function getUserDirsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.dirs.$get>>,
) {
  return ['user', '/user/dirs', toValue(args)] as const
}

export function getUserDirsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.dirs.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getUserDirsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.user.dirs.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useUserDirs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.dirs.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$get>>>>
          >,
          ReturnType<typeof getUserDirsQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserDirsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getUserDirsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.user.dirs.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostUserDirs<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.user.dirs.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUserDirsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteUserDirs<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$delete>>>>
          >,
          TError,
          InferRequestType<typeof client.user.dirs.$delete>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteUserDirsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePatchUserDirs<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.dirs.$patch>>>>
          >,
          TError,
          InferRequestType<typeof client.user.dirs.$patch>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchUserDirsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserFilesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.files.$get>>,
) {
  return ['user', '/user/files', toValue(args)] as const
}

export function getUserFilesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.files.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getUserFilesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.user.files.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useUserFiles<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.user.files.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$get>>>>
          >,
          ReturnType<typeof getUserFilesQueryKey>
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
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserFilesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getUserFilesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.user.files.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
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

export function usePostUserFiles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.user.files.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUserFilesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteUserFiles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$delete>>>>
          >,
          TError,
          InferRequestType<typeof client.user.files.$delete>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteUserFilesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePatchUserFiles<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.files.$patch>>>>
          >,
          TError,
          InferRequestType<typeof client.user.files.$patch>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchUserFilesMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUserFilesUpload<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.files.upload.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.files.upload.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUserFilesUploadMutationOptions<TError, TOnMutateResult>(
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

export function usePatchUserFilesMetadata<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.files.metadata.$patch>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.files.metadata.$patch>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPatchUserFilesMetadataMutationOptions<TError, TOnMutateResult>(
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

export function usePostUserStreamzip<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.user.streamzip.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.user.streamzip.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostUserStreamzipMutationOptions<TError, TOnMutateResult>(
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
