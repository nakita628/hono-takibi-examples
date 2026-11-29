import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  DefaultError,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getSetupLakefsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getSetupLakefsQueryKey>
  >({
    queryKey: getSetupLakefsQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.setup_lakefs.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useSetupLakefs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSetupLakefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSetupLakefsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSetupLakefs<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getSetupLakefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSetupLakefsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.setup_lakefs.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.setup_lakefs.$post>,
        TOnMutateResult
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

export function getUserQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.user.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useUser<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUser<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.user.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.login.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.auth.login.$post>,
        TOnMutateResult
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.sts.login.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.sts.login.$post>,
        TOnMutateResult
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

export function getAuthUsersQueryKey(args: InferRequestType<typeof client.auth.users.$get>) {
  return ['auth', '/auth/users', args] as const
}

export function getAuthUsersQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.auth.users.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getAuthUsersQueryKey>
  >({
    queryKey: getAuthUsersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.users.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useAuthUsers<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.auth.users.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getAuthUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthUsersQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthUsers<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.auth.users.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getAuthUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthUsersQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.users.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.auth.users.$post>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client.auth.users)[':userId']['$get']>,
) {
  return ['auth', '/auth/users/:userId', args] as const
}

export function getAuthUsersUserIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdQueryKey>
  >({
    queryKey: getAuthUsersUserIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.users[':userId'].$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useAuthUsersUserId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthUsersUserIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<(typeof client.auth.users)[':userId']['$get']>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthUsersUserIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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

export function getAuthGroupsQueryKey(args: InferRequestType<typeof client.auth.groups.$get>) {
  return ['auth', '/auth/groups', args] as const
}

export function getAuthGroupsQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.auth.groups.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getAuthGroupsQueryKey>
  >({
    queryKey: getAuthGroupsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.groups.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useAuthGroups<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.auth.groups.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getAuthGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthGroupsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthGroups<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.auth.groups.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getAuthGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthGroupsQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.groups.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.auth.groups.$post>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>,
) {
  return ['auth', '/auth/groups/:groupId', args] as const
}

export function getAuthGroupsGroupIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthGroupsGroupIdQueryKey>
  >({
    queryKey: getAuthGroupsGroupIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.groups[':groupId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useAuthGroupsGroupId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getAuthGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthGroupsGroupIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthGroupsGroupId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<
              Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['$get']>>
            >
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAuthGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthGroupsGroupIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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

export function getAuthPoliciesQueryKey(args: InferRequestType<typeof client.auth.policies.$get>) {
  return ['auth', '/auth/policies', args] as const
}

export function getAuthPoliciesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.auth.policies.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getAuthPoliciesQueryKey>
  >({
    queryKey: getAuthPoliciesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.policies.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useAuthPolicies<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.auth.policies.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getAuthPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthPoliciesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthPolicies<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.auth.policies.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getAuthPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthPoliciesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.auth.policies.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.auth.policies.$post>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>,
) {
  return ['auth', '/auth/policies/:policyId', args] as const
}

export function getAuthPoliciesPolicyIdQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getAuthPoliciesPolicyIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.policies[':policyId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useAuthPoliciesPolicyId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getAuthPoliciesPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthPoliciesPolicyIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthPoliciesPolicyId<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.auth.policies)[':policyId']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.policies)[':policyId']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthPoliciesPolicyIdQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>,
) {
  return ['auth', '/auth/groups/:groupId/members', args] as const
}

export function getAuthGroupsGroupIdMembersQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getAuthGroupsGroupIdMembersQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.groups[':groupId'].members.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getAuthGroupsGroupIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthGroupsGroupIdMembersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthGroupsGroupIdMembers<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['members']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['members']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthGroupsGroupIdMembersQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
        InferRequestType<(typeof client.auth.groups)[':groupId']['members'][':userId']['$delete']>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>,
) {
  return ['auth', '/auth/users/:userId/credentials', args] as const
}

export function getAuthUsersUserIdCredentialsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getAuthUsersUserIdCredentialsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.users[':userId'].credentials.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getAuthUsersUserIdCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthUsersUserIdCredentialsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserIdCredentials<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.users)[':userId']['credentials']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['credentials']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthUsersUserIdCredentialsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
  >,
) {
  return ['auth', '/auth/users/:userId/credentials/:accessKeyId', args] as const
}

export function getAuthUsersUserIdCredentialsAccessKeyIdQueryOptions<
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
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getAuthUsersUserIdCredentialsAccessKeyIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.users[':userId'].credentials[':accessKeyId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getAuthUsersUserIdCredentialsAccessKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthUsersUserIdCredentialsAccessKeyIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserIdCredentialsAccessKeyId<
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
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['credentials'][':accessKeyId']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getAuthUsersUserIdCredentialsAccessKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthUsersUserIdCredentialsAccessKeyIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>,
) {
  return ['auth', '/auth/users/:userId/groups', args] as const
}

export function getAuthUsersUserIdGroupsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.users)[':userId']['groups']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getAuthUsersUserIdGroupsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.users[':userId'].groups.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getAuthUsersUserIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthUsersUserIdGroupsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserIdGroups<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.users)[':userId']['groups']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['groups']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthUsersUserIdGroupsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuthUsersUserIdPoliciesQueryKey(
  args: InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>,
) {
  return ['auth', '/auth/users/:userId/policies', args] as const
}

export function getAuthUsersUserIdPoliciesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.users)[':userId']['policies']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getAuthUsersUserIdPoliciesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.users[':userId'].policies.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getAuthUsersUserIdPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthUsersUserIdPoliciesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserIdPolicies<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.users)[':userId']['policies']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.users)[':userId']['policies']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthUsersUserIdPoliciesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
        InferRequestType<(typeof client.auth.users)[':userId']['policies'][':policyId']['$delete']>,
        TOnMutateResult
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
      UseMutationOptions<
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
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
  >,
) {
  return ['auth', '/auth/users/:userId/external/principals/ls', args] as const
}

