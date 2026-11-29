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

export function getAuthKey() {
  return ['auth'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getHealthcheckKey() {
  return ['healthcheck'] as const
}

export function getRepositoriesKey() {
  return ['repositories'] as const
}

export function getSetupCommPrefsKey() {
  return ['setup_comm_prefs'] as const
}

export function getSetupLakefsKey() {
  return ['setup_lakefs'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getStsKey() {
  return ['sts'] as const
}

export function getUsageReportKey() {
  return ['usage-report'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getPostSetupCommPrefsMutationKey() {
  return ['setup_comm_prefs', '/setup_comm_prefs', 'POST'] as const
}

export function getPostSetupCommPrefsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_comm_prefs.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.setup_comm_prefs.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSetupCommPrefsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.setup_comm_prefs.$post>) {
      return parseResponse(client.setup_comm_prefs.$post(args, options))
    },
  })
}

export function usePostSetupCommPrefs<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.setup_comm_prefs.$post>>>
            >
          >,
          TError,
          InferRequestType<typeof client.setup_comm_prefs.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSetupCommPrefsMutationOptions<TError, TOnMutateResult>(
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

export function getSetupLakefsQueryKey() {
  return ['setup_lakefs', '/setup_lakefs'] as const
}

export function getSetupLakefsQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getSetupLakefsQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.setup_lakefs.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useSetupLakefs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>
          >,
          ReturnType<typeof getSetupLakefsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getSetupLakefsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getSetupLakefsQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.setup_lakefs.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostSetupLakefsMutationKey() {
  return ['setup_lakefs', '/setup_lakefs', 'POST'] as const
}

export function getPostSetupLakefsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.setup_lakefs.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostSetupLakefsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.setup_lakefs.$post>) {
      return parseResponse(client.setup_lakefs.$post(args, options))
    },
  })
}

export function usePostSetupLakefs<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.setup_lakefs.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostSetupLakefsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getUserQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.user.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useUser<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
          ReturnType<typeof getUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getUserQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.user.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostAuthLoginMutationKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function getPostAuthLoginMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.login.$post>>>>>,
    TError,
    InferRequestType<typeof client.auth.login.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAuthLoginMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.auth.login.$post>) {
      return parseResponse(client.auth.login.$post(args, options))
    },
  })
}

export function usePostAuthLogin<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.login.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.auth.login.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAuthLoginMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthExternalPrincipalLoginMutationKey() {
  return ['auth', '/auth/external/principal/login', 'POST'] as const
}

export function getPostAuthExternalPrincipalLoginMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principal.login.$post>>>
      >
    >,
    TError,
    InferRequestType<typeof client.auth.external.principal.login.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAuthExternalPrincipalLoginMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.auth.external.principal.login.$post>) {
      return parseResponse(client.auth.external.principal.login.$post(args, options))
    },
  })
}

export function usePostAuthExternalPrincipalLogin<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<typeof client.auth.external.principal.login.$post>>
              >
            >
          >,
          TError,
          InferRequestType<typeof client.auth.external.principal.login.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAuthExternalPrincipalLoginMutationOptions<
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

export function getPostStsLoginMutationKey() {
  return ['sts', '/sts/login', 'POST'] as const
}

export function getPostStsLoginMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.sts.login.$post>>>>>,
    TError,
    InferRequestType<typeof client.sts.login.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostStsLoginMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.sts.login.$post>) {
      return parseResponse(client.sts.login.$post(args, options))
    },
  })
}

export function usePostStsLogin<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.sts.login.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.sts.login.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostStsLoginMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthUsersQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.users.$get>>,
) {
  return ['auth', '/auth/users', toValue(args)] as const
}

export function getAuthUsersQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.users.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthUsersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.users.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useAuthUsers<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.users.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>
          >,
          ReturnType<typeof getAuthUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getAuthUsersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthUsersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.users.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostAuthUsersMutationKey() {
  return ['auth', '/auth/users', 'POST'] as const
}

export function getPostAuthUsersMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$post>>>>>,
    TError,
    InferRequestType<typeof client.auth.users.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAuthUsersMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.auth.users.$post>) {
      return parseResponse(client.auth.users.$post(args, options))
    },
  })
}

export function usePostAuthUsers<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.auth.users.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAuthUsersMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthUsersUserIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.users)[':userId']['$get']>>,
) {
  return ['auth', '/auth/users/:userId', toValue(args)] as const
}

export function getAuthUsersUserIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.users)[':userId']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.users[':userId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthUsersUserId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.users)[':userId']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>
              >
            >
          >,
          ReturnType<typeof getAuthUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.users[':userId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteAuthUsersUserIdMutationKey() {
  return ['auth', '/auth/users/:userId', 'DELETE'] as const
}

export function getDeleteAuthUsersUserIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.users)[':userId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.auth.users)[':userId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthUsersUserIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.auth.users)[':userId']['$delete']>) {
      return parseResponse(client.auth.users[':userId'].$delete(args, options))
    },
  })
}

export function useDeleteAuthUsersUserId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.auth.users)[':userId']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.auth.users)[':userId']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteAuthUsersUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getAuthGroupsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.groups.$get>>,
) {
  return ['auth', '/auth/groups', toValue(args)] as const
}

export function getAuthGroupsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.groups.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthGroupsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.groups.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useAuthGroups<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.groups.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
          >,
          ReturnType<typeof getAuthGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getAuthGroupsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthGroupsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.groups.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostAuthGroupsMutationKey() {
  return ['auth', '/auth/groups', 'POST'] as const
}

export function getPostAuthGroupsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$post>>>>>,
    TError,
    InferRequestType<typeof client.auth.groups.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAuthGroupsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.auth.groups.$post>) {
      return parseResponse(client.auth.groups.$post(args, options))
    },
  })
}

export function usePostAuthGroups<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.auth.groups.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAuthGroupsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthGroupsGroupIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>>,
) {
  return ['auth', '/auth/groups/:groupId', toValue(args)] as const
}

export function getAuthGroupsGroupIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthGroupsGroupIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.groups[':groupId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthGroupsGroupId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>
              >
            >
          >,
          ReturnType<typeof getAuthGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
        typeof parseResponse<Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthGroupsGroupIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthGroupsGroupIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.groups[':groupId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteAuthGroupsGroupIdMutationKey() {
  return ['auth', '/auth/groups/:groupId', 'DELETE'] as const
}

export function getDeleteAuthGroupsGroupIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.auth.groups)[':groupId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthGroupsGroupIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.auth.groups)[':groupId']['$delete']>) {
      return parseResponse(client.auth.groups[':groupId'].$delete(args, options))
    },
  })
}

export function useDeleteAuthGroupsGroupId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.auth.groups)[':groupId']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteAuthGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getAuthPoliciesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.policies.$get>>,
) {
  return ['auth', '/auth/policies', toValue(args)] as const
}

export function getAuthPoliciesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.policies.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthPoliciesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.policies.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthPolicies<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.policies.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
          >,
          ReturnType<typeof getAuthPoliciesQueryKey>
        >,
        { queryKey: unknown }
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getAuthPoliciesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthPoliciesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.policies.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostAuthPoliciesMutationKey() {
  return ['auth', '/auth/policies', 'POST'] as const
}

export function getPostAuthPoliciesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.auth.policies.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostAuthPoliciesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.auth.policies.$post>) {
      return parseResponse(client.auth.policies.$post(args, options))
    },
  })
}

export function usePostAuthPolicies<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.auth.policies.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAuthPoliciesMutationOptions<TError, TOnMutateResult>(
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

export function getAuthPoliciesPolicyIdQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>>,
) {
  return ['auth', '/auth/policies/:policyId', toValue(args)] as const
}

export function getAuthPoliciesPolicyIdQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthPoliciesPolicyIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.policies[':policyId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthPoliciesPolicyId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>
              >
            >
          >,
          ReturnType<typeof getAuthPoliciesPolicyIdQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthPoliciesPolicyIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthPoliciesPolicyIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.policies[':policyId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutAuthPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/policies/:policyId', 'PUT'] as const
}

export function getPutAuthPoliciesPolicyIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.auth.policies)[':policyId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutAuthPoliciesPolicyIdMutationKey(),
    async mutationFn(args: InferRequestType<(typeof client.auth.policies)[':policyId']['$put']>) {
      return parseResponse(client.auth.policies[':policyId'].$put(args, options))
    },
  })
}

export function usePutAuthPoliciesPolicyId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$put']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.auth.policies)[':policyId']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutAuthPoliciesPolicyIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAuthPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/policies/:policyId', 'DELETE'] as const
}

export function getDeleteAuthPoliciesPolicyIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.auth.policies)[':policyId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthPoliciesPolicyIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.auth.policies)[':policyId']['$delete']>,
    ) {
      return parseResponse(client.auth.policies[':policyId'].$delete(args, options))
    },
  })
}

export function useDeleteAuthPoliciesPolicyId<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.auth.policies)[':policyId']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteAuthPoliciesPolicyIdMutationOptions<TError, TOnMutateResult>(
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

export function getAuthGroupsGroupIdMembersQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>
  >,
) {
  return ['auth', '/auth/groups/:groupId/members', toValue(args)] as const
}

export function getAuthGroupsGroupIdMembersQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthGroupsGroupIdMembersQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.groups[':groupId'].members.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthGroupsGroupIdMembers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members']['$get']>>
              >
            >
          >,
          ReturnType<typeof getAuthGroupsGroupIdMembersQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthGroupsGroupIdMembersQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthGroupsGroupIdMembersQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.groups[':groupId'].members.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutAuthGroupsGroupIdMembersUserIdMutationKey() {
  return ['auth', '/auth/groups/:groupId/members/:userId', 'PUT'] as const
}

export function getPutAuthGroupsGroupIdMembersUserIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutAuthGroupsGroupIdMembersUserIdMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$put']>,
    ) {
      return parseResponse(client.auth.groups[':groupId'].members[':userId'].$put(args, options))
    },
  })
}

export function usePutAuthGroupsGroupIdMembersUserId<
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
                  ReturnType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutAuthGroupsGroupIdMembersUserIdMutationOptions<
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

export function getDeleteAuthGroupsGroupIdMembersUserIdMutationKey() {
  return ['auth', '/auth/groups/:groupId/members/:userId', 'DELETE'] as const
}

export function getDeleteAuthGroupsGroupIdMembersUserIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthGroupsGroupIdMembersUserIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.auth.groups)[':groupId']['members'][':userId']['$delete']
      >,
    ) {
      return parseResponse(client.auth.groups[':groupId'].members[':userId'].$delete(args, options))
    },
  })
}

export function useDeleteAuthGroupsGroupIdMembersUserId<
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
                      (typeof client.auth.groups)[':groupId']['members'][':userId']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.auth.groups)[':groupId']['members'][':userId']['$delete']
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
  const mutationDefaults = getDeleteAuthGroupsGroupIdMembersUserIdMutationOptions<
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

export function getAuthUsersUserIdCredentialsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>
  >,
) {
  return ['auth', '/auth/users/:userId/credentials', toValue(args)] as const
}

export function getAuthUsersUserIdCredentialsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdCredentialsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.users[':userId'].credentials.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthUsersUserIdCredentials<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$get']>>
              >
            >
          >,
          ReturnType<typeof getAuthUsersUserIdCredentialsQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdCredentialsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdCredentialsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.users[':userId'].credentials.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostAuthUsersUserIdCredentialsMutationKey() {
  return ['auth', '/auth/users/:userId/credentials', 'POST'] as const
}

export function getPostAuthUsersUserIdCredentialsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostAuthUsersUserIdCredentialsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$post']>,
    ) {
      return parseResponse(client.auth.users[':userId'].credentials.$post(args, options))
    },
  })
}

export function usePostAuthUsersUserIdCredentials<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostAuthUsersUserIdCredentialsMutationOptions<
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

export function getAuthUsersUserIdCredentialsAccessKeyIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']>
  >,
) {
  return ['auth', '/auth/users/:userId/credentials/:accessKeyId', toValue(args)] as const
}

export function getAuthUsersUserIdCredentialsAccessKeyIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdCredentialsAccessKeyIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.users[':userId'].credentials[':accessKeyId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthUsersUserIdCredentialsAccessKeyId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']>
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
                    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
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
                    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getAuthUsersUserIdCredentialsAccessKeyIdQueryKey>
        >,
        { queryKey: unknown }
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
            ReturnType<(typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdCredentialsAccessKeyIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdCredentialsAccessKeyIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.users[':userId'].credentials[':accessKeyId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteAuthUsersUserIdCredentialsAccessKeyIdMutationKey() {
  return ['auth', '/auth/users/:userId/credentials/:accessKeyId', 'DELETE'] as const
}

export function getDeleteAuthUsersUserIdCredentialsAccessKeyIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthUsersUserIdCredentialsAccessKeyIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$delete']
      >,
    ) {
      return parseResponse(
        client.auth.users[':userId'].credentials[':accessKeyId'].$delete(args, options),
      )
    },
  })
}

export function useDeleteAuthUsersUserIdCredentialsAccessKeyId<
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
                      (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$delete']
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
  const mutationDefaults = getDeleteAuthUsersUserIdCredentialsAccessKeyIdMutationOptions<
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

export function getAuthUsersUserIdGroupsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>>,
) {
  return ['auth', '/auth/users/:userId/groups', toValue(args)] as const
}

export function getAuthUsersUserIdGroupsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdGroupsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.users[':userId'].groups.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthUsersUserIdGroups<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.users)[':userId']['groups']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.users)[':userId']['groups']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.users)[':userId']['groups']['$get']>>
              >
            >
          >,
          ReturnType<typeof getAuthUsersUserIdGroupsQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.auth.users)[':userId']['groups']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdGroupsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdGroupsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.users[':userId'].groups.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getAuthUsersUserIdPoliciesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>
  >,
) {
  return ['auth', '/auth/users/:userId/policies', toValue(args)] as const
}

export function getAuthUsersUserIdPoliciesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdPoliciesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.users[':userId'].policies.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthUsersUserIdPolicies<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.users)[':userId']['policies']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.users)[':userId']['policies']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.users)[':userId']['policies']['$get']>>
              >
            >
          >,
          ReturnType<typeof getAuthUsersUserIdPoliciesQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.auth.users)[':userId']['policies']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdPoliciesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdPoliciesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.users[':userId'].policies.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutAuthUsersUserIdPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/users/:userId/policies/:policyId', 'PUT'] as const
}

export function getPutAuthUsersUserIdPoliciesPolicyIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutAuthUsersUserIdPoliciesPolicyIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.auth.users)[':userId']['policies'][':policyId']['$put']
      >,
    ) {
      return parseResponse(client.auth.users[':userId'].policies[':policyId'].$put(args, options))
    },
  })
}

export function usePutAuthUsersUserIdPoliciesPolicyId<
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
                  ReturnType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutAuthUsersUserIdPoliciesPolicyIdMutationOptions<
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

export function getDeleteAuthUsersUserIdPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/users/:userId/policies/:policyId', 'DELETE'] as const
}

export function getDeleteAuthUsersUserIdPoliciesPolicyIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthUsersUserIdPoliciesPolicyIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.auth.users)[':userId']['policies'][':policyId']['$delete']
      >,
    ) {
      return parseResponse(
        client.auth.users[':userId'].policies[':policyId'].$delete(args, options),
      )
    },
  })
}

export function useDeleteAuthUsersUserIdPoliciesPolicyId<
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
                      (typeof client.auth.users)[':userId']['policies'][':policyId']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.auth.users)[':userId']['policies'][':policyId']['$delete']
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
  const mutationDefaults = getDeleteAuthUsersUserIdPoliciesPolicyIdMutationOptions<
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