export function getAuthUsersUserIdExternalPrincipalsLsQueryOptions<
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
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getAuthUsersUserIdExternalPrincipalsLsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.users[':userId'].external.principals.ls.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getAuthUsersUserIdExternalPrincipalsLsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthUsersUserIdExternalPrincipalsLsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserIdExternalPrincipalsLs<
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
  args: InferRequestType<
    (typeof client.auth.users)[':userId']['external']['principals']['ls']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthUsersUserIdExternalPrincipalsLsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuthExternalPrincipalsQueryKey(
  args: InferRequestType<typeof client.auth.external.principals.$get>,
) {
  return ['auth', '/auth/external/principals', args] as const
}

export function getAuthExternalPrincipalsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.auth.external.principals.$get>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
    Awaited<
      ReturnType<
        typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
      >
    >,
    TError,
    TData,
    ReturnType<typeof getAuthExternalPrincipalsQueryKey>
  >({
    queryKey: getAuthExternalPrincipalsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.external.principals.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useAuthExternalPrincipals<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.auth.external.principals.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAuthExternalPrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthExternalPrincipalsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthExternalPrincipals<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.auth.external.principals.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<
            typeof parseResponse<Awaited<ReturnType<typeof client.auth.external.principals.$get>>>
          >
        >,
        TError,
        TData,
        ReturnType<typeof getAuthExternalPrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthExternalPrincipalsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuthGroupsGroupIdPoliciesQueryKey(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>,
) {
  return ['auth', '/auth/groups/:groupId/policies', args] as const
}

export function getAuthGroupsGroupIdPoliciesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['policies']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getAuthGroupsGroupIdPoliciesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.auth.groups[':groupId'].policies.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getAuthGroupsGroupIdPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthGroupsGroupIdPoliciesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthGroupsGroupIdPolicies<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.auth.groups)[':groupId']['policies']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.auth.groups)[':groupId']['policies']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthGroupsGroupIdPoliciesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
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

export function getRepositoriesQueryKey(args: InferRequestType<typeof client.repositories.$get>) {
  return ['repositories', '/repositories', args] as const
}

export function getRepositoriesQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
  >,
  TError = DefaultError,
>(args: InferRequestType<typeof client.repositories.$get>, options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getRepositoriesQueryKey>
  >({
    queryKey: getRepositoriesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useRepositories<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.repositories.$get>,
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getRepositoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositoriesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositories<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
  >,
  TError = DefaultError,
>(
  args: InferRequestType<typeof client.repositories.$get>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getRepositoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositoriesQueryOptions<TData, TError>(args, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.repositories.$post>>>>
        >,
        TError,
        InferRequestType<typeof client.repositories.$post>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client.repositories)[':repository']['$get']>,
) {
  return ['repositories', '/repositories/:repository', args] as const
}

export function getRepositoriesRepositoryQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
}

export function useRepositoriesRepository<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepository<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client.repositories)[':repository']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>,
) {
  return ['repositories', '/repositories/:repository/metadata', args] as const
}

export function getRepositoriesRepositoryMetadataQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryMetadataQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].metadata.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryMetadataQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryMetadata<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['metadata']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['metadata']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryMetadataQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/settings/gc_rules', args] as const
}

export function getRepositoriesRepositorySettingsGcRulesQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositorySettingsGcRulesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].settings.gc_rules.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositorySettingsGcRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositorySettingsGcRulesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositorySettingsGcRules<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['gc_rules']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRepositoriesRepositorySettingsGcRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositorySettingsGcRulesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/settings/branch_protection', args] as const
}

export function getRepositoriesRepositorySettingsBranchProtectionQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositorySettingsBranchProtectionQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].settings.branch_protection.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositorySettingsBranchProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositorySettingsBranchProtectionQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositorySettingsBranchProtection<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['settings']['branch_protection']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositorySettingsBranchProtectionQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>,
) {
  return ['repositories', '/repositories/:repository/dump', args] as const
}

export function getRepositoriesRepositoryDumpQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryDumpQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].dump.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryDumpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryDumpQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryDump<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['dump']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['dump']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryDumpQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>,
) {
  return ['repositories', '/repositories/:repository/restore', args] as const
}

export function getRepositoriesRepositoryRestoreQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryRestoreQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].restore.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryRestoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRestoreQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRestore<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['restore']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['restore']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRestoreQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>,
) {
  return ['repositories', '/repositories/:repository/tags', args] as const
}

export function getRepositoriesRepositoryTagsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryTagsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].tags.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryTagsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryTags<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['tags']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryTagsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>,
) {
  return ['repositories', '/repositories/:repository/tags/:tag', args] as const
}

export function getRepositoriesRepositoryTagsTagQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryTagsTagQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].tags[':tag'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryTagsTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryTagsTagQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryTagsTag<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['tags'][':tag']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRepositoriesRepositoryTagsTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryTagsTagQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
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
  args: InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>,
) {
  return ['repositories', '/repositories/:repository/branches', args] as const
}

export function getRepositoriesRepositoryBranchesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryBranchesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].branches.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranches<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['branches']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['branches']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/refs/:ref/commits', args] as const
}

export function getRepositoriesRepositoryRefsRefCommitsQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryRefsRefCommitsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].commits.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryRefsRefCommitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsRefCommitsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsRefCommits<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['commits']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsRefCommitsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/branches/:branch', args] as const
}

export function getRepositoriesRepositoryBranchesBranchQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryBranchesBranchQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchesBranch<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    args,
  ] as const
}

export function getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].refs[':sourceRef'].merge[':destinationBranch'].$get(
          args,
          { ...options, init: { ...options?.init, signal } },
        ),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':sourceRef']['merge'][':destinationBranch']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/branches/:branch/diff', args] as const
}

export function getRepositoriesRepositoryBranchesBranchDiffQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryBranchesBranchDiffQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].diff.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchDiffQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchesBranchDiff<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['diff']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchDiffQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/refs/:leftRef/diff/:rightRef', args] as const
}

export function getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].refs[':leftRef'].diff[':rightRef'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsLeftRefDiffRightRef<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':leftRef']['diff'][':rightRef']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryCommitsCommitIdQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/commits/:commitId', args] as const
}

export function getRepositoriesRepositoryCommitsCommitIdQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryCommitsCommitIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].commits[':commitId'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryCommitsCommitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryCommitsCommitIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryCommitsCommitId<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['commits'][':commitId']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRepositoriesRepositoryCommitsCommitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryCommitsCommitIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsRefObjectsQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
  >,
) {
  const { header: _, ...keyArgs } = args
  return ['repositories', '/repositories/:repository/refs/:ref/objects', keyArgs] as const
}

export function getRepositoriesRepositoryRefsRefObjectsQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryRefsRefObjectsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].objects.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsRefObjects<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/staging/backing',
    args,
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchStagingBackingQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].staging.backing.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchStagingBackingQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchesBranchStagingBacking<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['staging']['backing']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchStagingBackingQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/branches/:branch/import', args] as const
}