export function getPostAuthUsersUserIdExternalPrincipalsMutationKey() {
  return ['auth', '/auth/users/:userId/external/principals', 'POST'] as const
}

export function getPostAuthUsersUserIdExternalPrincipalsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.auth.users)[':userId']['external']['principals']['$post']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.auth.users)[':userId']['external']['principals']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostAuthUsersUserIdExternalPrincipalsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.auth.users)[':userId']['external']['principals']['$post']
      >,
    ) {
      return parseResponse(client.auth.users[':userId'].external.principals.$post(args, options))
    },
  })
}

export function usePostAuthUsersUserIdExternalPrincipals<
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
                    (typeof client.auth.users)[':userId']['external']['principals']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.auth.users)[':userId']['external']['principals']['$post']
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
  const mutationDefaults = getPostAuthUsersUserIdExternalPrincipalsMutationOptions<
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

export function getDeleteAuthUsersUserIdExternalPrincipalsMutationKey() {
  return ['auth', '/auth/users/:userId/external/principals', 'DELETE'] as const
}

export function getDeleteAuthUsersUserIdExternalPrincipalsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.auth.users)[':userId']['external']['principals']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.auth.users)[':userId']['external']['principals']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthUsersUserIdExternalPrincipalsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.auth.users)[':userId']['external']['principals']['$delete']
      >,
    ) {
      return parseResponse(client.auth.users[':userId'].external.principals.$delete(args, options))
    },
  })
}

export function useDeleteAuthUsersUserIdExternalPrincipals<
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
                      (typeof client.auth.users)[':userId']['external']['principals']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.auth.users)[':userId']['external']['principals']['$delete']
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
  const mutationDefaults = getDeleteAuthUsersUserIdExternalPrincipalsMutationOptions<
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

export function getAuthUsersUserIdExternalPrincipalsLsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']>
  >,
) {
  return ['auth', '/auth/users/:userId/external/principals/ls', toValue(args)] as const
}

export function getAuthUsersUserIdExternalPrincipalsLsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdExternalPrincipalsLsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.users[':userId'].external.principals.ls.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthUsersUserIdExternalPrincipalsLs<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']>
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
                    (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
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
                    (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getAuthUsersUserIdExternalPrincipalsLsQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdExternalPrincipalsLsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdExternalPrincipalsLsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.users[':userId'].external.principals.ls.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getAuthExternalPrincipalsQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.external.principals.$get>>,
) {
  return ['auth', '/auth/external/principals', toValue(args)] as const
}

export function getAuthExternalPrincipalsQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.external.principals.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthExternalPrincipalsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.external.principals.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthExternalPrincipals<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.auth.external.principals.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
            >
          >,
          ReturnType<typeof getAuthExternalPrincipalsQueryKey>
        >,
        { queryKey: unknown }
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
        typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthExternalPrincipalsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthExternalPrincipalsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.external.principals.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getAuthGroupsGroupIdPoliciesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>
  >,
) {
  return ['auth', '/auth/groups/:groupId/policies', toValue(args)] as const
}

export function getAuthGroupsGroupIdPoliciesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getAuthGroupsGroupIdPoliciesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.auth.groups[':groupId'].policies.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useAuthGroupsGroupIdPolicies<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['policies']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['policies']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['policies']['$get']>>
              >
            >
          >,
          ReturnType<typeof getAuthGroupsGroupIdPoliciesQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['policies']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthGroupsGroupIdPoliciesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthGroupsGroupIdPoliciesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.auth.groups[':groupId'].policies.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutAuthGroupsGroupIdPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/groups/:groupId/policies/:policyId', 'PUT'] as const
}

export function getPutAuthGroupsGroupIdPoliciesPolicyIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.auth.groups)[':groupId']['policies'][':policyId']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.auth.groups)[':groupId']['policies'][':policyId']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutAuthGroupsGroupIdPoliciesPolicyIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.auth.groups)[':groupId']['policies'][':policyId']['$put']
      >,
    ) {
      return parseResponse(client.auth.groups[':groupId'].policies[':policyId'].$put(args, options))
    },
  })
}

export function usePutAuthGroupsGroupIdPoliciesPolicyId<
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
                    (typeof client.auth.groups)[':groupId']['policies'][':policyId']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.auth.groups)[':groupId']['policies'][':policyId']['$put']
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
  const mutationDefaults = getPutAuthGroupsGroupIdPoliciesPolicyIdMutationOptions<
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

export function getDeleteAuthGroupsGroupIdPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/groups/:groupId/policies/:policyId', 'DELETE'] as const
}

export function getDeleteAuthGroupsGroupIdPoliciesPolicyIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.auth.groups)[':groupId']['policies'][':policyId']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.auth.groups)[':groupId']['policies'][':policyId']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthGroupsGroupIdPoliciesPolicyIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.auth.groups)[':groupId']['policies'][':policyId']['$delete']
      >,
    ) {
      return parseResponse(
        client.auth.groups[':groupId'].policies[':policyId'].$delete(args, options),
      )
    },
  })
}

export function useDeleteAuthGroupsGroupIdPoliciesPolicyId<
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
                      (typeof client.auth.groups)[':groupId']['policies'][':policyId']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.auth.groups)[':groupId']['policies'][':policyId']['$delete']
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
  const mutationDefaults = getDeleteAuthGroupsGroupIdPoliciesPolicyIdMutationOptions<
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

export function getRepositoriesQueryKey(
  args: MaybeRefOrGetter<InferRequestType<typeof client.repositories.$get>>,
) {
  return ['repositories', '/repositories', toValue(args)] as const
}

export function getRepositoriesQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<typeof client.repositories.$get>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useRepositories<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<typeof client.repositories.$get>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
          >,
          ReturnType<typeof getRepositoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getRepositoriesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesMutationKey() {
  return ['repositories', '/repositories', 'POST'] as const
}

export function getPostRepositoriesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$post>>>>
    >,
    TError,
    InferRequestType<typeof client.repositories.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.repositories.$post>) {
      return parseResponse(client.repositories.$post(args, options))
    },
  })
}

export function usePostRepositories<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$post>>>>
          >,
          TError,
          InferRequestType<typeof client.repositories.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostRepositoriesMutationOptions<TError, TOnMutateResult>(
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

export function getRepositoriesRepositoryQueryKey(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.repositories)[':repository']['$get']>>,
) {
  return ['repositories', '/repositories/:repository', toValue(args)] as const
}

export function getRepositoriesRepositoryQueryOptions(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.repositories)[':repository']['$get']>>,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepository<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<InferRequestType<(typeof client.repositories)[':repository']['$get']>>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteRepositoriesRepositoryMutationKey() {
  return ['repositories', '/repositories/:repository', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['$delete']>,
    ) {
      return parseResponse(client.repositories[':repository'].$delete(args, options))
    },
  })
}

export function useDeleteRepositoriesRepository<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<
                typeof parseResponse<
                  Awaited<ReturnType<(typeof client.repositories)[':repository']['$delete']>>
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteRepositoriesRepositoryMutationOptions<TError, TOnMutateResult>(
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

export function getRepositoriesRepositoryMetadataQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/metadata', toValue(args)] as const
}

export function getRepositoriesRepositoryMetadataQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryMetadataQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].metadata.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryMetadata<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$get']>>
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryMetadataQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryMetadataQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryMetadataQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].metadata.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryMetadataMutationKey() {
  return ['repositories', '/repositories/:repository/metadata', 'POST'] as const
}

export function getPostRepositoriesRepositoryMetadataMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['metadata']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryMetadataMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$post']>,
    ) {
      return parseResponse(client.repositories[':repository'].metadata.$post(args, options))
    },
  })
}

export function usePostRepositoriesRepositoryMetadata<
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
                    ReturnType<(typeof client.repositories)[':repository']['metadata']['$post']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['metadata']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryMetadataMutationOptions<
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

export function getDeleteRepositoriesRepositoryMetadataMutationKey() {
  return ['repositories', '/repositories/:repository/metadata', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryMetadataMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$delete']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['metadata']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryMetadataMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$delete']>,
    ) {
      return parseResponse(client.repositories[':repository'].metadata.$delete(args, options))
    },
  })
}

export function useDeleteRepositoriesRepositoryMetadata<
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
                    ReturnType<(typeof client.repositories)[':repository']['metadata']['$delete']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['metadata']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteRepositoriesRepositoryMetadataMutationOptions<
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

export function getRepositoriesRepositorySettingsGcRulesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['settings']['gc_rules']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/settings/gc_rules', toValue(args)] as const
}

export function getRepositoriesRepositorySettingsGcRulesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['settings']['gc_rules']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositorySettingsGcRulesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].settings.gc_rules.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositorySettingsGcRules<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.repositories)[':repository']['settings']['gc_rules']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['settings']['gc_rules']['$get']>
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
                    (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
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
                    (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositorySettingsGcRulesQueryKey>
        >,
        { queryKey: unknown }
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
            ReturnType<(typeof client.repositories)[':repository']['settings']['gc_rules']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositorySettingsGcRulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositorySettingsGcRulesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].settings.gc_rules.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositorySettingsGcRulesMutationKey() {
  return ['repositories', '/repositories/:repository/settings/gc_rules', 'PUT'] as const
}

export function getPutRepositoriesRepositorySettingsGcRulesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['settings']['gc_rules']['$put']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['settings']['gc_rules']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositorySettingsGcRulesMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['settings']['gc_rules']['$put']
      >,
    ) {
      return parseResponse(client.repositories[':repository'].settings.gc_rules.$put(args, options))
    },
  })
}

export function usePutRepositoriesRepositorySettingsGcRules<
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
                      (typeof client.repositories)[':repository']['settings']['gc_rules']['$put']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['settings']['gc_rules']['$put']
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
  const mutationDefaults = getPutRepositoriesRepositorySettingsGcRulesMutationOptions<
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

export function getDeleteRepositoriesRepositorySettingsGcRulesMutationKey() {
  return ['repositories', '/repositories/:repository/settings/gc_rules', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositorySettingsGcRulesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['settings']['gc_rules']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['settings']['gc_rules']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositorySettingsGcRulesMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['settings']['gc_rules']['$delete']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].settings.gc_rules.$delete(args, options),
      )
    },
  })
}

export function useDeleteRepositoriesRepositorySettingsGcRules<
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
                      (typeof client.repositories)[':repository']['settings']['gc_rules']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['settings']['gc_rules']['$delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositorySettingsGcRulesMutationOptions<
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

export function getRepositoriesRepositorySettingsBranchProtectionQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/settings/branch_protection',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositorySettingsBranchProtectionQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositorySettingsBranchProtectionQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].settings.branch_protection.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositorySettingsBranchProtection<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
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
                    (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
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
                    (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositorySettingsBranchProtectionQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositorySettingsBranchProtectionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositorySettingsBranchProtectionQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].settings.branch_protection.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositorySettingsBranchProtectionMutationKey() {
  return ['repositories', '/repositories/:repository/settings/branch_protection', 'PUT'] as const
}

export function getPutRepositoriesRepositorySettingsBranchProtectionMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['settings']['branch_protection']['$put']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['settings']['branch_protection']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositorySettingsBranchProtectionMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['settings']['branch_protection']['$put']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].settings.branch_protection.$put(args, options),
      )
    },
  })
}

export function usePutRepositoriesRepositorySettingsBranchProtection<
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
                      (typeof client.repositories)[':repository']['settings']['branch_protection']['$put']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['settings']['branch_protection']['$put']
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
  const mutationDefaults = getPutRepositoriesRepositorySettingsBranchProtectionMutationOptions<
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

export function getPutRepositoriesRepositoryRefsDumpMutationKey() {
  return ['repositories', '/repositories/:repository/refs/dump', 'PUT'] as const
}

export function getPutRepositoriesRepositoryRefsDumpMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['refs']['dump']['$put']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['refs']['dump']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryRefsDumpMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['refs']['dump']['$put']>,
    ) {
      return parseResponse(client.repositories[':repository'].refs.dump.$put(args, options))
    },
  })
}

export function usePutRepositoriesRepositoryRefsDump<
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
                  ReturnType<(typeof client.repositories)[':repository']['refs']['dump']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['refs']['dump']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutRepositoriesRepositoryRefsDumpMutationOptions<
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

export function getPutRepositoriesRepositoryRefsRestoreMutationKey() {
  return ['repositories', '/repositories/:repository/refs/restore', 'PUT'] as const
}

export function getPutRepositoriesRepositoryRefsRestoreMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<(typeof client.repositories)[':repository']['refs']['restore']['$put']>
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['refs']['restore']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryRefsRestoreMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['refs']['restore']['$put']
      >,
    ) {
      return parseResponse(client.repositories[':repository'].refs.restore.$put(args, options))
    },
  })
}

export function usePutRepositoriesRepositoryRefsRestore<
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
                  ReturnType<(typeof client.repositories)[':repository']['refs']['restore']['$put']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['refs']['restore']['$put']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPutRepositoriesRepositoryRefsRestoreMutationOptions<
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

export function getRepositoriesRepositoryDumpQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/dump', toValue(args)] as const
}

export function getRepositoriesRepositoryDumpQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryDumpQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].dump.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryDump<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$get']>>
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryDumpQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryDumpQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryDumpQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].dump.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryDumpMutationKey() {
  return ['repositories', '/repositories/:repository/dump', 'POST'] as const
}

export function getPostRepositoriesRepositoryDumpMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['dump']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryDumpMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['dump']['$post']>,
    ) {
      return parseResponse(client.repositories[':repository'].dump.$post(args, options))
    },
  })
}

export function usePostRepositoriesRepositoryDump<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['dump']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryDumpMutationOptions<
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

export function getRepositoriesRepositoryRestoreQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/restore', toValue(args)] as const
}

export function getRepositoriesRepositoryRestoreQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryRestoreQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].restore.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryRestore<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$get']>>
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryRestoreQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRestoreQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryRestoreQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].restore.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryRestoreMutationKey() {
  return ['repositories', '/repositories/:repository/restore', 'POST'] as const
}

export function getPostRepositoriesRepositoryRestoreMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['restore']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryRestoreMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['restore']['$post']>,
    ) {
      return parseResponse(client.repositories[':repository'].restore.$post(args, options))
    },
  })
}

export function usePostRepositoriesRepositoryRestore<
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
                Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['restore']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryRestoreMutationOptions<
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

export function getRepositoriesRepositoryTagsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/tags', toValue(args)] as const
}

export function getRepositoriesRepositoryTagsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryTagsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].tags.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryTags<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$get']>>
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryTagsQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryTagsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryTagsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].tags.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryTagsMutationKey() {
  return ['repositories', '/repositories/:repository/tags', 'POST'] as const
}

export function getPostRepositoriesRepositoryTagsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['tags']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryTagsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['tags']['$post']>,
    ) {
      return parseResponse(client.repositories[':repository'].tags.$post(args, options))
    },
  })
}

export function usePostRepositoriesRepositoryTags<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['tags']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryTagsMutationOptions<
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

export function getRepositoriesRepositoryTagsTagQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/tags/:tag', toValue(args)] as const
}

export function getRepositoriesRepositoryTagsTagQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryTagsTagQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].tags[':tag'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryTagsTag<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>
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
                  ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryTagsTagQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryTagsTagQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryTagsTagQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].tags[':tag'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getDeleteRepositoriesRepositoryTagsTagMutationKey() {
  return ['repositories', '/repositories/:repository/tags/:tag', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryTagsTagMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryTagsTagMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['tags'][':tag']['$delete']
      >,
    ) {
      return parseResponse(client.repositories[':repository'].tags[':tag'].$delete(args, options))
    },
  })
}