export function getRepositoriesRepositoryBranchesBranchImportQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryBranchesBranchImportQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].import.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchImportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchImportQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchesBranchImport<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['import']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchImportQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/branches/:branch/objects/stage_allowed',
    args,
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].branches[':branch'].objects.stage_allowed.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchesBranchObjectsStageAllowed<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branches'][':branch']['objects']['stage_allowed']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/refs/:ref/objects/stat', args] as const
}

export function getRepositoriesRepositoryRefsRefObjectsStatQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryRefsRefObjectsStatQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].objects.stat.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsStatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsStatQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsRefObjectsStat<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['stat']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsStatQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/refs/:ref/objects/underlyingProperties',
    args,
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].objects.underlyingProperties.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsRefObjectsUnderlyingProperties<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['underlyingProperties']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsRefObjectsLsQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/refs/:ref/objects/ls', args] as const
}

export function getRepositoriesRepositoryRefsRefObjectsLsQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryRefsRefObjectsLsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].refs[':ref'].objects.ls.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsLsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsLsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsRefObjectsLs<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['refs'][':ref']['objects']['ls']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsLsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>,
) {
  return ['repositories', '/repositories/:repository/actions/runs', args] as const
}

export function getRepositoriesRepositoryActionsRunsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryActionsRunsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].actions.runs.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryActionsRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryActionsRunsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryActionsRuns<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['actions']['runs']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryActionsRunsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/actions/runs/:run_id', args] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryActionsRunsRunIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].actions.runs[':run_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryActionsRunsRunId<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/actions/runs/:run_id/hooks', args] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].actions.runs[':run_id'].hooks.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdHooksQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryActionsRunsRunIdHooks<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdHooksQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/actions/runs/:run_id/hooks/:hook_run_id/output',
    args,
  ] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].actions.runs[':run_id'].hooks[
          ':hook_run_id'
        ].output.$get(args, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['actions']['runs'][':run_id']['hooks'][':hook_run_id']['output']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/metadata/object/:type/:object_id',
    args,
  ] as const
}

export function getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].metadata.object[':type'][':object_id'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryMetadataObjectTypeObjectId<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['object'][':type'][':object_id']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
  >,
) {
  return [
    'repositories',
    '/repositories/:repository/metadata/meta_range/:meta_range',
    args,
  ] as const
}

export function getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].metadata.meta_range[':meta_range'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryMetadataMetaRangeMetaRange<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['meta_range'][':meta_range']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataRangeRangeQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/metadata/range/:range', args] as const
}

export function getRepositoriesRepositoryMetadataRangeRangeQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryMetadataRangeRangeQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].metadata.range[':range'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryMetadataRangeRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryMetadataRangeRangeQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryMetadataRangeRange<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['metadata']['range'][':range']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryMetadataRangeRangeQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryGcRulesSetAllowedQueryKey(
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/gc/rules/set_allowed', args] as const
}

export function getRepositoriesRepositoryGcRulesSetAllowedQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryGcRulesSetAllowedQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].gc.rules.set_allowed.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryGcRulesSetAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryGcRulesSetAllowedQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryGcRulesSetAllowed<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['rules']['set_allowed']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryGcRulesSetAllowedQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryGcRulesQueryKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>,
) {
  return ['repositories', '/repositories/:repository/gc/rules', args] as const
}

export function getRepositoriesRepositoryGcRulesQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryGcRulesQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].gc.rules.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryGcRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryGcRulesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryGcRules<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['gc']['rules']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRepositoriesRepositoryGcRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryGcRulesQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/gc/prepare_commits/status', args] as const
}

export function getRepositoriesRepositoryGcPrepareCommitsStatusQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].gc.prepare_commits.status.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryGcPrepareCommitsStatusQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryGcPrepareCommitsStatus<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['gc']['prepare_commits']['status']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryGcPrepareCommitsStatusQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/branch_protection/set_allowed', args] as const
}