export function useDeleteRepositoriesRepositoryTagsTag<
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
                      (typeof client.repositories)[':repository']['tags'][':tag']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteRepositoriesRepositoryTagsTagMutationOptions<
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

export function getRepositoriesRepositoryBranchesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/branches', toValue(args)] as const
}

export function getRepositoriesRepositoryBranchesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].branches.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryBranches<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$get']>>
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryBranchesQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].branches.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryBranchesMutationKey() {
  return ['repositories', '/repositories/:repository/branches', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['branches']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['branches']['$post']>,
    ) {
      return parseResponse(client.repositories[':repository'].branches.$post(args, options))
    },
  })
}

export function usePostRepositoriesRepositoryBranches<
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
                  ReturnType<(typeof client.repositories)[':repository']['branches']['$post']>
                >
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['branches']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryBranchesMutationOptions<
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

export function getRepositoriesRepositoryRefsRefCommitsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/refs/:ref/commits', toValue(args)] as const
}

export function getRepositoriesRepositoryRefsRefCommitsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryRefsRefCommitsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].commits.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryRefsRefCommits<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']>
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryRefsRefCommitsQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsRefCommitsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryRefsRefCommitsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].refs[':ref'].commits.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryBranchesBranchCommitsMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/commits', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesBranchCommitsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['commits']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['commits']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchCommitsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['commits']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].commits.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchCommits<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['commits']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['commits']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchCommitsMutationOptions<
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

export function getPostRepositoriesRepositoryCommitsMutationKey() {
  return ['repositories', '/repositories/:repository/commits', 'POST'] as const
}

export function getPostRepositoriesRepositoryCommitsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['commits']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['commits']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryCommitsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['commits']['$post']>,
    ) {
      return parseResponse(client.repositories[':repository'].commits.$post(args, options))
    },
  })
}

export function usePostRepositoriesRepositoryCommits<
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
                    ReturnType<(typeof client.repositories)[':repository']['commits']['$post']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['commits']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryCommitsMutationOptions<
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

export function getRepositoriesRepositoryBranchesBranchQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['branches'][':branch']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/branches/:branch', toValue(args)] as const
}

export function getRepositoriesRepositoryBranchesBranchQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['branches'][':branch']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchesBranchQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryBranchesBranch<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.repositories)[':repository']['branches'][':branch']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['branches'][':branch']['$get']>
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['$get']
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryBranchesBranchQueryKey>
        >,
        { queryKey: unknown }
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
            ReturnType<(typeof client.repositories)[':repository']['branches'][':branch']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesBranchQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchesBranchQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].branches[':branch'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositoryBranchesBranchMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch', 'PUT'] as const
}

export function getPutRepositoriesRepositoryBranchesBranchMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['branches'][':branch']['$put']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['branches'][':branch']['$put']>,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['$put']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].$put(args, options),
      )
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranch<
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
                      (typeof client.repositories)[':repository']['branches'][':branch']['$put']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['$put']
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
  const mutationDefaults = getPutRepositoriesRepositoryBranchesBranchMutationOptions<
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

export function getDeleteRepositoriesRepositoryBranchesBranchMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryBranchesBranchMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['branches'][':branch']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['branches'][':branch']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryBranchesBranchMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['$delete']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].$delete(args, options),
      )
    },
  })
}

export function useDeleteRepositoriesRepositoryBranchesBranch<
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
                      (typeof client.repositories)[':repository']['branches'][':branch']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['$delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositoryBranchesBranchMutationOptions<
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

export function getPutRepositoriesRepositoryBranchesBranchHardResetMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/hard_reset', 'PUT'] as const
}

export function getPutRepositoriesRepositoryBranchesBranchHardResetMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['branches'][':branch']['hard_reset']['$put']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['hard_reset']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchHardResetMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['hard_reset']['$put']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].hard_reset.$put(args, options),
      )
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchHardReset<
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
                      (typeof client.repositories)[':repository']['branches'][':branch']['hard_reset']['$put']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['hard_reset']['$put']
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
  const mutationDefaults = getPutRepositoriesRepositoryBranchesBranchHardResetMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchRevertMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/revert', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesBranchRevertMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['branches'][':branch']['revert']['$post']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['revert']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchRevertMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['revert']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].revert.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchRevert<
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
                      (typeof client.repositories)[':repository']['branches'][':branch']['revert']['$post']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['revert']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchRevertMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchCherryPickMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/cherry-pick', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesBranchCherryPickMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['cherry-pick']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['cherry-pick']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchCherryPickMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['cherry-pick']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch']['cherry-pick'].$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchCherryPick<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['cherry-pick']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['cherry-pick']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchCherryPickMutationOptions<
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

export function getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey(args),
    ),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].refs[':sourceRef'].merge[':destinationBranch'].$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].refs[':sourceRef'].merge[':destinationBranch'].$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchMutationKey() {
  return [
    'repositories',
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    'POST',
  ] as const
}

export function getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].refs[':sourceRef'].merge[':destinationBranch'].$post(
          args,
          options,
        ),
      )
    },
  })
}

export function usePostRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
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
                    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$post']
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
    getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchMutationOptions<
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

export function getRepositoriesRepositoryBranchesBranchDiffQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
    >
  >,
) {
  return ['repositories', '/repositories/:repository/branches/:branch/diff', toValue(args)] as const
}

export function getRepositoriesRepositoryBranchesBranchDiffQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchesBranchDiffQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].diff.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryBranchesBranchDiff<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryBranchesBranchDiffQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesBranchDiffQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchesBranchDiffQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].branches[':branch'].diff.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/refs/:leftRef/diff/:rightRef',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].refs[':leftRef'].diff[':rightRef'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryRefsLeftRefDiffRightRef<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].refs[':leftRef'].diff[':rightRef'].$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryCommitsCommitIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['commits'][':commitId']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/commits/:commitId', toValue(args)] as const
}

export function getRepositoriesRepositoryCommitsCommitIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['commits'][':commitId']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryCommitsCommitIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].commits[':commitId'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryCommitsCommitId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.repositories)[':repository']['commits'][':commitId']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['commits'][':commitId']['$get']>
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
                    (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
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
                    (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryCommitsCommitIdQueryKey>
        >,
        { queryKey: unknown }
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
            ReturnType<(typeof client.repositories)[':repository']['commits'][':commitId']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryCommitsCommitIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryCommitsCommitIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].commits[':commitId'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsRefObjectsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']>
  >,
) {
  const { header: _, ...keyArgs } = toValue(args)
  return ['repositories', '/repositories/:repository/refs/:ref/objects', keyArgs] as const
}

export function getRepositoriesRepositoryRefsRefObjectsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryRefsRefObjectsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].objects.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryRefsRefObjects<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']>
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryRefsRefObjectsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].refs[':ref'].objects.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getHeadRepositoriesRepositoryRefsRefObjectsMutationKey() {
  return ['repositories', '/repositories/:repository/refs/:ref/objects', 'HEAD'] as const
}

export function getHeadRepositoriesRepositoryRefsRefObjectsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$head']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$head']
    >,
    TOnMutateResult
  >({
    mutationKey: getHeadRepositoriesRepositoryRefsRefObjectsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$head']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].objects.$head(args, options),
      )
    },
  })
}

export function useHeadRepositoriesRepositoryRefsRefObjects<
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$head']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$head']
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
  const mutationDefaults = getHeadRepositoriesRepositoryRefsRefObjectsMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchStagingPmpuMutationKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/pmpu',
    'POST',
  ] as const
}

export function getPostRepositoriesRepositoryBranchesBranchStagingPmpuMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchStagingPmpuMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].staging.pmpu.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchStagingPmpu<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchStagingPmpuMutationOptions<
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

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    'PUT',
  ] as const
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$put']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].$put(
          args,
          options,
        ),
      )
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadId<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$put']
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
    getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationOptions<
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

export function getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$delete']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].$delete(
          args,
          options,
        ),
      )
    },
  })
}

export function useDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId<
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
                      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['$delete']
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
    getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationOptions<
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

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberMutationKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber',
    'PUT',
  ] as const
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['$put']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].parts[
          ':partNumber'
        ].$put(args, options),
      )
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['$put']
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
    getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberMutationOptions<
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

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyMutationKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber/copy',
    'PUT',
  ] as const
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['copy']['$put']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['copy']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['copy']['$put']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].staging.pmpu[':uploadId'].parts[
          ':partNumber'
        ].copy.$put(args, options),
      )
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy<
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
                      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['copy']['$put']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['pmpu'][':uploadId']['parts'][':partNumber']['copy']['$put']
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
    getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyMutationOptions<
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

export function getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/backing',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchStagingBackingQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].staging.backing.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryBranchesBranchStagingBacking<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].branches[':branch'].staging.backing.$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositoryBranchesBranchStagingBackingMutationKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/backing',
    'PUT',
  ] as const
}

export function getPutRepositoriesRepositoryBranchesBranchStagingBackingMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchStagingBackingMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$put']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].staging.backing.$put(args, options),
      )
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchStagingBacking<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$put']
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
  const mutationDefaults = getPutRepositoriesRepositoryBranchesBranchStagingBackingMutationOptions<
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

export function getRepositoriesRepositoryBranchesBranchImportQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/import',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchImportQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchesBranchImportQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].import.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryBranchesBranchImport<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryBranchesBranchImportQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesBranchImportQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchesBranchImportQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].branches[':branch'].import.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryBranchesBranchImportMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/import', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesBranchImportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['import']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['import']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchImportMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['import']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].import.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchImport<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['import']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchImportMutationOptions<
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

export function getDeleteRepositoriesRepositoryBranchesBranchImportMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/import', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryBranchesBranchImportMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['branches'][':branch']['import']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['import']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryBranchesBranchImportMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['import']['$delete']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].import.$delete(args, options),
      )
    },
  })
}

export function useDeleteRepositoriesRepositoryBranchesBranchImport<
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
                      (typeof client.repositories)[':repository']['branches'][':branch']['import']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['import']['$delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositoryBranchesBranchImportMutationOptions<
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

export function getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/objects/stage_allowed',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey(args),
    ),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].objects.stage_allowed.$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useRepositoriesRepositoryBranchesBranchObjectsStageAllowed<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].branches[':branch'].objects.stage_allowed.$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/objects', 'PUT'] as const
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchObjectsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$put']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].objects.$put(args, options),
      )
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchObjects<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$put']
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
  const mutationDefaults = getPutRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchObjectsMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/objects', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchObjectsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].objects.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchObjects<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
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

export function getDeleteRepositoriesRepositoryBranchesBranchObjectsMutationKey() {
  return ['repositories', '/repositories/:repository/branches/:branch/objects', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$delete']
    >,
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryBranchesBranchObjectsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$delete']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].objects.$delete(args, options),
      )
    },
  })
}

export function useDeleteRepositoriesRepositoryBranchesBranchObjects<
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
                      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['$delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchObjectsDeleteMutationKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/objects/delete',
    'POST',
  ] as const
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsDeleteMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['objects']['delete']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['delete']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchObjectsDeleteMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['objects']['delete']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].objects.delete.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchObjectsDelete<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['delete']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['delete']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchObjectsDeleteMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchObjectsCopyMutationKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/objects/copy',
    'POST',
  ] as const
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsCopyMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['objects']['copy']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['copy']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchObjectsCopyMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['objects']['copy']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].objects.copy.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchObjectsCopy<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['copy']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['copy']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchObjectsCopyMutationOptions<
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

export function getRepositoriesRepositoryRefsRefObjectsStatQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/refs/:ref/objects/stat',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsStatQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryRefsRefObjectsStatQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].objects.stat.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryRefsRefObjectsStat<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsStatQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsStatQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryRefsRefObjectsStatQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].refs[':ref'].objects.stat.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataMutationKey() {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/objects/stat/user_metadata',
    'PUT',
  ] as const
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stat']['user_metadata']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stat']['user_metadata']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stat']['user_metadata']['$put']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].objects.stat.user_metadata.$put(
          args,
          options,
        ),
      )
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata<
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
                    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stat']['user_metadata']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stat']['user_metadata']['$put']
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
    getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataMutationOptions<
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

export function getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/refs/:ref/objects/underlyingProperties',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey(args),
    ),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].objects.underlyingProperties.$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useRepositoriesRepositoryRefsRefObjectsUnderlyingProperties<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].refs[':ref'].objects.underlyingProperties.$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsRefObjectsLsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
    >
  >,
) {
  return ['repositories', '/repositories/:repository/refs/:ref/objects/ls', toValue(args)] as const
}

export function getRepositoriesRepositoryRefsRefObjectsLsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryRefsRefObjectsLsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].objects.ls.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryRefsRefObjectsLs<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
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
                    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsLsQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsLsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryRefsRefObjectsLsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].refs[':ref'].objects.ls.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryRefsBranchSymlinkMutationKey() {
  return ['repositories', '/repositories/:repository/refs/:branch/symlink', 'POST'] as const
}

export function getPostRepositoriesRepositoryRefsBranchSymlinkMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['refs'][':branch']['symlink']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['refs'][':branch']['symlink']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryRefsBranchSymlinkMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['refs'][':branch']['symlink']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].refs[':branch'].symlink.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryRefsBranchSymlink<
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
                    (typeof client.repositories)[':repository']['refs'][':branch']['symlink']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['refs'][':branch']['symlink']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryRefsBranchSymlinkMutationOptions<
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

export function getRepositoriesRepositoryActionsRunsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/actions/runs', toValue(args)] as const
}

export function getRepositoriesRepositoryActionsRunsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryActionsRunsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].actions.runs.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryActionsRuns<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>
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
                  ReturnType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryActionsRunsQueryKey>
        >,
        { queryKey: unknown }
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
            ReturnType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryActionsRunsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryActionsRunsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].actions.runs.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
    >
  >,
) {
  return ['repositories', '/repositories/:repository/actions/runs/:run_id', toValue(args)] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryActionsRunsRunIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].actions.runs[':run_id'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryActionsRunsRunId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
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
                    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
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
                    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryActionsRunsRunIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].actions.runs[':run_id'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/actions/runs/:run_id/hooks',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].actions.runs[':run_id'].hooks.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryActionsRunsRunIdHooks<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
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
                    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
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
                    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].actions.runs[':run_id'].hooks.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/actions/runs/:run_id/hooks/:hook_run_id/output',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey(args),
    ),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].actions.runs[':run_id'].hooks[
          ':hook_run_id'
        ].output.$get(toValue(args), { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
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
                    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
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
                    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey(args),
      ),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].actions.runs[':run_id'].hooks[
            ':hook_run_id'
          ].output.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/metadata/object/:type/:object_id',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].metadata.object[':type'][':object_id'].$get(
          toValue(args),
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  }
}