export function getRepositoriesRepositoryBranchProtectionSetAllowedQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].branch_protection.set_allowed.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchProtectionSetAllowedQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchProtectionSetAllowed<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['branch_protection']['set_allowed']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchProtectionSetAllowedQueryOptions<TData, TError>(
        args,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryBranchProtectionQueryKey(
  args: InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>,
) {
  return ['repositories', '/repositories/:repository/branch_protection', args] as const
}

export function getRepositoriesRepositoryBranchProtectionQueryOptions<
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
  args: InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryBranchProtectionQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].branch_protection.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>,
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchProtectionQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchProtection<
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
  args: InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchProtectionQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
        InferRequestType<(typeof client.repositories)[':repository']['branch_protection']['$post']>,
        TOnMutateResult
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
  args: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>,
) {
  return ['repositories', '/repositories/:repository/pulls', args] as const
}

export function getRepositoriesRepositoryPullsQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryPullsQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].pulls.$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryPullsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryPullsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryPulls<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.repositories)[':repository']['pulls']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(
  args: InferRequestType<(typeof client.repositories)[':repository']['pulls']['$get']>,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryPullsQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
  >,
) {
  return ['repositories', '/repositories/:repository/pulls/:pull_request', args] as const
}

export function getRepositoriesRepositoryPullsPullRequestQueryOptions<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
  >,
  options?: ClientRequestOptions,
) {
  return queryOptions<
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
  >({
    queryKey: getRepositoriesRepositoryPullsPullRequestQueryKey(args),
    queryFn({ signal }) {
      return parseResponse(
        client.repositories[':repository'].pulls[':pull_request'].$get(args, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
  >,
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRepositoriesRepositoryPullsPullRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryPullsPullRequestQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryPullsPullRequest<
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
  args: InferRequestType<
    (typeof client.repositories)[':repository']['pulls'][':pull_request']['$get']
  >,
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryPullsPullRequestQueryOptions<TData, TError>(args, clientOptions),
      ...queryOptions,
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

export function getHealthcheckQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getHealthcheckQueryKey>
  >({
    queryKey: getHealthcheckQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.healthcheck.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useHealthcheck<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getHealthcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthcheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthcheck<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.healthcheck.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getHealthcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthcheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.config.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useConfig<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.$get>>>>>,
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigVersionQueryKey() {
  return ['config', '/config/version'] as const
}

export function getConfigVersionQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getConfigVersionQueryKey>
  >({
    queryKey: getConfigVersionQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.config.version.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useConfigVersion<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getConfigVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigVersion<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.version.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getConfigVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigStorageQueryKey() {
  return ['config', '/config/storage'] as const
}

export function getConfigStorageQueryOptions<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
    Awaited<
      ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
    >,
    TError,
    TData,
    ReturnType<typeof getConfigStorageQueryKey>
  >({
    queryKey: getConfigStorageQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.config.storage.$get(undefined, { ...options, init: { ...options?.init, signal } }),
      )
    },
  })
}

export function useConfigStorage<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getConfigStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigStorageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigStorage<
  TData = Awaited<
    ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Awaited<
          ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.config.storage.$get>>>>
        >,
        TError,
        TData,
        ReturnType<typeof getConfigStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigStorageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigGarbageCollectionQueryKey() {
  return ['config', '/config/garbage-collection'] as const
}

export function getConfigGarbageCollectionQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<
        Awaited<ReturnType<(typeof client.config)['garbage-collection']['$get']>>
      >
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getConfigGarbageCollectionQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client.config['garbage-collection'].$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
        ReturnType<typeof getConfigGarbageCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigGarbageCollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigGarbageCollection<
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
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigGarbageCollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        | Awaited<
            ReturnType<typeof parseResponse<Awaited<ReturnType<typeof client.statistics.$post>>>>
          >
        | undefined,
        TError,
        InferRequestType<typeof client.statistics.$post>,
        TOnMutateResult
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

export function getUsageReportSummaryQueryOptions<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['usage-report']['summary']['$get']>>>
    >
  >,
  TError = DefaultError,
>(options?: ClientRequestOptions) {
  return queryOptions<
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
  >({
    queryKey: getUsageReportSummaryQueryKey(),
    queryFn({ signal }) {
      return parseResponse(
        client['usage-report'].summary.$get(undefined, {
          ...options,
          init: { ...options?.init, signal },
        }),
      )
    },
  })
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
        ReturnType<typeof getUsageReportSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsageReportSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsageReportSummary<
  TData = Awaited<
    ReturnType<
      typeof parseResponse<Awaited<ReturnType<(typeof client)['usage-report']['summary']['$get']>>>
    >
  >,
  TError = DefaultError,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: ClientRequestOptions
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsageReportSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