export function useRepositoriesRepositoryMetadataObjectTypeObjectId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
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
                    (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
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
                    (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].metadata.object[':type'][':object_id'].$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/metadata/meta_range/:meta_range',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].metadata.meta_range[':meta_range'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryMetadataMetaRangeMetaRange<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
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
                    (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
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
                    (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].metadata.meta_range[':meta_range'].$get(
            toValue(args),
            { ...clientOptions, init: { ...clientOptions?.init, signal } },
          ),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataRangeRangeQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
    >
  >,
) {
  return ['repositories', '/repositories/:repository/metadata/range/:range', toValue(args)] as const
}

export function getRepositoriesRepositoryMetadataRangeRangeQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryMetadataRangeRangeQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].metadata.range[':range'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryMetadataRangeRange<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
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
                    (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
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
                    (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryMetadataRangeRangeQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryMetadataRangeRangeQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryMetadataRangeRangeQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].metadata.range[':range'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryGcRulesSetAllowedQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
    >
  >,
) {
  return ['repositories', '/repositories/:repository/gc/rules/set_allowed', toValue(args)] as const
}

export function getRepositoriesRepositoryGcRulesSetAllowedQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryGcRulesSetAllowedQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].gc.rules.set_allowed.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryGcRulesSetAllowed<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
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
                    (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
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
                    (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryGcRulesSetAllowedQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryGcRulesSetAllowedQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryGcRulesSetAllowedQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].gc.rules.set_allowed.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryGcRulesQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/gc/rules', toValue(args)] as const
}

export function getRepositoriesRepositoryGcRulesQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryGcRulesQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].gc.rules.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryGcRules<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<
                  ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>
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
                  ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryGcRulesQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryGcRulesQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryGcRulesQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].gc.rules.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryGcRulesMutationKey() {
  return ['repositories', '/repositories/:repository/gc/rules', 'POST'] as const
}

export function getPostRepositoriesRepositoryGcRulesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$post']>>
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryGcRulesMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$post']>,
    ) {
      return parseResponse(client.repositories[':repository'].gc.rules.$post(args, options))
    },
  })
}

export function usePostRepositoriesRepositoryGcRules<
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
                    ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$post']>
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryGcRulesMutationOptions<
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

export function getDeleteRepositoriesRepositoryGcRulesMutationKey() {
  return ['repositories', '/repositories/:repository/gc/rules', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryGcRulesMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$delete']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryGcRulesMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$delete']>,
    ) {
      return parseResponse(client.repositories[':repository'].gc.rules.$delete(args, options))
    },
  })
}

export function useDeleteRepositoriesRepositoryGcRules<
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
                      (typeof client.repositories)[':repository']['gc']['rules']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$delete']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getDeleteRepositoriesRepositoryGcRulesMutationOptions<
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

export function getPostRepositoriesRepositoryGcPrepareCommitsMutationKey() {
  return ['repositories', '/repositories/:repository/gc/prepare_commits', 'POST'] as const
}

export function getPostRepositoriesRepositoryGcPrepareCommitsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['gc']['prepare_commits']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['gc']['prepare_commits']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryGcPrepareCommitsMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['gc']['prepare_commits']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].gc.prepare_commits.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryGcPrepareCommits<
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
                    (typeof client.repositories)[':repository']['gc']['prepare_commits']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['gc']['prepare_commits']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryGcPrepareCommitsMutationOptions<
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

export function getPostRepositoriesRepositoryGcPrepareCommitsAsyncMutationKey() {
  return ['repositories', '/repositories/:repository/gc/prepare_commits/async', 'POST'] as const
}

export function getPostRepositoriesRepositoryGcPrepareCommitsAsyncMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['gc']['prepare_commits']['async']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['gc']['prepare_commits']['async']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryGcPrepareCommitsAsyncMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['gc']['prepare_commits']['async']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].gc.prepare_commits.async.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryGcPrepareCommitsAsync<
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
                    (typeof client.repositories)[':repository']['gc']['prepare_commits']['async']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['gc']['prepare_commits']['async']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryGcPrepareCommitsAsyncMutationOptions<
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

export function getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/gc/prepare_commits/status',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryGcPrepareCommitsStatusQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].gc.prepare_commits.status.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryGcPrepareCommitsStatus<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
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
                    (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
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
                    (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].gc.prepare_commits.status.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryGcPrepareUncommitedMutationKey() {
  return ['repositories', '/repositories/:repository/gc/prepare_uncommited', 'POST'] as const
}

export function getPostRepositoriesRepositoryGcPrepareUncommitedMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['gc']['prepare_uncommited']['$post']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['gc']['prepare_uncommited']['$post']
    >,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryGcPrepareUncommitedMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['gc']['prepare_uncommited']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].gc.prepare_uncommited.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryGcPrepareUncommited<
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
                    (typeof client.repositories)[':repository']['gc']['prepare_uncommited']['$post']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['gc']['prepare_uncommited']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryGcPrepareUncommitedMutationOptions<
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

export function getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
    >
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/branch_protection/set_allowed',
    toValue(args),
  ] as const
}

export function getRepositoriesRepositoryBranchProtectionSetAllowedQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
    >
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].branch_protection.set_allowed.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryBranchProtectionSetAllowed<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<
            (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
          >
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<
      (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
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
                    (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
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
                    (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].branch_protection.set_allowed.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryBranchProtectionQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/branch_protection', toValue(args)] as const
}

export function getRepositoriesRepositoryBranchProtectionQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchProtectionQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].branch_protection.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryBranchProtection<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.repositories)[':repository']['branch_protection']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>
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
                    (typeof client.repositories)[':repository']['branch_protection']['$get']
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
                    (typeof client.repositories)[':repository']['branch_protection']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryBranchProtectionQueryKey>
        >,
        { queryKey: unknown }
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
            ReturnType<(typeof client.repositories)[':repository']['branch_protection']['$get']>
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchProtectionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchProtectionQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].branch_protection.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryBranchProtectionMutationKey() {
  return ['repositories', '/repositories/:repository/branch_protection', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchProtectionMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<(typeof client.repositories)[':repository']['branch_protection']['$post']>
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchProtectionMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branch_protection']['$post']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branch_protection.$post(args, options),
      )
    },
  })
}

export function usePostRepositoriesRepositoryBranchProtection<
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
                      (typeof client.repositories)[':repository']['branch_protection']['$post']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branch_protection']['$post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchProtectionMutationOptions<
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

export function getDeleteRepositoriesRepositoryBranchProtectionMutationKey() {
  return ['repositories', '/repositories/:repository/branch_protection', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryBranchProtectionMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    | Awaited<
        ReturnType<
          typeof parseResponse<
            Awaited<
              ReturnType<
                (typeof client.repositories)[':repository']['branch_protection']['$delete']
              >
            >
          >
        >
      >
    | undefined,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$delete']>,
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryBranchProtectionMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['branch_protection']['$delete']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].branch_protection.$delete(args, options),
      )
    },
  })
}

export function useDeleteRepositoriesRepositoryBranchProtection<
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
                      (typeof client.repositories)[':repository']['branch_protection']['$delete']
                    >
                  >
                >
              >
            >
          | undefined,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['branch_protection']['$delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositoryBranchProtectionMutationOptions<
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

export function getRepositoriesRepositoryPullsQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/pulls', toValue(args)] as const
}

export function getRepositoriesRepositoryPullsQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryPullsQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].pulls.$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryPulls<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$get']>>
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryPullsQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryPullsQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryPullsQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].pulls.$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryPullsMutationKey() {
  return ['repositories', '/repositories/:repository/pulls', 'POST'] as const
}

export function getPostRepositoriesRepositoryPullsMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$post']>>
        >
      >
    >,
    TError,
    InferRequestType<(typeof client.repositories)[':repository']['pulls']['$post']>,
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryPullsMutationKey(),
    async mutationFn(
      args: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$post']>,
    ) {
      return parseResponse(client.repositories[':repository'].pulls.$post(args, options))
    },
  })
}

export function usePostRepositoriesRepositoryPulls<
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
                Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$post']>>
              >
            >
          >,
          TError,
          InferRequestType<(typeof client.repositories)[':repository']['pulls']['$post']>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryPullsMutationOptions<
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

export function getRepositoriesRepositoryPullsPullRequestQueryKey(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']>
  >,
) {
  return ['repositories', '/repositories/:repository/pulls/:pull_request', toValue(args)] as const
}

export function getRepositoriesRepositoryPullsPullRequestQueryOptions(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']>
  >,
  options?: ClientRequestOptions,
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryPullsPullRequestQueryKey(args)),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.repositories[':repository'].pulls[':pull_request'].$get(toValue(args), {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useRepositoriesRepositoryPullsPullRequest<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<
          ReturnType<(typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']>
        >
      >
    >
  >,
  TError = DefaultError,
>(
  args: MaybeRefOrGetter<
    InferRequestType<(typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']>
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
                    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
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
                    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
                  >
                >
              >
            >
          >,
          ReturnType<typeof getRepositoriesRepositoryPullsPullRequestQueryKey>
        >,
        { queryKey: unknown }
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
              (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
            >
          >
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryPullsPullRequestQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryPullsPullRequestQueryKey(args)),
      queryFn({ signal }) {
        return parseResponse(
          client.repositories[':repository'].pulls[':pull_request'].$get(toValue(args), {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPatchRepositoriesRepositoryPullsPullRequestMutationKey() {
  return ['repositories', '/repositories/:repository/pulls/:pull_request', 'PATCH'] as const
}

export function getPatchRepositoriesRepositoryPullsPullRequestMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['pulls'][':pull_request']['$patch']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['pulls'][':pull_request']['$patch']
    >,
    TOnMutateResult
  >({
    mutationKey: getPatchRepositoriesRepositoryPullsPullRequestMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['pulls'][':pull_request']['$patch']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].pulls[':pull_request'].$patch(args, options),
      )
    },
  })
}

export function usePatchRepositoriesRepositoryPullsPullRequest<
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
                    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$patch']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['pulls'][':pull_request']['$patch']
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
  const mutationDefaults = getPatchRepositoriesRepositoryPullsPullRequestMutationOptions<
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

export function getPutRepositoriesRepositoryPullsPullRequestMergeMutationKey() {
  return ['repositories', '/repositories/:repository/pulls/:pull_request/merge', 'PUT'] as const
}

export function getPutRepositoriesRepositoryPullsPullRequestMergeMutationOptions<
  TError = DefaultError,
  TOnMutateResult = unknown,
>(options?: ClientRequestOptions) {
  return mutationOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<
          Awaited<
            ReturnType<
              (typeof client.repositories)[':repository']['pulls'][':pull_request']['merge']['$put']
            >
          >
        >
      >
    >,
    TError,
    InferRequestType<
      (typeof client.repositories)[':repository']['pulls'][':pull_request']['merge']['$put']
    >,
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryPullsPullRequestMergeMutationKey(),
    async mutationFn(
      args: InferRequestType<
        (typeof client.repositories)[':repository']['pulls'][':pull_request']['merge']['$put']
      >,
    ) {
      return parseResponse(
        client.repositories[':repository'].pulls[':pull_request'].merge.$put(args, options),
      )
    },
  })
}

export function usePutRepositoriesRepositoryPullsPullRequestMerge<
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
                    (typeof client.repositories)[':repository']['pulls'][':pull_request']['merge']['$put']
                  >
                >
              >
            >
          >,
          TError,
          InferRequestType<
            (typeof client.repositories)[':repository']['pulls'][':pull_request']['merge']['$put']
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
  const mutationDefaults = getPutRepositoriesRepositoryPullsPullRequestMergeMutationOptions<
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

export function getHealthcheckQueryKey() {
  return ['healthcheck', '/healthcheck'] as const
}

export function getHealthcheckQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getHealthcheckQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.healthcheck.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useHealthcheck<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>
          >,
          ReturnType<typeof getHealthcheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getHealthcheckQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getHealthcheckQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.healthcheck.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getConfigQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.config.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useConfig<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
          TError,
          TData,
          Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
          ReturnType<typeof getConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getConfigQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.config.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getConfigVersionQueryKey() {
  return ['config', '/config/version'] as const
}

export function getConfigVersionQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getConfigVersionQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.config.version.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useConfigVersion<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
          >,
          ReturnType<typeof getConfigVersionQueryKey>
        >,
        { queryKey: unknown }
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getConfigVersionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getConfigVersionQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.config.version.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getConfigStorageQueryKey() {
  return ['config', '/config/storage'] as const
}

export function getConfigStorageQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getConfigStorageQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.config.storage.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  }
}

export function useConfigStorage<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
          >,
          TError,
          TData,
          Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
          >,
          ReturnType<typeof getConfigStorageQueryKey>
        >,
        { queryKey: unknown }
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
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getConfigStorageQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getConfigStorageQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.config.storage.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getConfigGarbageCollectionQueryKey() {
  return ['config', '/config/garbage-collection'] as const
}

export function getConfigGarbageCollectionQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getConfigGarbageCollectionQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client.config['garbage-collection'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useConfigGarbageCollection<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.config)['garbage-collection']['$get']>>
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
                Awaited<ReturnType<(typeof client.config)['garbage-collection']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client.config)['garbage-collection']['$get']>>
              >
            >
          >,
          ReturnType<typeof getConfigGarbageCollectionQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client.config)['garbage-collection']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getConfigGarbageCollectionQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getConfigGarbageCollectionQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client.config['garbage-collection'].$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}

export function getPostStatisticsMutationKey() {
  return ['statistics', '/statistics', 'POST'] as const
}

export function getPostStatisticsMutationOptions<TError = DefaultError, TOnMutateResult = unknown>(
  options?: ClientRequestOptions,
) {
  return mutationOptions<
    | Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.statistics.$post>>>>>
    | undefined,
    TError,
    InferRequestType<typeof client.statistics.$post>,
    TOnMutateResult
  >({
    mutationKey: getPostStatisticsMutationKey(),
    async mutationFn(args: InferRequestType<typeof client.statistics.$post>) {
      return parseResponse(client.statistics.$post(args, options))
    },
  })
}

export function usePostStatistics<TError = DefaultError, TOnMutateResult = unknown>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          | Awaited<
              ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.statistics.$post>>>>
            >
          | undefined,
          TError,
          InferRequestType<typeof client.statistics.$post>,
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { mutation: mutationOptions, options: clientOptions } = options ?? {}
  const mutationDefaults = getPostStatisticsMutationOptions<TError, TOnMutateResult>(clientOptions)
  return useMutation(
    {
      ...mutationOptions,
      ...mutationDefaults,
      mutationKey: mutationOptions?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsageReportSummaryQueryKey() {
  return ['usage-report', '/usage-report/summary'] as const
}

export function getUsageReportSummaryQueryOptions(options?: ClientRequestOptions) {
  return {
    queryKey: getUsageReportSummaryQueryKey(),
    queryFn({ signal }: QueryFunctionContext) {
      return parseResponse(
        client['usage-report'].summary.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  }
}

export function useUsageReportSummary<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['usage-report']['summary']['$get']>>>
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
                Awaited<ReturnType<(typeof client)['usage-report']['summary']['$get']>>
              >
            >
          >,
          TError,
          TData,
          Awaited<
            ReturnType<
              typeof parseResponse<
                Awaited<ReturnType<(typeof client)['usage-report']['summary']['$get']>>
              >
            >
          >,
          ReturnType<typeof getUsageReportSummaryQueryKey>
        >,
        { queryKey: unknown }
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
          Awaited<ReturnType<(typeof client)['usage-report']['summary']['$get']>>
        >
      >
    >,
    TError,
    TData,
    ReturnType<typeof getUsageReportSummaryQueryKey>
  >(
    {
      ...queryOptions,
      queryKey: getUsageReportSummaryQueryKey(),
      queryFn({ signal }) {
        return parseResponse(
          client['usage-report'].summary.$get(undefined, {
            ...clientOptions,
            init: { ...clientOptions?.init, signal },
          }),
        )
      },
    },
    queryClient,
  )
}
